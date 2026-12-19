import Link from "next/link";
import { styled } from "@yak/react";
import { formatPrice, type Product } from "@example/data";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { getAccessoryFor } from "./serviceData";

export function AccessoryHint({ product }: { product: Product }) {
  const accessory = getAccessoryFor(product);
  if (!accessory) {
    return null;
  }

  return (
    <Hint>
      <Label>Often bought with</Label>
      <Link href={`/product/${accessory.slug}`}>
        {accessory.brand} {accessory.name}
      </Link>{" "}
      · {formatPrice(accessory.price)}
    </Hint>
  );
}

const Hint = styled.p`
  padding: ${spacing.md};
  border-radius: ${radius.md};
  background: ${colors.accentSubtle};
  font-size: ${fontSize.sm};

  & a {
    color: ${colors.text};
    font-weight: ${fontWeight.bold};
  }
`;

const Label = styled.span`
  display: block;
  margin-bottom: ${spacing.xxs};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;
