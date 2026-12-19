import { useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing, surface } from "@example/theme";
import { Button, Dialog, Slider } from "@example/ui";
import { SizeOption } from "./SizeOption";

type FitFinderDialogProps = { onClose: () => void; sizes?: string[] };

const DEFAULT_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const HEIGHT = { min: 150, max: 205 };
const WEIGHT = { min: 45, max: 120 };

function recommend(height: number, weight: number, count: number): number {
  const heightScore = (height - HEIGHT.min) / (HEIGHT.max - HEIGHT.min);
  const weightScore = (weight - WEIGHT.min) / (WEIGHT.max - WEIGHT.min);
  const index = Math.round(((heightScore + weightScore) / 2) * (count - 1));
  return Math.min(Math.max(index, 0), count - 1);
}

export default function FitFinderDialog({ onClose, sizes = DEFAULT_SIZES }: FitFinderDialogProps) {
  const [height, setHeight] = useState(175);
  const [weight, setWeight] = useState(72);
  const [chosen, setChosen] = useState<string | null>(null);
  const recommended = sizes[recommend(height, weight, sizes.length)] ?? sizes[0] ?? "";
  const selected = chosen ?? recommended;

  return (
    <Dialog open onClose={onClose} title="Find my size">
      <Fields>
        <label>
          Height <output>{height} cm</output>
        </label>
        <Slider
          min={HEIGHT.min}
          max={HEIGHT.max}
          value={[HEIGHT.min, height]}
          onChange={([, high]) => setHeight(high)}
          format={(value) => `${value} cm`}
        />
        <label>
          Weight <output>{weight} kg</output>
        </label>
        <Slider
          min={WEIGHT.min}
          max={WEIGHT.max}
          value={[WEIGHT.min, weight]}
          onChange={([, high]) => setWeight(high)}
          format={(value) => `${value} kg`}
        />
      </Fields>
      <Result $changed={chosen !== null && chosen !== recommended}>
        <p>
          We recommend <strong>{recommended}</strong>. Between two sizes? Take the larger one if you
          layer underneath.
        </p>
        <Sizes role="radiogroup" aria-label="Size" $count={sizes.length}>
          {sizes.map((size) => (
            <SizeOption
              key={size}
              label={size}
              soldOut={false}
              selected={size === selected}
              onSelect={() => setChosen(size)}
            />
          ))}
        </Sizes>
      </Result>
      <Button fullWidth onClick={onClose}>
        Use size {selected}
      </Button>
    </Dialog>
  );
}

const Fields = styled.div`
  display: grid;
  gap: ${spacing.sm};
  margin-bottom: ${spacing.xl};

  & label {
    display: flex;
    justify-content: space-between;
    font-weight: ${fontWeight.medium};
  }

  & output {
    color: ${colors.primary};
    font-variant-numeric: tabular-nums;
  }
`;

const Result = styled.div<{ $changed: boolean }>`
  ${surface};
  margin-bottom: ${spacing.xl};
  padding: ${spacing.lg};
  font-size: ${fontSize.sm};

  ${({ $changed }) =>
    $changed &&
    css`
      border-color: ${colors.warning};
      background: ${colors.warningSubtle};
    `}
`;

const Sizes = styled.div<{ $count: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $count }) => Math.min($count, 6)}, minmax(0, 1fr));
  gap: ${spacing.xs};
  margin-top: ${spacing.md};
  border-radius: ${radius.sm};
`;
