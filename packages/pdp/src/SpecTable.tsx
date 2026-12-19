import { styled } from "@yak/react";
import { lineClamp2 } from "@example/theme";
import { DefinitionList } from "@example/ui";
import type { Spec } from "./productDetails";

export function SpecTable({ specs }: { specs: Spec[] }) {
  const items = specs.map((spec) => ({
    term: spec.label,
    value: <span title={spec.value}>{spec.value}</span>,
  }));
  return (
    <Wrapper>
      <DefinitionList items={items} dense={specs.length > 4} />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  font-variant-numeric: tabular-nums;

  & span[title] {
    ${lineClamp2};
  }
`;
