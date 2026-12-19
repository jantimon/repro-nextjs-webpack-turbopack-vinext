import { styled } from "@yak/react";
import { colors, fontSize, spacing, truncate } from "@example/theme";
import { Icon } from "@example/ui";

export function SecureCheckoutNote() {
  return (
    <Note>
      <Icon name="lock" size={16} />
      <span>Encrypted connection. We never store your full card number.</span>
    </Note>
  );
}

const Note = styled.p`
  display: flex;
  align-items: center;
  gap: ${spacing.xs};
  margin: 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};

  & > svg {
    flex-shrink: 0;
    fill: none;
    stroke: ${colors.success};
    stroke-width: 2;
    stroke-linejoin: round;
  }

  & > span {
    ${truncate};
  }
`;
