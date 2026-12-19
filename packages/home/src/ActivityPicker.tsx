import { useState } from "react";
import { styled } from "@yak/react";
import { getProduct, type Product } from "@example/data";
import {
  breakpoints,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  resetButton,
  spacing,
} from "@example/theme";
import { ActivityCard } from "./ActivityCard";
import { type Activity, activities } from "./homeContent";

function productsFor(activity: Activity): Product[] {
  return activity.productSlugs.flatMap((slug) => {
    const product = getProduct(slug);
    return product ? [product] : [];
  });
}

export function ActivityPicker() {
  const [activeId, setActiveId] = useState<Activity["id"]>(activities[0].id);
  const activity = activities.find((item) => item.id === activeId) ?? activities[0];

  return (
    <section aria-labelledby="activity-picker-title">
      <h2 id="activity-picker-title">What are you heading out for?</h2>
      <Chips role="group" aria-label="Activities">
        {activities.map((item) => (
          <li key={item.id}>
            <ChipButton
              type="button"
              aria-pressed={item.id === activeId}
              onClick={() => setActiveId(item.id)}
            >
              {item.label}
            </ChipButton>
          </li>
        ))}
      </Chips>
      <ActivityCard activity={activity} products={productsFor(activity)} />
    </section>
  );
}

const Chips = styled.ul`
  display: flex;
  gap: ${spacing.sm};
  margin-block: ${spacing.md} ${spacing.lg};
  overflow-x: auto;
  scrollbar-width: none;

  ${breakpoints.md} {
    flex-wrap: wrap;
    overflow: visible;
  }
`;

const ChipButton = styled.button`
  ${resetButton};
  ${focusRing};
  padding: ${spacing.xs} ${spacing.lg};
  border: 1px solid currentColor;
  border-radius: ${radius.pill};
  font-size: ${fontSize.sm};
  white-space: nowrap;
  opacity: 0.7;

  &[aria-pressed="true"] {
    font-weight: ${fontWeight.bold};
    opacity: 1;
    box-shadow: inset 0 0 0 1px currentColor;
  }
`;
