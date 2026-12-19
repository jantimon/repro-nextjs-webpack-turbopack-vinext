// Throttled HTTP/2 front end. The browser reaches it as an HTTP proxy: each CONNECT to
// localhost:<port> gets a TLS + HTTP/2 server whose socket runs through a shaped link, and every
// request goes on, unthrottled, to http://127.0.0.1:<port> (cdn.mjs).
//
// The link, per direction, shared by all connections:
// - bandwidth plus half the round trip of delay; 40 B of TCP/IP header for every 1460 B segment
//   a connection begins, counted over everything that connection has sent so far;
// - toward the browser, each 1460 B segment is delivered as soon as it has crossed;
// - TCP slow start per connection: the window starts at 10 segments and grows by the bytes
//   acknowledged one round trip after they left the link;
// - opening a tunnel costs one round trip (the TCP handshake).
// The HTTP/2 server allows 100 concurrent streams per connection and sends response bodies by
// the browser's `priority` header (RFC 9218), keeping at most 32 KB queued ahead of the link.
//
// Usage: node bench/shaper.mjs <port> <cert.pem> <key.pem> <rttMs> <downKbit> <upKbit>

import { readFileSync } from "node:fs";
import http from "node:http";
import http2 from "node:http2";
import net from "node:net";
import { Duplex } from "node:stream";

const [port, certFile, keyFile, rtt, downKbit, upKbit] = process.argv.slice(2);
const roundTrip = Number(rtt);
const SEGMENT = 1460;
const HEADER = 40;
const INITIAL_WINDOW = 10 * SEGMENT;
const MAX_STREAMS = 100;
const QUEUE_LIMIT = 32 * 1024;
const SLICE = 16 * 1024;
const TARGET = /^localhost:(\d+)$/;

class Link {
  constructor(kbit) {
    this.bytesPerMs = Number(kbit) / 8;
    this.busyUntil = 0;
  }
  // Returns the time the chunk has left the link. `sentBefore`: bytes this connection sent so far.
  send(bytes, sentBefore) {
    const segments = Math.ceil((sentBefore + bytes) / SEGMENT) - Math.ceil(sentBefore / SEGMENT);
    const wire = bytes + segments * HEADER;
    this.busyUntil = Math.max(performance.now(), this.busyUntil) + wire / this.bytesPerMs;
    return this.busyUntil;
  }
}
const downlink = new Link(downKbit);
const uplink = new Link(upKbit);

// Runs callbacks at their times, in the order they were added.
class OrderedQueue {
  items = [];
  timer = null;
  push(at, run) {
    this.items.push({ at, run });
    this.arm();
  }
  arm() {
    if (this.timer || !this.items.length) return;
    this.timer = setTimeout(
      () => {
        this.timer = null;
        const now = performance.now();
        while (this.items.length && this.items[0].at <= now + 1) this.items.shift().run();
        this.arm();
      },
      Math.max(0, this.items[0].at - performance.now()),
    );
  }
}

// Wraps the browser's socket in a duplex that TLS reads from and writes to through the link.
// A write is acknowledged only when it has left the link, so unsent data waits in the scheduler.
function shapedSocket(client, firstBytes, scheduler) {
  const toClient = new OrderedQueue();
  const toServer = new OrderedQueue();
  let window = INITIAL_WINDOW;
  let inFlight = 0;
  let waiting = null;
  let lastDelivery = 0;
  let lastArrival = 0;
  let sentDown = 0;
  let sentUp = 0;

  // Sends the waiting write segment by segment, each delivered when it has crossed the link.
  const trySend = () => {
    while (waiting && waiting.pieces.length) {
      const piece = waiting.pieces[0];
      if (inFlight > 0 && inFlight + piece.length > window) return;
      waiting.pieces.shift();
      const leftAt = downlink.send(piece.length, sentDown);
      sentDown += piece.length;
      lastDelivery = Math.max(leftAt + roundTrip / 2, lastDelivery);
      inFlight += piece.length;
      const now = performance.now();
      toClient.push(lastDelivery, () => client.writable && client.write(piece));
      setTimeout(
        () => {
          inFlight -= piece.length;
          window += piece.length;
          trySend();
        },
        leftAt + roundTrip - now,
      );
      if (!waiting.pieces.length) {
        const { callback, size } = waiting;
        waiting = null;
        setTimeout(() => {
          callback();
          scheduler.drained(size);
        }, leftAt - now);
      }
    }
  };

  const socket = new Duplex({
    highWaterMark: 0,
    write(chunk, _encoding, callback) {
      const pieces = [];
      for (let offset = 0; offset < chunk.length; offset += SEGMENT)
        pieces.push(chunk.subarray(offset, offset + SEGMENT));
      waiting = { pieces, callback, size: chunk.length };
      trySend();
    },
    final(callback) {
      toClient.push(lastDelivery, () => {
        client.end();
        callback();
      });
    },
    read() {},
  });
  const receive = (chunk) => {
    lastArrival = Math.max(uplink.send(chunk.length, sentUp) + roundTrip / 2, lastArrival);
    sentUp += chunk.length;
    toServer.push(lastArrival, () => socket.push(chunk));
  };
  if (firstBytes.length) receive(firstBytes);
  client.on("data", receive);
  client.on("end", () => toServer.push(lastArrival, () => socket.push(null)));
  client.on("error", () => socket.destroy());
  client.on("close", () => socket.destroy());
  socket.on("error", () => client.destroy());
  Object.assign(socket, {
    remoteAddress: "127.0.0.1",
    remotePort: client.remotePort,
    setNoDelay() {},
    setKeepAlive() {},
    setTimeout: () => socket,
  });
  return socket;
}

// Picks the next 16 KB slice to send: lowest urgency first; within it, non-incremental responses
// in request order, then incremental ones taking turns.
class Scheduler {
  streams = [];
  queued = 0;
  count = 0;
  lastIncremental = -1;
  add(res, priority = "", body) {
    const urgency = Number(/u=(\d)/.exec(priority)?.[1] ?? 3);
    const incremental = /(^|,)\s*i\s*(,|$)|(^|,)\s*i=\?1/.test(priority);
    const stream = { res, urgency, incremental, chunks: [], ended: false, order: this.count++ };
    this.streams.push(stream);
    body.on("data", (chunk) => {
      stream.chunks.push(chunk);
      this.pump();
    });
    body.on("end", () => {
      stream.ended = true;
      this.pump();
    });
    res.on("close", () => this.remove(stream));
  }
  remove(stream) {
    this.streams = this.streams.filter((other) => other !== stream);
  }
  drained(bytes) {
    this.queued = Math.max(0, this.queued - bytes);
    this.pump();
  }
  next() {
    const ready = this.streams.filter((stream) => stream.chunks.length);
    if (!ready.length) return null;
    const urgency = Math.min(...ready.map((stream) => stream.urgency));
    const top = ready.filter((stream) => stream.urgency === urgency);
    const sequential = top.find((stream) => !stream.incremental);
    if (sequential) return sequential;
    const turn = top.find((stream) => stream.order > this.lastIncremental) ?? top[0];
    this.lastIncremental = turn.order;
    return turn;
  }
  pump() {
    for (const stream of this.streams.filter((other) => other.ended && !other.chunks.length)) {
      stream.res.end();
      this.remove(stream);
    }
    while (this.queued < QUEUE_LIMIT) {
      const stream = this.next();
      if (!stream) return;
      let slice = stream.chunks[0];
      if (slice.length > SLICE) {
        stream.chunks[0] = slice.subarray(SLICE);
        slice = slice.subarray(0, SLICE);
      } else stream.chunks.shift();
      stream.res.write(slice);
      this.queued += slice.length;
      if (stream.ended && !stream.chunks.length) {
        stream.res.end();
        this.remove(stream);
      }
    }
  }
}

const tls = { cert: readFileSync(certFile), key: readFileSync(keyFile) };
const agent = new http.Agent({ keepAlive: true, maxSockets: 64 });
const HOP_BY_HOP = new Set([
  "connection",
  "keep-alive",
  "transfer-encoding",
  "upgrade",
  "proxy-connection",
  "http2-settings",
]);
const plainHeaders = (headers) =>
  Object.fromEntries(
    Object.entries(headers).filter(([name]) => !name.startsWith(":") && !HOP_BY_HOP.has(name)),
  );

function http2Server(upstreamPort, scheduler) {
  const settings = { initialWindowSize: 6 * 1024 * 1024, maxConcurrentStreams: MAX_STREAMS };
  const server = http2.createSecureServer({ ...tls, allowHTTP1: true, settings }, (req, res) => {
    const headers = {
      ...plainHeaders(req.headers),
      host: req.headers[":authority"] ?? req.headers.host,
    };
    const hasBody = req.method !== "GET" && req.method !== "HEAD";
    const send = (attempt) => {
      const upstream = http.request(
        {
          host: "127.0.0.1",
          port: upstreamPort,
          method: req.method,
          path: req.url,
          headers,
          agent,
        },
        (response) => {
          res.writeHead(response.statusCode, plainHeaders(response.headers));
          scheduler.add(res, req.headers.priority, response);
        },
      );
      // A kept-alive socket the upstream closed while idle fails the next request: retry once.
      upstream.on("error", () => {
        if (attempt === 1 && !hasBody && !res.headersSent) return send(2);
        if (!res.headersSent) res.writeHead(502);
        res.end();
      });
      if (hasBody) req.pipe(upstream);
      else upstream.end();
    };
    send(1);
  });
  server.on("sessionError", () => {});
  return server;
}

const proxy = net.createServer((client) => {
  client.on("error", () => client.destroy());
  client.setTimeout(120_000, () => client.destroy());
  client.once("data", (head) => {
    const target = /^CONNECT (\S+) HTTP\/1\.[01]\r\n/.exec(head.toString("latin1"))?.[1];
    const upstreamPort = TARGET.exec(target ?? "")?.[1];
    if (!upstreamPort) {
      client.end("HTTP/1.1 403 Forbidden\r\n\r\n");
      return;
    }
    client.pause();
    client.setNoDelay(true);
    const headerEnd = head.indexOf("\r\n\r\n");
    const firstBytes = headerEnd === -1 ? Buffer.alloc(0) : head.subarray(headerEnd + 4);
    setTimeout(() => {
      if (!client.writable) return client.destroy();
      client.write("HTTP/1.1 200 Connection Established\r\n\r\n");
      const scheduler = new Scheduler();
      http2Server(Number(upstreamPort), scheduler).emit(
        "connection",
        shapedSocket(client, firstBytes, scheduler),
      );
      client.resume();
    }, roundTrip);
  });
});
proxy.listen(Number(port), "127.0.0.1");
