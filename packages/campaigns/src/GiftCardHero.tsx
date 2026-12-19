import { useState } from "react";
import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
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
import { Carousel } from "@example/ui";
import { giftCardAmounts, giftCardDesigns, giftCardMinAmount } from "./campaignContent";
import { GiftCardDesign } from "./GiftCardDesign";

export function GiftCardHero() {
  const [activeId, setActiveId] = useState(giftCardDesigns[0].id);
  const active = giftCardDesigns.find((design) => design.id === activeId) ?? giftCardDesigns[0];
  const popularAmount = giftCardAmounts[2];

  return (
    <Hero aria-labelledby="gift-card-hero-title">
      <Intro>
        <h2 id="gift-card-hero-title">Give a day outside</h2>
        <p>
          Gift cards from {formatPrice(giftCardMinAmount)}, by email within minutes or in the post
          on recycled card. Valid for three years in every store and online.
        </p>
        <Selected aria-live="polite">
          {active.name} · {active.occasion}
        </Selected>
      </Intro>
      <Carousel label="Gift card designs" itemWidth="260px">
        {giftCardDesigns.map((design) => (
          <Pick
            key={design.id}
            type="button"
            aria-pressed={design.id === activeId}
            $active={design.id === activeId}
            onClick={() => setActiveId(design.id)}
          >
            <GiftCardDesign
              design={design}
              amount={design.id === activeId ? popularAmount : undefined}
            />
            <span>{design.name}</span>
          </Pick>
        ))}
      </Carousel>
    </Hero>
  );
}

const Hero = styled.section`
  display: grid;
  gap: ${spacing.xl};
  padding: ${spacing.xl} ${spacing.lg};
  border-radius: ${radius.lg};
  background: ${colors.surfaceRaised};

  & > * {
    min-width: 0;
  }

  ${breakpoints.lg} {
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    align-items: center;
    padding: ${spacing.xxxl};
  }
`;

const Intro = styled.div`
  display: grid;
  gap: ${spacing.md};

  h2 {
    font-size: ${fontSize.xxl};
    line-height: ${lineHeight.tight};
  }

  p {
    color: ${colors.textMuted};
    line-height: ${lineHeight.normal};
  }

  ${breakpoints.md} {
    h2 {
      font-size: ${fontSize.display};
    }
  }
`;

const Selected = styled.p`
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};
`;

const Pick = styled.button<{ $active: boolean }>`
  ${resetButton};
  ${focusRing};
  display: grid;
  gap: ${spacing.sm};
  width: 100%;
  padding: ${spacing.xs};
  border: 2px solid ${({ $active }) => ($active ? colors.primary : "transparent")};
  border-radius: ${radius.lg};
  font-size: ${fontSize.sm};
  text-align: center;
  transition: border-color ${motion.fast};
`;
