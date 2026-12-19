import Link from "next/link";
import { styled } from "@yak/react";
import { brands, products } from "@example/data";
import { BrandLogo } from "@example/product";
import { breakpoints, focusRing, fontSize, spacing, surface } from "@example/theme";
import { ScrollArea } from "@example/ui";

export function BrandNewsStrip() {
  const items = brands.map((brand) => {
    const latest = products.find(
      (product) => product.brand === brand.name && product.tags.includes("new"),
    );
    return { brand, headline: latest ? `New: ${latest.name}` : brand.tagline };
  });

  return (
    <ScrollArea label="New from our brands">
      <Strip>
        {items.map(({ brand, headline }) => (
          <li key={brand.slug}>
            <Item href={`/brand/${brand.slug}`}>
              <BrandLogo brand={brand.name} size="sm" />
              <span>{headline}</span>
            </Item>
          </li>
        ))}
      </Strip>
    </ScrollArea>
  );
}

const Strip = styled.ul`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 220px;
  gap: ${spacing.md};
  padding-block: ${spacing.sm};
  list-style: none;

  ${breakpoints.lg} {
    grid-auto-flow: row;
    grid-template-columns: repeat(5, 1fr);
  }
`;

const Item = styled(Link)`
  ${surface};
  ${focusRing};
  display: grid;
  gap: ${spacing.sm};
  height: 100%;
  padding: ${spacing.md};
  color: inherit;
  font-size: ${fontSize.sm};
  text-decoration: none;
`;
