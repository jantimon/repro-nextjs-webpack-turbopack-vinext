import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";

export type PaymentMethod = "card" | "wallet" | "invoice" | "transfer" | "instalments";

const labels: Record<PaymentMethod, string> = {
  card: "Card",
  wallet: "Wallet",
  invoice: "Invoice",
  transfer: "Bank transfer",
  instalments: "Instalments",
};

type PaymentMarkProps = { method: PaymentMethod; highlighted?: boolean };

export function PaymentMark({ method, highlighted = false }: PaymentMarkProps) {
  return <Mark $highlighted={highlighted}>{labels[method]}</Mark>;
}

const Mark = styled.span<{ $highlighted: boolean }>`
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  padding: ${spacing.xs} ${spacing.md};
  border: 1px solid ${({ $highlighted }) => ($highlighted ? colors.primary : colors.border)};
  border-radius: ${radius.sm};
  background: ${({ $highlighted }) => ($highlighted ? colors.primarySubtle : colors.surface)};
  color: ${({ $highlighted }) => ($highlighted ? colors.primary : colors.text)};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
  white-space: nowrap;
`;
