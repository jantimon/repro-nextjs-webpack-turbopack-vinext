import { useState } from "react";
import { styled } from "@yak/react";
import { type CategoryId, getCategory, products } from "@example/data";
import { ProductCarousel } from "@example/product";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  lineHeight,
  motion,
  radius,
  resetButton,
  spacing,
} from "@example/theme";
import { CampaignCountdown } from "./CampaignCountdown";

const campaign = {
  title: "Winter layers week",
  text: "Up to 30 % off insulated jackets, sleeping bags and stoves for cold nights out.",
  endsAt: "2027-01-11T23:00:00Z",
  categories: ["clothing", "sleeping", "cooking"] as CategoryId[],
};

const MAX_PRODUCTS = 8;

export function SeasonCampaign() {
  const [activeCategory, setActiveCategory] = useState<CategoryId | "all">("all");

  const campaignProducts = products
    .filter((product) => campaign.categories.includes(product.category))
    .filter((product) => activeCategory === "all" || product.category === activeCategory)
    .sort(
      (first, second) => Number(second.tags.includes("sale")) - Number(first.tags.includes("sale")),
    )
    .slice(0, MAX_PRODUCTS);

  const filters = [
    { id: "all" as const, label: "All" },
    ...campaign.categories.map((id) => ({ id, label: getCategory(id)?.name ?? id })),
  ];

  return (
    <Wrapper aria-labelledby="season-campaign-title">
      <Band>
        <div>
          <small>Season campaign</small>
          <h2 id="season-campaign-title">{campaign.title}</h2>
          <p>{campaign.text}</p>
        </div>
        <CampaignCountdown endsAt={campaign.endsAt} />
      </Band>

      <Filters role="group" aria-label="Filter campaign products">
        {filters.map((filter) => (
          <FilterButton
            key={filter.id}
            type="button"
            aria-pressed={activeCategory === filter.id}
            $active={activeCategory === filter.id}
            onClick={() => setActiveCategory(filter.id)}
          >
            {filter.label}
          </FilterButton>
        ))}
      </Filters>

      {campaignProducts.length > 0 ? (
        <ProductCarousel title={`${campaign.title}: our picks`} products={campaignProducts} />
      ) : (
        <p>No campaign products in this category right now.</p>
      )}
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  margin-block: ${spacing.xl};

  ${breakpoints.md} {
    gap: ${spacing.xl};
    margin-block: ${spacing.xxxl};
  }
`;

const Band = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  padding: ${spacing.xl} ${spacing.lg};
  border-radius: ${radius.lg};
  background: ${colors.primary};
  color: ${colors.textInverse};

  & small {
    display: block;
    margin-bottom: ${spacing.xs};
    color: ${colors.primarySubtle};
    font-size: ${fontSize.xs};
    font-weight: ${fontWeight.bold};
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  & h2 {
    font-size: ${fontSize.xxl};
    font-weight: ${fontWeight.bold};
    line-height: ${lineHeight.tight};
  }

  & p {
    max-width: 560px;
    line-height: ${lineHeight.normal};
  }

  ${breakpoints.md} {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    padding: ${spacing.xxl};

    & h2 {
      font-size: ${fontSize.display};
    }
  }
`;

const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.xs};
`;

const FilterButton = styled.button<{ $active: boolean }>`
  ${resetButton};
  ${focusRing};
  padding: ${spacing.xs} ${spacing.md};
  border: 1px solid ${({ $active }) => ($active ? colors.primary : colors.border)};
  border-radius: ${radius.pill};
  background: ${({ $active }) => ($active ? colors.primary : colors.surface)};
  color: ${({ $active }) => ($active ? colors.textInverse : colors.text)};
  font-size: ${fontSize.sm};
  transition: background-color ${motion.fast};
`;
