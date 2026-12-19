import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius } from "@example/theme";
import type { PaymentMethodId } from "./checkoutData";

const marks: Record<PaymentMethodId, { text: string; background: string; color: string }> = {
  card: { text: "CARD", background: colors.primary, color: colors.textInverse },
  wallet: { text: "Wallet", background: colors.primarySubtle, color: colors.primary },
  invoice: { text: "INV", background: colors.surfaceRaised, color: colors.text },
  instalments: { text: "3–24", background: colors.accentSubtle, color: colors.accent },
  transfer: { text: "BANK", background: colors.surfaceRaised, color: colors.textMuted },
};

export function PaymentMethodLogo({ method }: { method: PaymentMethodId }) {
  const mark = marks[method];
  return (
    <Mark aria-hidden="true" $background={mark.background} $color={mark.color}>
      {mark.text}
    </Mark>
  );
}

const Mark = styled.span<{ $background: string; $color: string }>`
  display: inline-grid;
  place-items: center;
  min-width: 48px;
  height: 28px;
  padding-inline: 6px;
  border: 1px solid ${colors.border};
  border-radius: ${radius.sm};
  background: ${({ $background }) => $background};
  color: ${({ $color }) => $color};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
  letter-spacing: 0.02em;
`;
