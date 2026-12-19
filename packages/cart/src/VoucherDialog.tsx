import { type FormEvent, useState } from "react";
import { css, styled } from "@yak/react";
import { getProduct, useCart } from "@example/data";
import { colors, fontSize, fontWeight, spacing, surface } from "@example/theme";
import { Button, Dialog, Notice, TextField } from "@example/ui";
import { VoucherCodeList } from "./VoucherCodeList";
import { type AppliedCode, redeemCode } from "./voucherData";

type VoucherDialogProps = {
  onClose: () => void;
  applied?: AppliedCode[];
  /** Returns an error message when the order cannot take the code. */
  onApply: (entry: AppliedCode) => string | null;
  onRemove?: (code: string) => void;
};

export default function VoucherDialog({
  onClose,
  applied = [],
  onApply,
  onRemove,
}: VoucherDialogProps) {
  const { lines } = useCart();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [lastApplied, setLastApplied] = useState<AppliedCode | null>(null);
  const subtotal = lines.reduce(
    (sum, line) => sum + (getProduct(line.productSlug)?.price ?? 0) * line.quantity,
    0,
  );

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const result = redeemCode(code, subtotal, applied);
    if ("error" in result) {
      setError(result.error);
      return;
    }
    const message = onApply(result.applied);
    setError(message);
    if (!message) {
      setLastApplied(result.applied);
      setCode("");
    }
  };

  return (
    <Dialog open onClose={onClose} title="Voucher or gift card" size="sm">
      <Form onSubmit={submit} $invalid={error !== null}>
        <TextField
          label="Code"
          hint="Gift card codes are on the back of the card, below the scratch field."
          value={code}
          autoComplete="off"
          autoCapitalize="characters"
          error={error ?? undefined}
          onChange={(event) => setCode(event.target.value)}
        />
        <Button type="submit" disabled={code.trim() === ""}>
          Redeem
        </Button>
      </Form>
      {lastApplied && (
        <Notice tone="success" title="Code added">
          {lastApplied.label} is now on your order.
        </Notice>
      )}
      {onRemove && applied.length > 0 && (
        <>
          <Subheading>On your order</Subheading>
          <VoucherCodeList codes={applied} onRemove={onRemove} />
        </>
      )}
      <Rules>
        One voucher per order. Gift cards can be combined with each other and with a voucher.
      </Rules>
    </Dialog>
  );
}

const Form = styled.form<{ $invalid: boolean }>`
  display: flex;
  align-items: flex-end;
  gap: ${spacing.sm};
  margin-bottom: ${spacing.lg};

  & > :first-child {
    flex: 1;
  }

  ${({ $invalid }) =>
    $invalid &&
    css`
      align-items: center;
    `}
`;

const Subheading = styled.h3`
  margin: ${spacing.lg} 0 ${spacing.sm};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.medium};
`;

const Rules = styled.p`
  ${surface};
  margin-top: ${spacing.lg};
  padding: ${spacing.md};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;
