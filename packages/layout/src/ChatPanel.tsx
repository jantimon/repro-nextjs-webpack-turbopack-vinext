import { useEffect, useRef, useState, type FormEvent } from "react";
import { keyframes, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  motion,
  radius,
  shadow,
  spacing,
  zIndex,
} from "@example/theme";
import { Avatar, Icon, IconButton, TextField } from "@example/ui";
import { OpeningHours } from "@example/shared";
import {
  advisor,
  chatGreeting,
  chatHours,
  getAdvisorReply,
  quickReplies,
  type ChatEntry,
} from "./chatContent";
import { ChatMessage } from "./ChatMessage";

type ChatPanelProps = { onClose: () => void };

const REPLY_DELAY_MS = 1400;

const timeFormat = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });

export default function ChatPanel({ onClose }: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatEntry[]>(chatGreeting);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, typing]);

  useEffect(() => {
    const last = messages[messages.length - 1];
    if (last?.author !== "me") {
      return;
    }
    setTyping(true);
    const timer = window.setTimeout(() => {
      setTyping(false);
      setMessages((current) => [
        ...current,
        {
          id: `advisor-${current.length}`,
          author: "advisor",
          text: getAdvisorReply(last.text),
          time: timeFormat.format(new Date()),
        },
      ]);
    }, REPLY_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [messages]);

  function send(text: string) {
    const trimmed = text.trim();
    if (trimmed === "") {
      return;
    }
    setMessages((current) => [
      ...current,
      {
        id: `me-${current.length}`,
        author: "me",
        text: trimmed,
        time: timeFormat.format(new Date()),
      },
    ]);
    setDraft("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(draft);
  }

  return (
    <Panel role="dialog" aria-label={`Chat with ${advisor.name}`}>
      <Top>
        <Avatar name={advisor.name} size="sm" />
        <div>
          <strong>{advisor.name}</strong>
          <span>{advisor.role}</span>
        </div>
        <IconButton icon={<Icon name="close" />} label="Close chat" size="sm" onClick={onClose} />
      </Top>
      <Messages ref={listRef} aria-live="polite">
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            author={message.author}
            text={message.text}
            time={message.time}
            name={advisor.name}
          />
        ))}
        {typing && <ChatMessage author="advisor" text="…" name={`${advisor.name} is typing`} />}
      </Messages>
      {messages.length === chatGreeting.length && (
        <Suggestions aria-label="Suggested questions">
          {quickReplies.map((reply) => (
            <li key={reply}>
              <button type="button" onClick={() => send(reply)}>
                {reply}
              </button>
            </li>
          ))}
        </Suggestions>
      )}
      <Composer onSubmit={handleSubmit}>
        <TextField
          label="Your message"
          hideLabel
          placeholder="Type your question"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <IconButton
          type="submit"
          icon={<Icon name="chevronRight" />}
          label="Send message"
          disabled={draft.trim() === ""}
        />
      </Composer>
      <OpeningHours hours={chatHours} />
    </Panel>
  );
}

const slideIn = keyframes`
  from {
    transform: translateY(24px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;

const Panel = styled.section`
  position: fixed;
  inset: auto 0 0;
  z-index: ${zIndex.dialog};
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  max-height: 85vh;
  padding: ${spacing.lg};
  border-radius: ${radius.lg} ${radius.lg} 0 0;
  background: ${colors.surface};
  box-shadow: ${shadow.lg};
  color: ${colors.text};
  font-size: ${fontSize.sm};
  animation: ${slideIn} ${motion.slow};

  ${breakpoints.md} {
    inset: auto ${spacing.lg} ${spacing.lg} auto;
    width: 380px;
    max-height: 600px;
    border-radius: ${radius.lg};
  }

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;

const Top = styled.header`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: ${spacing.sm};
  padding-bottom: ${spacing.md};
  border-bottom: 1px solid ${colors.border};

  div {
    display: grid;
  }

  strong {
    font-weight: ${fontWeight.bold};
  }

  span {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }
`;

const Messages = styled.ol`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: ${spacing.sm};
  min-height: 160px;
  overflow-y: auto;
`;

const Suggestions = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.xs};

  button {
    padding: ${spacing.xs} ${spacing.md};
    border: 1px solid ${colors.primary};
    border-radius: ${radius.pill};
    background: ${colors.primarySubtle};
    color: ${colors.primary};
    font: inherit;
    font-size: ${fontSize.xs};
    cursor: pointer;
  }
`;

const Composer = styled.form`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: end;
  gap: ${spacing.sm};
`;
