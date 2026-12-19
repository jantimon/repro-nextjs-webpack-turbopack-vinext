import { css, styled } from "@yak/react";
import type { Product } from "@example/data";
import { SizeRange } from "@example/product";
import { breakpoints, fontSize, spacing, truncate } from "@example/theme";
import { Select } from "@example/ui";
import { FitNote } from "./FitNote";
import type { SizeChart } from "./productDetails";
import { SizeGuideLink } from "./SizeGuideLink";
import { SizeOption } from "./SizeOption";

type SizePickerProps = {
  product?: Product;
  sizes: string[];
  soldOut: string[];
  value: string;
  onChange: (size: string) => void;
  chart?: SizeChart;
};

export function SizePicker({ product, sizes, soldOut, value, onChange, chart }: SizePickerProps) {
  const available = sizes.filter((size) => !soldOut.includes(size));
  const options = sizes.map((size) => ({
    value: size,
    label: soldOut.includes(size) ? `${size} – sold out` : size,
  }));

  return (
    <Picker>
      <div>
        <span id="size-label">
          Size{value ? `: ${value}` : ""}
          {available.length === 0 && " (all sizes sold out)"}
        </span>
        {chart && <SizeGuideLink chart={chart} />}
      </div>
      {product && <SizeRange product={product} />}
      <Buttons role="radiogroup" aria-labelledby="size-label" $wide={sizes.length > 6}>
        {sizes.map((size) => (
          <SizeOption
            key={size}
            label={size}
            soldOut={soldOut.includes(size)}
            selected={size === value}
            onSelect={() => onChange(size)}
          />
        ))}
      </Buttons>
      <PhoneSelect>
        <Select label="Size" value={value} options={options} onChange={onChange} hideLabel />
      </PhoneSelect>
      {chart && <FitNote text={chart.fitNote} sizes={sizes} />}
    </Picker>
  );
}

const Picker = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};

  & > div:first-child {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: ${spacing.md};
    font-size: ${fontSize.sm};
  }

  & > div:first-child > span {
    ${truncate};
  }
`;

const Buttons = styled.div<{ $wide: boolean }>`
  display: none;

  ${breakpoints.md} {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(56px, 1fr));
    gap: ${spacing.sm};

    ${({ $wide }) =>
      $wide &&
      css`
        grid-template-columns: repeat(auto-fill, minmax(48px, 1fr));
      `}
  }
`;

const PhoneSelect = styled.div`
  ${breakpoints.md} {
    display: none;
  }
`;
