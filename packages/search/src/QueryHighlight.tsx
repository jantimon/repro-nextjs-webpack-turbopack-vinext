import { styled } from "@yak/react";
import { colors, fontWeight, radius } from "@example/theme";

type QueryHighlightProps = { text: string; query: string };

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function QueryHighlight({ text, query }: QueryHighlightProps) {
  const words = query.trim().split(/\s+/).filter(Boolean).map(escapeRegExp);
  if (words.length === 0) {
    return <>{text}</>;
  }
  const pattern = new RegExp(`(${words.join("|")})`, "gi");
  const lowerWords = new Set(query.toLowerCase().split(/\s+/));

  return (
    <>
      {text
        .split(pattern)
        .map((part, index) =>
          lowerWords.has(part.toLowerCase()) ? <Mark key={index}>{part}</Mark> : part,
        )}
    </>
  );
}

const Mark = styled.mark`
  padding-inline: 1px;
  border-radius: ${radius.sm};
  background: ${colors.accentSubtle};
  color: inherit;
  font-weight: ${fontWeight.bold};
`;
