import Link from "next/link";
import { styled } from "@yak/react";
import { colors, focusRing, fontSize, fontWeight } from "@example/theme";
import { getSpellingFix } from "./searchContent";

type SpellingSuggestionProps = { query: string };

export function SpellingSuggestion({ query }: SpellingSuggestionProps) {
  const suggestion = getSpellingFix(query);
  if (!suggestion) {
    return null;
  }
  return (
    <p>
      Did you mean{" "}
      <Suggestion href={`/search?q=${encodeURIComponent(suggestion)}`}>{suggestion}</Suggestion>?
    </p>
  );
}

const Suggestion = styled(Link)`
  ${focusRing};
  color: ${colors.primary};
  font-size: ${fontSize.md};
  font-style: italic;
  font-weight: ${fontWeight.bold};
  text-decoration: underline;
  text-underline-offset: 3px;

  &:hover {
    color: ${colors.primaryHover};
  }
`;
