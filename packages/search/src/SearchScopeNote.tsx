import Link from "next/link";
import { styled } from "@yak/react";
import type { Category } from "@example/data";
import { colors, focusRing, fontSize, spacing } from "@example/theme";

type SearchScopeNoteProps = { query: string; category?: Category };

export function SearchScopeNote({ query, category }: SearchScopeNoteProps) {
  if (!category) {
    return <Note>Showing results from all categories.</Note>;
  }
  return (
    <Note>
      Showing results in {category.name} only.{" "}
      <Link href={`/search?q=${encodeURIComponent(query)}`}>Search all categories</Link>
    </Note>
  );
}

const Note = styled.p`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.xs};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  & a {
    ${focusRing};
    color: ${colors.primary};
    text-decoration: underline;
  }
`;
