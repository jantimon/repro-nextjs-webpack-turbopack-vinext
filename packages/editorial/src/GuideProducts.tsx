import { styled } from "@yak/react";
import { getProduct, type Product } from "@example/data";
import { spacing } from "@example/theme";
import { ProductCarousel } from "@example/product";
import { getGuideContent } from "./editorialContent";

type GuideProductsProps = { guideSlug: string };

export function GuideProducts({ guideSlug }: GuideProductsProps) {
  const slugs = getGuideContent(guideSlug)?.productSlugs ?? [];
  const recommended = slugs
    .map((slug) => getProduct(slug))
    .filter((product): product is Product => product !== undefined);

  if (recommended.length === 0) {
    return null;
  }

  return (
    <Wrapper>
      <ProductCarousel title="Gear from this guide" products={recommended} />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  padding-block: ${spacing.xl};
`;
