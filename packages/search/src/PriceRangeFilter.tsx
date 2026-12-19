import { useEffect, useState } from "react";
import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { breakpoints, fontSize, radius, spacing } from "@example/theme";
import { Slider } from "@example/ui";

type PriceRangeFilterProps = {
  /** Lowest and highest price in cents. */
  bounds: [number, number];
  value: [number, number] | null;
  onChange: (value: [number, number] | null) => void;
};

const toEuros = (cents: number) => String(Math.round(cents / 100));

export function PriceRangeFilter({ bounds, value, onChange }: PriceRangeFilterProps) {
  const [low, high] = value ?? bounds;
  const [draft, setDraft] = useState([toEuros(low), toEuros(high)]);

  useEffect(() => {
    setDraft([toEuros(low), toEuros(high)]);
  }, [low, high]);

  function commit(next: [number, number]) {
    const nextLow = Math.max(bounds[0], Math.min(...next));
    const nextHigh = Math.min(bounds[1], Math.max(...next));
    const isFullRange = nextLow === bounds[0] && nextHigh === bounds[1];
    onChange(isFullRange ? null : [nextLow, nextHigh]);
  }

  function commitDraft() {
    const [draftLow, draftHigh] = draft.map((euros) => Number(euros) * 100);
    if (Number.isFinite(draftLow) && Number.isFinite(draftHigh)) {
      commit([draftLow, draftHigh]);
    }
  }

  if (bounds[0] === bounds[1]) {
    return null;
  }

  return (
    <Wrapper>
      <Slider
        min={bounds[0]}
        max={bounds[1]}
        step={1000}
        value={[low, high]}
        onChange={commit}
        format={formatPrice}
      />
      <Inputs>
        {(["From", "To"] as const).map((label, index) => (
          <label key={label}>
            {label} (€)
            <input
              type="number"
              inputMode="numeric"
              min={0}
              value={draft[index]}
              onChange={(event) =>
                setDraft(
                  index === 0 ? [event.target.value, draft[1]] : [draft[0], event.target.value],
                )
              }
              onBlur={commitDraft}
              onKeyDown={(event) => event.key === "Enter" && commitDraft()}
            />
          </label>
        ))}
      </Inputs>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: grid;
  gap: ${spacing.md};
  padding-block: ${spacing.xs};
`;

const Inputs = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${spacing.sm};
  font-size: ${fontSize.xs};

  & label {
    display: grid;
    gap: ${spacing.xxs};
  }

  & input {
    width: 100%;
    padding: ${spacing.xs} ${spacing.sm};
    border: 1px solid;
    border-radius: ${radius.sm};
    font-size: ${fontSize.sm};
  }

  ${breakpoints.lg} {
    gap: ${spacing.md};
  }
`;
