import { useState } from "react";
import { css, styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Icon, IconButton } from "@example/ui";
import { LazyServiceInfoDialog } from "./LazyServiceInfoDialog";
import type { ServiceAddon } from "./serviceData";

type ServiceAddonRowProps = {
  addon: ServiceAddon;
  checked: boolean;
  onChange: (checked: boolean) => void;
  showDescription?: boolean;
};

export function ServiceAddonRow({
  addon,
  checked,
  onChange,
  showDescription = true,
}: ServiceAddonRowProps) {
  const [infoOpen, setInfoOpen] = useState(false);
  return (
    <>
      <Label $checked={checked}>
        <input
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span>
          {addon.name}
          {showDescription && <Description>{addon.description}</Description>}
        </span>
        <strong>+ {formatPrice(addon.price)}</strong>
        <IconButton
          size="sm"
          label={`What ${addon.name} includes`}
          icon={<Icon name="info" size={16} />}
          onClick={(event) => {
            event.preventDefault();
            setInfoOpen(true);
          }}
        />
      </Label>
      {infoOpen && <LazyServiceInfoDialog addon={addon} onClose={() => setInfoOpen(false)} />}
    </>
  );
}

const Label = styled.label<{ $checked: boolean }>`
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  align-items: start;
  gap: ${spacing.sm};
  padding: ${spacing.sm} ${spacing.md};
  border: 1px solid ${colors.border};
  border-radius: ${radius.sm};
  font-size: ${fontSize.sm};
  cursor: pointer;

  & strong {
    font-weight: ${fontWeight.bold};
    white-space: nowrap;
  }

  ${({ $checked }) =>
    $checked &&
    css`
      border-color: ${colors.primary};
      background: ${colors.primarySubtle};
    `}
`;

const Description = styled.span`
  display: block;
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;
