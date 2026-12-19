import { useState } from "react";
import { css, styled } from "@yak/react";
import { colors, focusRing, fontSize, radius, resetButton, spacing } from "@example/theme";

export function ReviewHelpfulButton({ count }: { count: number }) {
  const [voted, setVoted] = useState(false);
  const total = count + (voted ? 1 : 0);

  return (
    <Toggle type="button" aria-pressed={voted} $voted={voted} onClick={() => setVoted(!voted)}>
      {voted ? "Thanks for your vote" : "Helpful"} ({total})
    </Toggle>
  );
}

const Toggle = styled.button<{ $voted: boolean }>`
  ${resetButton};
  ${focusRing};
  padding: ${spacing.xs} ${spacing.md};
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};

  &:hover {
    border-color: ${colors.borderStrong};
  }

  ${({ $voted }) =>
    $voted &&
    css`
      border-color: ${colors.primary};
      background: ${colors.primarySubtle};
      color: ${colors.primary};
    `}
`;
