import { type ReactNode, useState } from "react";
import { css, styled } from "@yak/react";
import { colors, focusRing, fontSize, fontWeight, resetButton, spacing } from "@example/theme";

export function ReadMore({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div>
      <Content id="read-more-content" $expanded={expanded}>
        {children}
      </Content>
      <Toggle
        type="button"
        aria-expanded={expanded}
        aria-controls="read-more-content"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "Show less" : "Read more"}
      </Toggle>
    </div>
  );
}

const Content = styled.div<{ $expanded: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  overflow: hidden;

  ${({ $expanded }) =>
    !$expanded &&
    css`
      max-height: 9em;
      mask-image: linear-gradient(to bottom, black 55%, transparent);
    `}
`;

const Toggle = styled.button`
  ${resetButton};
  ${focusRing};
  margin-top: ${spacing.sm};
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};

  &:hover {
    text-decoration: underline;
  }
`;
