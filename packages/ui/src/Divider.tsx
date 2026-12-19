import { css, styled } from "@yak/react";
import { colors, fontSize, spacing } from "@example/theme";

type DividerProps = { label?: string };

export function Divider({ label }: DividerProps) {
  if (!label) {
    return <Rule $labelled={false} />;
  }
  return (
    <Rule $labelled role="separator" aria-label={label}>
      <Label>{label}</Label>
    </Rule>
  );
}

const Rule = styled.div<{ $labelled: boolean }>`
  margin-block: ${spacing.lg};
  border-top: 1px solid ${colors.border};

  ${({ $labelled }) =>
    $labelled &&
    css`
      display: flex;
      align-items: center;
      gap: ${spacing.md};
      border-top: 0;

      &::before,
      &::after {
        content: "";
        flex: 1;
        border-top: 1px solid ${colors.border};
      }
    `}
`;

const Label = styled.span`
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  letter-spacing: 0.04em;
  text-transform: uppercase;
`;
