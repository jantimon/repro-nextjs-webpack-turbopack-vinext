import { css, styled } from "@yak/react";
import { type CategoryId, getProductsByCategory, guides, stories } from "@example/data";
import { DealBadge, GuideTeaser, ProductCarousel, StoryList } from "@example/product";
import { breakpoints, fontSize, fontWeight, spacing, surface, truncate } from "@example/theme";
import type { NavPromo } from "./navigation";

type MegaMenuPromoProps = {
  categoryId: CategoryId;
  promo: NavPromo;
};

export function MegaMenuPromo({ categoryId, promo }: MegaMenuPromoProps) {
  const categoryProducts = getProductsByCategory(categoryId);

  if (promo.kind === "deal") {
    const dealProducts = categoryProducts.filter((product) => product.previousPrice !== undefined);
    return (
      <Promo $deal>
        <Heading>{promo.title}</Heading>
        <DealBadge endsAt={promo.endsAt} />
        <ProductCarousel
          title="On sale now"
          products={dealProducts.length > 0 ? dealProducts : categoryProducts}
        />
      </Promo>
    );
  }

  const productSlugs = new Set(categoryProducts.map((product) => product.slug));
  const relatedStories = stories
    .filter((story) => story.productSlugs.some((slug) => productSlugs.has(slug)))
    .slice(0, 2);
  const guide = guides.find((candidate) => candidate.slug === promo.guideSlug);
  const topSellers = [...categoryProducts]
    .sort((first, second) => second.reviewCount - first.reviewCount)
    .slice(0, 4);

  return (
    <Promo $deal={false}>
      {guide && <GuideTeaser guide={guide} compact />}
      {topSellers.length > 0 && <ProductCarousel title="Top sellers" products={topSellers} />}
      {relatedStories.length > 0 && <StoryList title="From the trail" stories={relatedStories} />}
    </Promo>
  );
}

const Promo = styled.aside<{ $deal: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  min-width: 0;

  ${({ $deal }) =>
    $deal &&
    css`
      ${surface};
      padding: ${spacing.lg};
    `}

  ${breakpoints.xl} {
    gap: ${spacing.lg};
  }
`;

const Heading = styled.p`
  ${truncate};
  font-size: ${fontSize.lg};
  font-weight: ${fontWeight.bold};
`;
