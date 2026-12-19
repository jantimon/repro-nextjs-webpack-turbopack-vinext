import { useState, type FormEvent } from "react";
import { css, styled } from "@yak/react";
import { formatPrice, type Product } from "@example/data";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Button, Dialog, Slider, TextField } from "@example/ui";

type PriceAlertDialogProps = { onClose: () => void; product: Product };

const STEP_CENTS = 500;

function roundDown(cents: number): number {
  return Math.floor(cents / STEP_CENTS) * STEP_CENTS;
}

export default function PriceAlertDialog({ onClose, product }: PriceAlertDialogProps) {
  const floor = roundDown(product.price * 0.5);
  const [range, setRange] = useState<[number, number]>([floor, roundDown(product.price * 0.9)]);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const [saved, setSaved] = useState(false);

  const target = range[1];
  const saving = product.price - target;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(undefined);
    setSaved(true);
  };

  if (saved) {
    return (
      <Dialog open onClose={onClose} title="Price alert set" size="sm">
        <Summary $saved>
          We will email {email} as soon as the {product.name} costs {formatPrice(target)} or less.
        </Summary>
        <Button variant="secondary" onClick={onClose}>
          Done
        </Button>
      </Dialog>
    );
  }

  return (
    <Dialog open onClose={onClose} title="Set a price alert" size="sm">
      <Form onSubmit={submit} noValidate>
        <Summary $saved={false}>
          Now {formatPrice(product.price)}. Alert me at <strong>{formatPrice(target)}</strong>
          {saving > 0 && ` (${formatPrice(saving)} less)`}.
        </Summary>
        <Slider
          min={floor}
          max={product.price}
          step={STEP_CENTS}
          value={range}
          onChange={setRange}
          format={formatPrice}
        />
        <TextField
          label="Email address"
          type="email"
          autoComplete="email"
          value={email}
          error={error}
          onChange={(event) => setEmail(event.target.value)}
          hint="One email when the price drops. The alert ends after 6 months."
        />
        <Button type="submit">Create alert</Button>
      </Form>
    </Dialog>
  );
}

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
`;

const Summary = styled.p<{ $saved: boolean }>`
  margin: 0;
  padding: ${spacing.md};
  border-radius: ${radius.md};
  background: ${colors.surfaceRaised};
  font-size: ${fontSize.sm};

  & > strong {
    color: ${colors.sale};
    font-weight: ${fontWeight.bold};
  }

  ${({ $saved }) =>
    $saved &&
    css`
      margin-bottom: ${spacing.lg};
      background: ${colors.successSubtle};
      color: ${colors.success};
    `}
`;
