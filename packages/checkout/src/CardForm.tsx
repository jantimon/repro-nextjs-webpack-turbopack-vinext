import { useState } from "react";
import { css, styled } from "@yak/react";
import { breakpoints, colors, focusRing, fontSize, radius, spacing } from "@example/theme";
import { TextField, Tooltip } from "@example/ui";

function formatCardNumber(value: string): string {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");
}

function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

function passesLuhn(digits: string): boolean {
  let sum = 0;
  [...digits].reverse().forEach((char, index) => {
    const value = Number(char) * (index % 2 === 1 ? 2 : 1);
    sum += value > 9 ? value - 9 : value;
  });
  return sum % 10 === 0;
}

function cardBrand(number: string): string | null {
  if (number.startsWith("4")) {
    return "Debit card";
  }
  if (/^5[1-5]/.test(number)) {
    return "Credit card";
  }
  if (/^3[47]/.test(number)) {
    return "Charge card";
  }
  return null;
}

export function CardForm() {
  const [number, setNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [saveCard, setSaveCard] = useState(false);
  const brand = cardBrand(number);
  const digits = number.replace(/\s/g, "");
  const month = Number(expiry.slice(0, 2));
  const expiryError =
    expiry.length === 5 && (month < 1 || month > 12) ? "Check the month." : undefined;

  return (
    <Fields>
      <Wide>
        <TextField
          label="Card number"
          inputMode="numeric"
          autoComplete="cc-number"
          placeholder="1234 5678 9012 3456"
          value={number}
          hint={brand ?? undefined}
          error={
            digits.length >= 13 && !passesLuhn(digits)
              ? "This card number is not valid."
              : undefined
          }
          onChange={(event) => setNumber(formatCardNumber(event.target.value))}
        />
      </Wide>
      <TextField
        label="Expiry (MM/YY)"
        inputMode="numeric"
        autoComplete="cc-exp"
        value={expiry}
        error={expiryError}
        onChange={(event) => setExpiry(formatExpiry(event.target.value))}
      />
      <div>
        <TextField
          label="Security code"
          inputMode="numeric"
          autoComplete="cc-csc"
          maxLength={4}
          value={cvc}
          onChange={(event) => setCvc(event.target.value.replace(/\D/g, ""))}
        />
        <Tooltip content="The three digits on the back of your card, four on the front for charge cards.">
          <Help>Where do I find it?</Help>
        </Tooltip>
      </div>
      <Wide $toggle>
        <label>
          <input
            type="checkbox"
            checked={saveCard}
            onChange={(event) => setSaveCard(event.target.checked)}
          />{" "}
          Save this card for faster checkout next time
        </label>
      </Wide>
    </Fields>
  );
}

const Fields = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};
  padding: ${spacing.lg};
  border-radius: ${radius.md};
  background: ${colors.surfaceRaised};

  ${breakpoints.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const Wide = styled.div<{ $toggle?: boolean }>`
  grid-column: 1 / -1;

  ${({ $toggle }) =>
    $toggle &&
    css`
      color: ${colors.textMuted};
      font-size: ${fontSize.sm};
    `}
`;

const Help = styled.span`
  ${focusRing};
  display: inline-block;
  margin-top: ${spacing.xs};
  color: ${colors.primary};
  font-size: ${fontSize.xs};
  text-decoration: underline dotted;
`;
