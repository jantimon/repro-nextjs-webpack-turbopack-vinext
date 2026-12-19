import { styled } from "@yak/react";
import { MaterialTag } from "@example/product";
import { colors, fontSize, lineClamp2, lineHeight, spacing } from "@example/theme";
import { Icon } from "@example/ui";

type HighlightListProps = { items: string[]; material?: string };

export function HighlightList({ items, material }: HighlightListProps) {
  if (items.length === 0) {
    return null;
  }
  return (
    <div>
      <List aria-label="Highlights">
        {items.map((item) => (
          <Item key={item}>
            <Icon name="check" size={18} />
            <span>{item}</span>
          </Item>
        ))}
      </List>
      {material && <MaterialTag material={material} />}
    </div>
  );
}

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  margin-bottom: ${spacing.sm};
  font-size: ${fontSize.sm};
  line-height: ${lineHeight.normal};
`;

const Item = styled.li`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.sm};

  & > svg {
    color: ${colors.success};
  }

  & > span {
    ${lineClamp2};
  }
`;
