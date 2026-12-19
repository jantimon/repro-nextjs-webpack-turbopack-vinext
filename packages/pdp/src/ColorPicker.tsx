import { styled } from "@yak/react";
import { ColorName } from "@example/product";
import { breakpoints, fontSize, spacing, truncate } from "@example/theme";
import { ColorOption } from "./ColorOption";
import { getSwatch } from "./productDetails";

type ColorPickerProps = {
  colors: string[];
  value: string;
  onChange: (color: string) => void;
};

export function ColorPicker({ colors, value, onChange }: ColorPickerProps) {
  const others = colors.length - 1;
  return (
    <fieldset>
      <Legend>
        Colour: <ColorName color={value} />
        {others > 0 && ` · ${others} more`}
      </Legend>
      <Options role="radiogroup" aria-label="Colour" $count={colors.length}>
        {colors.map((color) => (
          <ColorOption
            key={color}
            name={color}
            swatch={getSwatch(color)}
            selected={color === value}
            onSelect={() => onChange(color)}
          />
        ))}
      </Options>
    </fieldset>
  );
}

const Legend = styled.legend`
  ${truncate};
  max-width: 100%;
  margin-bottom: ${spacing.sm};
  font-size: ${fontSize.sm};
`;

const Options = styled.div<{ $count: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $count }) => Math.min($count, 6)}, 44px);
  gap: ${spacing.sm};

  ${breakpoints.md} {
    grid-template-columns: repeat(${({ $count }) => Math.min($count, 8)}, 40px);
  }
`;
