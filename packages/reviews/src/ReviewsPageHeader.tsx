import Link from "next/link";
import { styled } from "@yak/react";
import { getProduct, pluralize } from "@example/data";
import { ProductImage, Rating } from "@example/product";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  lineClamp2,
  radius,
  spacing,
} from "@example/theme";
import { WriteReviewButton } from "./WriteReviewButton";

type ReviewsPageHeaderProps = { productSlug: string };

export function ReviewsPageHeader({ productSlug }: ReviewsPageHeaderProps) {
  const product = getProduct(productSlug);
  if (!product) {
    return null;
  }

  return (
    <Header>
      <Thumb href={`/product/${product.slug}`} aria-label={`Back to ${product.name}`}>
        <ProductImage category={product.category} name={product.name} />
      </Thumb>
      <Info>
        <p>{product.brand}</p>
        <h2>{product.name}</h2>
        <Rating value={product.rating} count={product.reviewCount} />
        <p>
          {pluralize(product.reviewCount, "customer has", "customers have")} rated this{" "}
          {product.subcategory.toLowerCase()}.
        </p>
      </Info>
      <WriteReviewButton productSlug={product.slug} />
    </Header>
  );
}

const Header = styled.section`
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  gap: ${spacing.md} ${spacing.lg};
  align-items: center;
  padding-block: ${spacing.lg};
  border-bottom: 1px solid ${colors.border};

  & > div:last-child {
    grid-column: 1 / -1;
  }

  ${breakpoints.md} {
    grid-template-columns: 128px minmax(0, 1fr) 240px;

    & > div:last-child {
      grid-column: auto;
    }
  }
`;

const Thumb = styled(Link)`
  ${focusRing};
  display: block;
  overflow: hidden;
  border-radius: ${radius.md};
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  & > h2 {
    ${lineClamp2};
    color: ${colors.text};
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }
`;
