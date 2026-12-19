import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Icon, type IconName, Text } from "@example/ui";

type ServicePromiseItemProps = { icon: IconName; title: string; text: string };

export function ServicePromiseItem({ icon, title, text }: ServicePromiseItemProps) {
  return (
    <Item>
      <IconCircle>
        <Icon name={icon} size={22} />
      </IconCircle>
      <div>
        <h3>{title}</h3>
        <Text size="sm" tone="muted">
          {text}
        </Text>
      </div>
    </Item>
  );
}

const Item = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.md};

  h3 {
    margin-bottom: ${spacing.xxs};
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }
`;

const IconCircle = styled.span`
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: ${radius.pill};
  background: ${colors.primarySubtle};
  color: ${colors.primary};
`;
