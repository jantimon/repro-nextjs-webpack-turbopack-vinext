import { styled } from "@yak/react";
import { brands, products } from "@example/data";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
  spacing,
} from "@example/theme";
import { Chip } from "@example/ui";

type NewArrivalsHeroProps = { season?: string };

export function NewArrivalsHero({ season = "Winter 2026" }: NewArrivalsHeroProps) {
  const newProducts = products.filter((product) => product.tags.includes("new"));
  const brandCounts = brands
    .map((brand) => ({
      brand,
      count: newProducts.filter((product) => product.brand === brand.name).length,
    }))
    .filter((entry) => entry.count > 0)
    .sort((first, second) => second.count - first.count);

  return (
    <Hero aria-labelledby="new-arrivals-title">
      <p>{season}</p>
      <h2 id="new-arrivals-title">New this season</h2>
      <p>
        {newProducts.length} new products, from a lighter family tent to a water filter that screws
        onto any bottle. Everything here arrived in the last three weeks.
      </p>
      <Brands aria-label="New by brand">
        {brandCounts.map(({ brand, count }) => (
          <li key={brand.slug}>
            <Chip href={`/brand/${brand.slug}`}>
              {brand.name} · {count} new
            </Chip>
          </li>
        ))}
      </Brands>
    </Hero>
  );
}

const Hero = styled.section`
  display: grid;
  gap: ${spacing.md};
  padding: ${spacing.xl} ${spacing.lg};
  border-radius: ${radius.lg};
  background: ${colors.primarySubtle};

  & > p:first-child {
    color: ${colors.primary};
    font-size: ${fontSize.xs};
    font-weight: ${fontWeight.bold};
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h2 {
    font-size: ${fontSize.xxl};
    line-height: ${lineHeight.tight};
  }

  & > p:nth-of-type(2) {
    max-width: 38rem;
    color: ${colors.textMuted};
    line-height: ${lineHeight.normal};
  }

  ${breakpoints.md} {
    gap: ${spacing.lg};
    padding: ${spacing.xxxl};

    h2 {
      font-size: ${fontSize.display};
    }
  }
`;

const Brands = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
  margin-top: ${spacing.sm};
  list-style: none;
`;
