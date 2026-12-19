import { useState } from "react";
import { css, styled } from "@yak/react";
import type { Category } from "@example/data";
import { focusRing, fontSize, lineClamp2, lineHeight, resetButton, spacing } from "@example/theme";
import { categoryIntros } from "./categoryContent";

type CategoryIntroProps = { category: Category };

export function CategoryIntro({ category }: CategoryIntroProps) {
  const [expanded, setExpanded] = useState(false);
  const text = categoryIntros[category.id];

  return (
    <section aria-label={`About ${category.name.toLowerCase()}`}>
      <Text $expanded={expanded}>{text}</Text>
      <More type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? "Read less" : "Read more"}
      </More>
    </section>
  );
}

const Text = styled.p<{ $expanded: boolean }>`
  max-width: 72ch;
  font-size: ${fontSize.md};
  line-height: ${lineHeight.normal};

  ${({ $expanded }) =>
    !$expanded &&
    css`
      ${lineClamp2};
    `}
`;

const More = styled.button`
  ${resetButton};
  ${focusRing};
  margin-top: ${spacing.xs};
  font-size: ${fontSize.sm};
  text-decoration: underline;
`;
