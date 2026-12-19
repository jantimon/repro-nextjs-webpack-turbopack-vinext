import { type FormEvent, useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, spacing } from "@example/theme";
import { Button, TextField } from "@example/ui";
import { LazyVoucherDialog } from "./LazyVoucherDialog";
import type { AppliedCode } from "./voucherData";

type VoucherFieldProps = {
  applied: AppliedCode[];
  onApply: (code: string) => string | null;
  onRemove: (code: string) => void;
};

export function VoucherField({ applied, onApply, onRemove }: VoucherFieldProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const apply = (event: FormEvent) => {
    event.preventDefault();
    const message = onApply(code);
    setError(message);
    if (!message) {
      setCode("");
    }
  };

  return (
    <>
      {applied.map((entry) => (
        <Message key={entry.code}>
          {entry.label} applied.{" "}
          <button type="button" onClick={() => onRemove(entry.code)}>
            Remove
          </button>
        </Message>
      ))}
      <Form onSubmit={apply} $hasError={error !== null}>
        <TextField
          label="Voucher code"
          value={code}
          autoComplete="off"
          error={error ?? undefined}
          onChange={(event) => setCode(event.target.value)}
        />
        <Button type="submit" variant="secondary" disabled={code.trim() === ""}>
          Apply
        </Button>
      </Form>
      <Message>
        <button type="button" onClick={() => setDialogOpen(true)}>
          Have a gift card?
        </button>
      </Message>
      {dialogOpen && (
        <LazyVoucherDialog
          applied={applied}
          onClose={() => setDialogOpen(false)}
          onApply={(entry) => {
            const message = onApply(entry.code);
            if (!message) {
              setDialogOpen(false);
            }
            return message;
          }}
        />
      )}
    </>
  );
}

const Form = styled.form<{ $hasError: boolean }>`
  display: flex;
  align-items: flex-end;
  gap: ${spacing.sm};

  & > :first-child {
    flex: 1;
  }

  ${({ $hasError }) =>
    $hasError &&
    css`
      align-items: center;
    `}
`;

const Message = styled.p`
  color: ${colors.success};
  font-size: ${fontSize.sm};

  & button {
    border: 0;
    background: none;
    color: ${colors.textMuted};
    font: inherit;
    text-decoration: underline;
    cursor: pointer;
  }
`;
