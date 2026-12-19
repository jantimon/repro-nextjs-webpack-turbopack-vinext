import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Icon, type IconName } from "@example/ui";

type RepairStepProps = {
  number: number;
  icon: IconName;
  title: string;
  text: string;
  current?: boolean;
};

export function RepairStep({ number, icon, title, text, current = false }: RepairStepProps) {
  return (
    <Step>
      <Marker $current={current} aria-hidden="true">
        <Icon name={icon} size={18} />
      </Marker>
      <div>
        <h3>
          {number}. {title}
        </h3>
        <p>{text}</p>
      </div>
    </Step>
  );
}

const Step = styled.li`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.md};

  & h3 {
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  & p {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }
`;

const Marker = styled.span<{ $current: boolean }>`
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: ${radius.pill};
  background: ${({ $current }) => ($current ? colors.primary : colors.primarySubtle)};
  color: ${({ $current }) => ($current ? colors.textInverse : colors.primary)};
`;
