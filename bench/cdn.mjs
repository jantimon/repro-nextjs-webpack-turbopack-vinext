// A small CDN in front of each server. Responses a CDN may cache (max-age or s-maxage of an hour
// or more, or immutable) are compressed once with Brotli 11 and served from memory after that,
// without asking the server. Everything else is fetched each time and sent with gzip 6.
//
// Usage: node bench/cdn.mjs <cdnPort>=<serverPort> …

import http from "node:http";
import { brotliCompressSync, constants, gzipSync } from "node:zlib";

const HOP_BY_HOP = new Set(["connection", "keep-alive", "transfer-encoding", "upgrade"]);
const plainHeaders = (headers) =>
  Object.fromEntries(
    Object.entries(headers).filter(([name, value]) => value !== undefined && !HOP_BY_HOP.has(name)),
  );

function isCacheable(cacheControl = "") {
  if (/\bimmutable\b/.test(cacheControl)) return true;
  const maxAge = /\bs-maxage=(\d+)/.exec(cacheControl) ?? /\bmax-age=(\d+)/.exec(cacheControl);
  return Number(maxAge?.[1] ?? 0) >= 3600;
}

function encode(body, acceptEncoding = "", cacheable) {
  if (!body.length) return { body };
  if (cacheable && /\bbr\b/.test(acceptEncoding)) {
    const params = {
      [constants.BROTLI_PARAM_QUALITY]: 11,
      [constants.BROTLI_PARAM_SIZE_HINT]: body.length,
    };
    return { body: brotliCompressSync(body, { params }), encoding: "br" };
  }
  if (/\bgzip\b/.test(acceptEncoding))
    return { body: gzipSync(body, { level: cacheable ? 9 : 6 }), encoding: "gzip" };
  return { body };
}

function startCdn(port, serverPort) {
  const cache = new Map();
  const agent = new http.Agent({ keepAlive: true });
  const server = http.createServer((req, res) => {
    const key = `${req.url} ${/\bbr\b/.test(req.headers["accept-encoding"] ?? "") ? "br" : "gzip"}`;
    const hit = req.method === "GET" && cache.get(key);
    if (hit) {
      res.writeHead(200, hit.headers);
      res.end(hit.body);
      return;
    }
    const headers = { ...plainHeaders(req.headers) };
    delete headers["accept-encoding"];
    const upstream = http.request(
      { host: "127.0.0.1", port: serverPort, method: req.method, path: req.url, headers, agent },
      (response) => {
        const chunks = [];
        response.on("data", (chunk) => chunks.push(chunk));
        response.on("end", () => {
          const out = plainHeaders(response.headers);
          let body = Buffer.concat(chunks);
          if (!out["content-encoding"] && response.statusCode !== 206) {
            const cacheable = isCacheable(out["cache-control"]);
            const encoded = encode(body, req.headers["accept-encoding"], cacheable);
            body = encoded.body;
            if (encoded.encoding) {
              out["content-encoding"] = encoded.encoding;
              out.vary = out.vary ? `${out.vary}, Accept-Encoding` : "Accept-Encoding";
            }
            out["content-length"] = String(body.length);
            if (cacheable && response.statusCode === 200 && req.method === "GET")
              cache.set(key, { headers: out, body });
          }
          res.writeHead(response.statusCode, out);
          res.end(body);
        });
      },
    );
    upstream.on("error", () => {
      if (!res.headersSent) res.writeHead(502);
      res.end();
    });
    req.pipe(upstream);
  });
  // Keep idle sockets from the shaper open between page loads, however long a build waits for its turn.
  server.keepAliveTimeout = 10 * 60_000;
  server.listen(port, "127.0.0.1");
}

for (const pair of process.argv.slice(2)) {
  const [port, serverPort] = pair.split("=").map(Number);
  startCdn(port, serverPort);
}
