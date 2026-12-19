import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Icon, type IconName } from "@example/ui";

type KeySpecItemProps = { icon: IconName; label: string; value: string };

export function KeySpecItem({ icon, label, value }: KeySpecItemProps) {
  return (
    <Item>
      <IconBox>
        <Icon name={icon} size={16} />
      </IconBox>
      <div>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    </Item>
  );
}

const Item = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  font-size: ${fontSize.sm};

  dt {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }

  dd {
    font-weight: ${fontWeight.medium};
  }
`;

const IconBox = styled.span`
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: ${radius.sm};
  background: ${colors.primarySubtle};
  color: ${colors.primary};
`;
