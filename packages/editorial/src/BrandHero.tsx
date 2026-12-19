import { styled } from "@yak/react";
import { type Brand, pluralize, products } from "@example/data";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  pagePadding,
  spacing,
} from "@example/theme";
import { BrandLogo } from "@example/product";
import { getBrandContent } from "./editorialContent";

type BrandHeroProps = { brand: Brand };

export function BrandHero({ brand }: BrandHeroProps) {
  const content = getBrandContent(brand.slug);
  const productCount = products.filter((product) => product.brand === brand.name).length;
  const onSale = products.some(
    (product) => product.brand === brand.name && product.tags.includes("sale"),
  );

  return (
    <Hero $highlight={onSale}>
      <BrandLogo brand={brand.name} />
      <Claim>{content?.claim ?? brand.tagline}</Claim>
      <Facts>
        <div>
          <dt>Founded</dt>
          <dd>{brand.founded}</dd>
        </div>
        <div>
          <dt>In our range</dt>
          <dd>{pluralize(productCount, "product", "products")}</dd>
        </div>
        {onSale && (
          <div>
            <dt>Offers</dt>
            <dd>Selected items on sale</dd>
          </div>
        )}
      </Facts>
    </Hero>
  );
}

const Hero = styled.section<{ $highlight: boolean }>`
  ${pagePadding};
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.md};
  padding-block: ${spacing.xl};
  border-bottom: 4px solid ${({ $highlight }) => ($highlight ? colors.sale : colors.primary)};
  background: ${colors.surfaceRaised};

  ${breakpoints.md} {
    padding-block: ${spacing.xxxl};
  }
`;

const Claim = styled.p`
  max-width: 28ch;
  color: ${colors.text};
  font-size: ${fontSize.xl};
  font-weight: ${fontWeight.bold};
  line-height: ${lineHeight.tight};

  ${breakpoints.md} {
    font-size: ${fontSize.xxl};
  }
`;

const Facts = styled.dl`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.lg} ${spacing.xxl};
  margin: 0;

  & dt {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
    text-transform: uppercase;
  }

  & dd {
    margin: 0;
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }
`;
