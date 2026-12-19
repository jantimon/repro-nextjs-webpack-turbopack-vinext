import { keyframes, styled } from "@yak/react";
import { discountPercent } from "@example/data";
import { DealBadge } from "@example/product";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
  spacing,
} from "@example/theme";
import { getDealProducts, saleEndsAt } from "./campaignContent";

type DealsHeroProps = { title?: string };

export function DealsHero({ title = "Winter sale" }: DealsHeroProps) {
  const deals = getDealProducts();
  const bestDiscount = Math.max(
    0,
    ...deals.map((product) =>
      discountPercent(product.price, product.previousPrice ?? product.price),
    ),
  );

  return (
    <Hero aria-labelledby="deals-hero-title">
      <DealBadge endsAt={saleEndsAt} />
      <Headline id="deals-hero-title">
        {title}: up to <Highlight>{bestDiscount}% off</Highlight>
      </Headline>
      <p>
        {deals.length} reduced items across tents, packs, down and footwear. Prices hold until the
        countdown runs out or the stock is gone, whichever comes first.
      </p>
      <p>Members of the Cairnline Club can return sale items for free within 100 days.</p>
    </Hero>
  );
}

const shimmer = keyframes`
  from {
    background-position: 0% 50%;
  }
  to {
    background-position: 200% 50%;
  }
`;

const Hero = styled.section`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.md};
  padding: ${spacing.xl} ${spacing.lg};
  border-radius: ${radius.lg};
  background: ${colors.accentSubtle};
  color: ${colors.text};

  p {
    max-width: 40rem;
    color: ${colors.textMuted};
    line-height: ${lineHeight.normal};
  }

  ${breakpoints.md} {
    gap: ${spacing.lg};
    padding: ${spacing.xxxl};
  }
`;

const Headline = styled.h2`
  font-size: ${fontSize.xxl};
  font-weight: ${fontWeight.bold};
  line-height: ${lineHeight.tight};

  ${breakpoints.md} {
    font-size: ${fontSize.display};
  }
`;

const Highlight = styled.span`
  background: linear-gradient(90deg, ${colors.sale}, ${colors.accent}, ${colors.sale});
  background-size: 200% 100%;
  background-clip: text;
  color: transparent;
  animation: ${shimmer} 4s linear infinite;

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;
