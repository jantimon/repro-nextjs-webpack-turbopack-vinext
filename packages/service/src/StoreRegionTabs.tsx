import { css, styled } from "@yak/react";
import { spacing } from "@example/theme";
import { SegmentedControl } from "@example/ui";
import { regions, type Region } from "./storeDetails";

type RegionFilter = Region | "all";

type StoreRegionTabsProps = {
  value: RegionFilter;
  counts: Record<Region, number>;
  onChange: (value: RegionFilter) => void;
};

function isRegionFilter(value: string): value is RegionFilter {
  return value === "all" || regions.some((region) => region.value === value);
}

export function StoreRegionTabs({ value, counts, onChange }: StoreRegionTabsProps) {
  const options = [
    { value: "all", label: "All" },
    ...regions.map((region) => ({
      value: region.value,
      label: `${region.label} (${counts[region.value]})`,
    })),
  ];

  return (
    <Wrapper $scroll={options.length > 4}>
      <SegmentedControl
        label="Region"
        value={value}
        options={options}
        onChange={(next) => {
          if (isRegionFilter(next)) {
            onChange(next);
          }
        }}
      />
    </Wrapper>
  );
}

const Wrapper = styled.div<{ $scroll: boolean }>`
  margin-block: ${spacing.md};

  ${({ $scroll }) =>
    $scroll &&
    css`
      overflow-x: auto;
      padding-bottom: ${spacing.xs};
      scrollbar-width: thin;
    `}
`;
