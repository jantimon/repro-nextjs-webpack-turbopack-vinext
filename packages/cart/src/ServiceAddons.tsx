import { useState } from "react";
import { css, styled } from "@yak/react";
import { getProduct } from "@example/data";
import { breakpoints, fontSize, fontWeight, spacing } from "@example/theme";
import { getServiceAddonsFor } from "./serviceData";
import { ServiceAddonRow } from "./ServiceAddonRow";

type ServiceAddonsProps = { productSlug: string; compact?: boolean };

export function ServiceAddons({ productSlug, compact = false }: ServiceAddonsProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const product = getProduct(productSlug);
  const addons = product ? getServiceAddonsFor(product.category) : [];

  if (addons.length === 0) {
    return null;
  }

  const toggle = (id: string, checked: boolean) =>
    setSelected((current) =>
      checked ? [...current, id] : current.filter((entry) => entry !== id),
    );

  return (
    <Fieldset>
      <legend>{compact ? "Add a service" : "Services for this product"}</legend>
      <List $compact={compact}>
        {addons.map((addon) => (
          <li key={addon.id}>
            <ServiceAddonRow
              addon={addon}
              checked={selected.includes(addon.id)}
              onChange={(checked) => toggle(addon.id, checked)}
              showDescription={!compact}
            />
          </li>
        ))}
      </List>
    </Fieldset>
  );
}

const Fieldset = styled.fieldset`
  border: 0;
  padding: 0;
  margin: 0;

  & legend {
    margin-bottom: ${spacing.sm};
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.bold};
  }
`;

const List = styled.ul<{ $compact: boolean }>`
  display: grid;
  gap: ${spacing.sm};

  ${({ $compact }) =>
    $compact &&
    css`
      gap: ${spacing.xs};

      ${breakpoints.md} {
        grid-template-columns: repeat(2, 1fr);
      }
    `}
`;
