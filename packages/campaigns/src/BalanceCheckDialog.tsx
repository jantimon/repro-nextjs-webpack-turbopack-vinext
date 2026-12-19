import { useEffect, useState } from "react";
import { css, styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Button, Dialog, Notice, Spinner, TextField } from "@example/ui";

type Status = "idle" | "checking" | "found" | "not-found";

const CODE_PATTERN = /^\d{4}-?\d{4}-?\d{4}$/;
const LOOKUP_DELAY = 900;

function balanceFor(code: string): number | null {
  const digits = code.replace(/-/g, "");
  return digits.startsWith("0000") ? null : (Number(digits.slice(-4)) % 200) * 100 + 1500;
}

export default function BalanceCheckDialog({ onClose }: { onClose: () => void }) {
  const [code, setCode] = useState("");
  const [pin, setPin] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [balance, setBalance] = useState(0);

  const codeError =
    code !== "" && !CODE_PATTERN.test(code) ? "12 digits, e.g. 4821-0937-5520" : undefined;
  const canCheck = CODE_PATTERN.test(code) && pin.length === 4 && status !== "checking";

  useEffect(() => {
    if (status !== "checking") {
      return;
    }
    const timer = window.setTimeout(() => {
      const result = balanceFor(code);
      setBalance(result ?? 0);
      setStatus(result === null ? "not-found" : "found");
    }, LOOKUP_DELAY);
    return () => window.clearTimeout(timer);
  }, [status, code]);

  return (
    <Dialog open onClose={onClose} title="Check gift card balance" size="sm">
      <Form
        $busy={status === "checking"}
        onSubmit={(event) => {
          event.preventDefault();
          setStatus("checking");
        }}
      >
        <TextField
          label="Card code"
          inputMode="numeric"
          autoComplete="off"
          value={code}
          onChange={(event) => setCode(event.target.value.trim())}
          error={codeError}
        />
        <TextField
          label="PIN"
          inputMode="numeric"
          maxLength={4}
          value={pin}
          onChange={(event) => setPin(event.target.value.replace(/\D/g, ""))}
          hint="4 digits, under the scratch field"
        />
        <Button type="submit" disabled={!canCheck} fullWidth>
          {status === "checking" ? <Spinner size={16} label="Checking balance" /> : "Check balance"}
        </Button>
      </Form>
      {status === "found" && (
        <Result aria-live="polite">
          <span>Balance</span>
          <strong>{formatPrice(balance)}</strong>
          <span>Valid until 31 December 2029</span>
        </Result>
      )}
      {status === "not-found" && (
        <Notice tone="danger" title="Card not found">
          Check the code and PIN. Cards bought in the last hour may not be active yet.
        </Notice>
      )}
    </Dialog>
  );
}

const Form = styled.form<{ $busy: boolean }>`
  display: grid;
  gap: ${spacing.md};
  margin-bottom: ${spacing.lg};

  ${({ $busy }) =>
    $busy &&
    css`
      opacity: 0.7;
      pointer-events: none;
    `}
`;

const Result = styled.p`
  display: grid;
  gap: ${spacing.xxs};
  padding: ${spacing.lg};
  border-radius: ${radius.md};
  background: ${colors.successSubtle};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  text-align: center;

  strong {
    color: ${colors.success};
    font-size: ${fontSize.xxl};
    font-weight: ${fontWeight.bold};
  }
`;
