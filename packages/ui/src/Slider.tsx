import { styled } from "@yak/react";
import { colors, fontSize, radius, spacing } from "@example/theme";

type SliderProps = {
  min: number;
  max: number;
  step?: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
  format?: (value: number) => string;
};

export function Slider({ min, max, step = 1, value, onChange, format = String }: SliderProps) {
  const [low, high] = value;
  const span = max - min || 1;
  const start = ((low - min) / span) * 100;
  const end = ((high - min) / span) * 100;

  return (
    <div>
      <Track $start={start} $end={end}>
        <input
          type="range"
          aria-label="Minimum"
          aria-valuetext={format(low)}
          min={min}
          max={max}
          step={step}
          value={low}
          onChange={(event) => onChange([Math.min(Number(event.target.value), high), high])}
        />
        <input
          type="range"
          aria-label="Maximum"
          aria-valuetext={format(high)}
          min={min}
          max={max}
          step={step}
          value={high}
          onChange={(event) => onChange([low, Math.max(Number(event.target.value), low)])}
        />
      </Track>
      <Values>
        <span>{format(low)}</span>
        <span>{format(high)}</span>
      </Values>
    </div>
  );
}

const Track = styled.div<{ $start: number; $end: number }>`
  position: relative;
  height: 24px;

  &::before {
    content: "";
    position: absolute;
    top: 50%;
    right: 0;
    left: 0;
    height: 4px;
    border-radius: ${radius.pill};
    background: linear-gradient(
      to right,
      ${colors.border} ${({ $start }) => `${$start}%`},
      ${colors.primary} ${({ $start }) => `${$start}%`},
      ${colors.primary} ${({ $end }) => `${$end}%`},
      ${colors.border} ${({ $end }) => `${$end}%`}
    );
    transform: translateY(-50%);
  }

  & > input {
    position: absolute;
    inset: 0;
    width: 100%;
    margin: 0;
    background: none;
    appearance: none;
    pointer-events: none;
  }

  & > input::-webkit-slider-thumb {
    width: 20px;
    height: 20px;
    border: 2px solid ${colors.primary};
    border-radius: 50%;
    background: ${colors.surface};
    appearance: none;
    pointer-events: auto;
    cursor: grab;
  }

  & > input::-moz-range-thumb {
    width: 16px;
    height: 16px;
    border: 2px solid ${colors.primary};
    border-radius: 50%;
    background: ${colors.surface};
    pointer-events: auto;
    cursor: grab;
  }

  & > input:focus-visible::-webkit-slider-thumb {
    outline: 2px solid ${colors.focus};
    outline-offset: 2px;
  }
`;

const Values = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: ${spacing.xs};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  font-variant-numeric: tabular-nums;
`;
