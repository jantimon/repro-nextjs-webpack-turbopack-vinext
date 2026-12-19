import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing, truncate } from "@example/theme";
import type { SpecGroupData } from "./productDetails";
import { SpecTable } from "./SpecTable";

export function SpecGroup({ group }: { group: SpecGroupData }) {
  const headingId = `spec-group-${group.title.toLowerCase().replace(/\W+/g, "-")}`;
  return (
    <Group aria-labelledby={headingId}>
      <h3 id={headingId}>{group.title}</h3>
      <SpecTable specs={group.specs} />
    </Group>
  );
}

const Group = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};

  & > h3 {
    ${truncate};
    padding-bottom: ${spacing.xs};
    border-bottom: 2px solid ${colors.text};
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }
`;
