import { styled } from "@yak/react";
import { pluralize } from "@example/data";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import type { BoxItem } from "./productDetails";

export function InTheBoxList({ items }: { items: BoxItem[] }) {
  const total = items.reduce((sum, item) => sum + item.count, 0);
  return (
    <div>
      <p>{pluralize(total, "part", "parts")} in the box</p>
      <List>
        {items.map((item) => (
          <li key={item.name}>
            <Count $many={item.count > 1}>{item.count}×</Count>
            {item.name}
          </li>
        ))}
      </List>
    </div>
  );
}

const List = styled.ul`
  display: flex;
  flex-direction: column;
  margin-top: ${spacing.md};
  border-top: 1px solid ${colors.border};

  & > li {
    display: flex;
    align-items: center;
    gap: ${spacing.md};
    padding-block: ${spacing.sm};
    border-bottom: 1px solid ${colors.border};
    font-size: ${fontSize.sm};
  }
`;

const Count = styled.span<{ $many: boolean }>`
  min-width: 2.5rem;
  padding: ${spacing.xxs} ${spacing.xs};
  border-radius: ${radius.sm};
  background: ${({ $many }) => ($many ? colors.primarySubtle : colors.surfaceRaised)};
  color: ${({ $many }) => ($many ? colors.primary : colors.textMuted)};
  font-weight: ${fontWeight.bold};
  text-align: center;
  font-variant-numeric: tabular-nums;
`;
