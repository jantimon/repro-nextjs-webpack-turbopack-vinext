import { styled } from "@yak/react";
import { brands } from "@example/data";
import { breakpoints, spacing } from "@example/theme";
import { BrandWallItem } from "./BrandWallItem";

export function BrandWall() {
  const sorted = [...brands].sort((first, second) => first.name.localeCompare(second.name));

  return (
    <section aria-labelledby="brand-wall-title">
      <h2 id="brand-wall-title">Brands we stock</h2>
      <Grid>
        {sorted.map((brand) => (
          <li key={brand.slug}>
            <BrandWallItem brand={brand} />
          </li>
        ))}
      </Grid>
    </section>
  );
}

const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${spacing.sm};
  margin-top: ${spacing.md};

  ${breakpoints.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${spacing.md};
  }

  ${breakpoints.lg} {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
`;
