import Link from "next/link";
import { useState } from "react";
import { css, styled } from "@yak/react";
import { type CategoryId, type Product, useCart } from "@example/data";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  resetButton,
  spacing,
} from "@example/theme";
import { Button, Dialog } from "@example/ui";
import { AvailabilityLabel } from "./AvailabilityLabel";
import { ClubPrice } from "./ClubPrice";
import { ColorName } from "./ColorName";
import { ColorSwatches } from "./ColorSwatches";
import { KeySpecs } from "./KeySpecs";
import { Price } from "./Price";
import { ProductImage } from "./ProductImage";
import { Rating } from "./Rating";
import { SeasonTag } from "./SeasonTag";
import { SizeRange } from "./SizeRange";
import { StockCount } from "./StockCount";

type QuickViewDialogProps = { onClose: () => void; product: Product };

const seasonByCategory: Record<CategoryId, string> = {
  tents: "3 seasons",
  backpacks: "All year",
  clothing: "Autumn and winter",
  footwear: "All year",
  cooking: "All year",
  sleeping: "3 seasons",
  climbing: "Spring to autumn",
  water: "Summer",
};

export default function QuickViewDialog({ onClose, product }: QuickViewDialogProps) {
  const { addToCart, openMiniCart } = useCart();
  const [color, setColor] = useState(product.colors[0] ?? "");
  const soldOut = product.stock === 0;

  const add = () => {
    addToCart(product.slug, color);
    onClose();
    openMiniCart();
  };

  return (
    <Dialog open onClose={onClose} title={product.name} size="lg">
      <Layout>
        <Media>
          <ProductImage category={product.category} name={product.name} />
          <SeasonTag season={seasonByCategory[product.category]} />
        </Media>
        <Info>
          <p>
            {product.brand} · {product.subcategory}
          </p>
          <Rating value={product.rating} count={product.reviewCount} />
          <Price price={product.price} previousPrice={product.previousPrice} size="lg" />
          <ClubPrice price={product.price} />
          {product.colors.length > 1 ? (
            <fieldset>
              <legend>
                Colour: <ColorName color={color} />
              </legend>
              {product.colors.map((name) => (
                <ColorChoice
                  key={name}
                  type="button"
                  aria-pressed={name === color}
                  $selected={name === color}
                  onClick={() => setColor(name)}
                >
                  {name}
                </ColorChoice>
              ))}
            </fieldset>
          ) : (
            <ColorSwatches colors={product.colors} />
          )}
          <SizeRange product={product} />
          <KeySpecs product={product} max={4} />
          <AvailabilityLabel stock={product.stock} deliveryDays={product.deliveryDays} />
          <StockCount stock={product.stock} />
          <Button fullWidth size="lg" disabled={soldOut} onClick={add}>
            {soldOut ? "Sold out" : "Add to cart"}
          </Button>
          <Link href={`/product/${product.slug}`} onClick={onClose}>
            All details and reviews
          </Link>
        </Info>
      </Layout>
    </Dialog>
  );
}

const Layout = styled.div`
  display: grid;
  gap: ${spacing.lg};

  ${breakpoints.md} {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: ${spacing.xl};
  }
`;

const Media = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  align-items: flex-start;
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  font-size: ${fontSize.sm};

  & > p {
    margin: 0;
    color: ${colors.textMuted};
  }

  & > fieldset {
    display: flex;
    flex-wrap: wrap;
    gap: ${spacing.xs};
    margin: 0;
    padding: 0;
    border: 0;
  }

  & legend {
    width: 100%;
    margin-bottom: ${spacing.xs};
    font-weight: ${fontWeight.medium};
  }

  & > a {
    ${focusRing};
    align-self: center;
    color: ${colors.primary};
    font-weight: ${fontWeight.medium};
  }
`;

const ColorChoice = styled.button<{ $selected: boolean }>`
  ${resetButton};
  ${focusRing};
  padding: ${spacing.xs} ${spacing.md};
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  font-size: ${fontSize.sm};

  ${({ $selected }) =>
    $selected &&
    css`
      border-color: ${colors.primary};
      background: ${colors.primarySubtle};
      color: ${colors.primary};
    `}
`;
