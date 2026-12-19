import Link from "next/link";
import { styled } from "@yak/react";
import { getProduct } from "@example/data";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  motion,
  spacing,
  truncate,
} from "@example/theme";
import { Card } from "@example/ui";
import { Price, ProductImage, Rating, SeasonTag } from "@example/product";

type GuideProductMentionProps = { productSlug: string; season: string; note: string };

export function GuideProductMention({ productSlug, season, note }: GuideProductMentionProps) {
  const product = getProduct(productSlug);
  if (!product) {
    return null;
  }

  return (
    <Card $interactive>
      <Row>
        <ProductImage category={product.category} name={product.name} />
        <Details>
          <small>{product.brand}</small>
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
          <Rating value={product.rating} count={product.reviewCount} />
          <p>{note}</p>
          <SeasonTag season={season} />
        </Details>
        <Price price={product.price} previousPrice={product.previousPrice} />
      </Row>
    </Card>
  );
}

const Row = styled.div`
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr);
  align-items: center;
  gap: ${spacing.md};
  transition: transform ${motion.normal};

  ${Card}:hover & {
    transform: translateY(-2px);
  }

  & > p:last-child {
    grid-column: 2;
  }

  ${breakpoints.md} {
    grid-template-columns: 96px minmax(0, 1fr) auto;

    & > p:last-child {
      grid-column: auto;
    }
  }
`;

const Details = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.xxs};
  min-width: 0;

  & > small {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
    text-transform: uppercase;
  }

  & > a {
    ${truncate};
    max-width: 100%;
    color: ${colors.text};
    font-weight: ${fontWeight.bold};
    text-decoration: none;
  }

  & > a::after {
    content: "";
    position: absolute;
    inset: 0;
  }

  & > p {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }
`;
