import { styled } from "@yak/react";
import { formatWeight, pluralize, type Product } from "@example/data";
import { breakpoints, spacing } from "@example/theme";
import type { IconName } from "@example/ui";
import { KeySpecItem } from "./KeySpecItem";

type KeySpecsProps = { product: Product; max?: number };

function getSpecs(product: Product): { icon: IconName; label: string; value: string }[] {
  return [
    { icon: "mountain", label: "Type", value: product.subcategory },
    { icon: "info", label: "Weight", value: formatWeight(product.weightGrams) },
    {
      icon: "truck",
      label: "Delivery",
      value: product.deliveryDays <= 1 ? "Next day" : `${product.deliveryDays} days`,
    },
    {
      icon: "check",
      label: "Colours",
      value: pluralize(product.colors.length, "colour", "colours"),
    },
    { icon: "star", label: "Rating", value: `${product.rating.toFixed(1)} of 5` },
  ];
}

export function KeySpecs({ product, max = 4 }: KeySpecsProps) {
  const specs = getSpecs(product).slice(0, Math.max(3, max));

  return (
    <List>
      {specs.map((spec) => (
        <KeySpecItem key={spec.label} icon={spec.icon} label={spec.label} value={spec.value} />
      ))}
    </List>
  );
}

const List = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${spacing.sm} ${spacing.lg};

  ${breakpoints.lg} {
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  }
`;
