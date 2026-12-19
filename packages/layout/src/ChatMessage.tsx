import { css, styled } from "@yak/react";
import { colors, fontSize, lineHeight, radius, spacing } from "@example/theme";
import type { ChatAuthor } from "./chatContent";

type ChatMessageProps = { author: ChatAuthor; text: string; time?: string; name?: string };

export function ChatMessage({ author, text, time, name }: ChatMessageProps) {
  const mine = author === "me";

  return (
    <Row $mine={mine}>
      <Bubble $mine={mine}>
        <span>{mine ? "You" : (name ?? "Advisor")}</span>
        {text}
      </Bubble>
      {time && <time>{time}</time>}
    </Row>
  );
}

const Row = styled.li<{ $mine: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: ${({ $mine }) => ($mine ? "flex-end" : "flex-start")};
  gap: ${spacing.xxs};

  time {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }
`;

const Bubble = styled.p<{ $mine: boolean }>`
  max-width: 80%;
  margin: 0;
  padding: ${spacing.sm} ${spacing.md};
  border-radius: ${radius.lg} ${radius.lg} ${radius.lg} ${radius.sm};
  background: ${colors.surfaceRaised};
  color: ${colors.text};
  font-size: ${fontSize.sm};
  line-height: ${lineHeight.normal};

  span {
    display: block;
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }

  ${({ $mine }) =>
    $mine &&
    css`
      border-radius: ${radius.lg} ${radius.lg} ${radius.sm} ${radius.lg};
      background: ${colors.primary};
      color: ${colors.textInverse};

      span {
        color: inherit;
        opacity: 0.8;
      }
    `}
`;
