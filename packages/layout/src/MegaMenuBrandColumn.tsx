import Link from "next/link";
import { styled } from "@yak/react";
import { BrandLogo } from "@example/product";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  spacing,
} from "@example/theme";

export function MegaMenuBrandColumn({ brands }: { brands: string[] }) {
  if (brands.length === 0) {
    return null;
  }

  return (
    <div>
      <Title>Brands</Title>
      <Logos>
        {brands.map((brand) => (
          <li key={brand}>
            <Link
              href={`/search?q=${encodeURIComponent(brand)}`}
              aria-label={`All ${brand} products`}
            >
              <BrandLogo brand={brand} size="sm" />
            </Link>
          </li>
        ))}
      </Logos>
    </div>
  );
}

const Title = styled.h3`
  margin-bottom: ${spacing.sm};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
  letter-spacing: 0.04em;
  text-transform: uppercase;
`;

const Logos = styled.ul`
  display: grid;
  gap: ${spacing.sm};

  a {
    ${focusRing};
    display: block;
    padding: ${spacing.xs};
    border: 1px solid ${colors.border};
    border-radius: ${radius.sm};
  }

  ${breakpoints.xl} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;
