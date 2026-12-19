import { useState } from "react";
import { styled } from "@yak/react";
import { type CategoryId, getProduct, type Product } from "@example/data";
import { ProductGrid } from "@example/product";
import { breakpoints, fontSize, radius, spacing } from "@example/theme";
import { arrivalWeeks } from "./campaignContent";
import { WeekDivider } from "./WeekDivider";

type NewArrivalsGridProps = { category?: CategoryId };

const VISIBLE_WEEKS = 2;

export function NewArrivalsGrid({ category }: NewArrivalsGridProps) {
  const [showAll, setShowAll] = useState(false);

  const weeks = arrivalWeeks
    .map((week) => ({
      ...week,
      products: week.productSlugs
        .map((slug) => getProduct(slug))
        .filter((product): product is Product => product !== undefined)
        .filter((product) => !category || product.category === category),
    }))
    .filter((week) => week.products.length > 0);

  const visibleWeeks = showAll ? weeks : weeks.slice(0, VISIBLE_WEEKS);
  const hiddenCount = weeks.length - visibleWeeks.length;

  if (weeks.length === 0) {
    return <p>No new arrivals in this category yet. Check back next week.</p>;
  }

  return (
    <Section aria-label="New arrivals by week">
      {visibleWeeks.map((week, index) => (
        <div key={week.id}>
          <WeekDivider label={week.label} count={week.products.length} isCurrent={index === 0} />
          <ProductGrid products={week.products} />
        </div>
      ))}
      {hiddenCount > 0 && (
        <More type="button" onClick={() => setShowAll(true)}>
          Show {hiddenCount} earlier {hiddenCount === 1 ? "week" : "weeks"}
        </More>
      )}
    </Section>
  );
}

const Section = styled.section`
  display: grid;
  gap: ${spacing.lg};

  ${breakpoints.md} {
    gap: ${spacing.xl};
  }
`;

const More = styled.button`
  justify-self: center;
  padding: ${spacing.sm} ${spacing.xl};
  border: 1px solid currentColor;
  border-radius: ${radius.pill};
  background: none;
  font: inherit;
  font-size: ${fontSize.sm};
  cursor: pointer;

  ${breakpoints.md} {
    font-size: ${fontSize.md};
  }
`;
