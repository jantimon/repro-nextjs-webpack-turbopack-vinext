import { useState } from "react";
import { css, styled } from "@yak/react";
import { categories, type CategoryId, formatPrice } from "@example/data";
import { colors, fontSize, fontWeight, radius, spacing, visuallyHidden } from "@example/theme";
import { Button, Checkbox, Dialog, Slider, TextField } from "@example/ui";

type DealAlertDialogProps = { onClose: () => void; onSaved: () => void };

const PRICE_STEP = 1000;
const PRICE_MAX = 100000;

export default function DealAlertDialog({ onClose, onSaved }: DealAlertDialogProps) {
  const [selected, setSelected] = useState<CategoryId[]>(["tents", "sleeping"]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 40000]);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const emailError = submitted && !email.includes("@") ? "Enter an email address" : undefined;
  const categoryError = submitted && selected.length === 0;

  function toggle(category: CategoryId, checked: boolean) {
    setSelected((previous) =>
      checked ? [...previous, category] : previous.filter((item) => item !== category),
    );
  }

  return (
    <Dialog open onClose={onClose} title="Deal alerts">
      <Form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
          if (email.includes("@") && selected.length > 0) {
            onSaved();
          }
        }}
      >
        <Group $invalid={categoryError}>
          <legend>Categories</legend>
          {categories.map((category) => (
            <Checkbox
              key={category.id}
              label={category.name}
              checked={selected.includes(category.id)}
              onChange={(checked) => toggle(category.id, checked)}
            />
          ))}
          {categoryError && <Error role="alert">Pick at least one category</Error>}
        </Group>
        <Group $invalid={false}>
          <legend>Price between</legend>
          <Slider
            min={0}
            max={PRICE_MAX}
            step={PRICE_STEP}
            value={priceRange}
            onChange={setPriceRange}
            format={formatPrice}
          />
        </Group>
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={emailError}
        />
        <output aria-live="polite">
          Alerts for {selected.length} categories, {formatPrice(priceRange[0])} to{" "}
          {formatPrice(priceRange[1])}
        </output>
        <Button type="submit" fullWidth>
          Save alert
        </Button>
      </Form>
    </Dialog>
  );
}

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};

  output {
    ${visuallyHidden};
  }
`;

const Group = styled.fieldset<{ $invalid: boolean }>`
  display: grid;
  gap: ${spacing.sm};
  margin: 0;
  padding: ${spacing.md};
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};

  legend {
    padding-inline: ${spacing.xs};
    font-weight: ${fontWeight.bold};
  }

  ${({ $invalid }) =>
    $invalid &&
    css`
      border-color: ${colors.danger};
      background: ${colors.dangerSubtle};
    `}
`;

const Error = styled.p`
  color: ${colors.danger};
  font-size: ${fontSize.sm};
`;
