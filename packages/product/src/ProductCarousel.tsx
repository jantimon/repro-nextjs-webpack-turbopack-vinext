import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { breakpoints, fontSize, fontWeight, spacing } from "@example/theme";
import { Carousel } from "@example/ui";
import { ProductTile } from "./ProductTile";

type ProductCarouselProps = { title: string; products: Product[] };

export function ProductCarousel({ title, products }: ProductCarouselProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section>
      <Title>{title}</Title>
      <Carousel label={title} itemWidth="220px">
        {products.map((product) => (
          <ProductTile key={product.id} product={product} />
        ))}
      </Carousel>
    </section>
  );
}

const Title = styled.h3`
  margin-bottom: ${spacing.md};
  font-size: ${fontSize.md};
  font-weight: ${fontWeight.bold};

  ${breakpoints.md} {
    margin-bottom: ${spacing.lg};
    font-size: ${fontSize.lg};
  }
`;
