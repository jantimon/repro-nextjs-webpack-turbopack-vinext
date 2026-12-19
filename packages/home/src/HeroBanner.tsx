import { useEffect, useState } from "react";
import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  motion,
  radius,
  spacing,
} from "@example/theme";
import { HeroCta } from "./HeroCta";
import { type HeroSlide, heroSlides } from "./homeContent";

const ROTATE_EVERY = 8000;

type Tone = HeroSlide["tone"];

const toneColors: Record<Tone, { background: string; text: string; ridge: string }> = {
  dusk: { background: colors.primary, text: colors.textInverse, ridge: colors.primaryHover },
  forest: { background: colors.primaryHover, text: colors.textInverse, ridge: colors.primary },
  snow: { background: colors.primarySubtle, text: colors.text, ridge: colors.surface },
};

export function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = heroSlides[activeIndex];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || prefersReducedMotion) {
      return;
    }
    const timer = window.setTimeout(
      () => setActiveIndex((index) => (index + 1) % heroSlides.length),
      ROTATE_EVERY,
    );
    return () => window.clearTimeout(timer);
  }, [activeIndex, paused]);

  return (
    <Banner
      aria-roledescription="carousel"
      aria-label="Highlights"
      $tone={slide.tone}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <svg viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden>
        <path d="M0 120 70 50l40 30 70-70 60 55 40-25 120 80Z" />
      </svg>
      <Copy
        key={slide.id}
        aria-roledescription="slide"
        aria-label={`${activeIndex + 1} of ${heroSlides.length}`}
      >
        <p>{slide.eyebrow}</p>
        <h2>{slide.headline}</h2>
        <p>{slide.text}</p>
        <HeroCta primary={slide.primary} secondary={slide.secondary} />
      </Copy>
      <Dots>
        {heroSlides.map((item, index) => (
          <li key={item.id}>
            <Dot
              type="button"
              aria-label={`Show slide ${index + 1}: ${item.headline}`}
              aria-current={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              $active={index === activeIndex}
            />
          </li>
        ))}
      </Dots>
    </Banner>
  );
}

const Banner = styled.section<{ $tone: Tone }>`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: 360px;
  overflow: hidden;
  padding: ${spacing.xl} ${spacing.lg};
  border-radius: ${radius.lg};
  background: ${({ $tone }) => toneColors[$tone].background};
  color: ${({ $tone }) => toneColors[$tone].text};
  transition: background-color ${motion.slow};

  & > svg {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 100%;
    height: 45%;
    fill: ${({ $tone }) => toneColors[$tone].ridge};
  }

  ${breakpoints.md} {
    min-height: 420px;
    padding: ${spacing.xxl};
  }

  ${breakpoints.lg} {
    justify-content: center;
    min-height: 480px;

    & > svg {
      width: 60%;
      height: 80%;
    }
  }
`;

const Copy = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  max-width: 34rem;

  p:first-child {
    font-size: ${fontSize.xs};
    font-weight: ${fontWeight.bold};
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h2 {
    font-size: ${fontSize.xxl};
    line-height: ${lineHeight.tight};
  }

  ${breakpoints.md} {
    gap: ${spacing.md};

    h2 {
      font-size: ${fontSize.display};
    }
  }
`;

const Dots = styled.ul`
  position: absolute;
  right: ${spacing.lg};
  bottom: ${spacing.lg};
  display: flex;
  gap: ${spacing.xs};
`;

const Dot = styled.button<{ $active: boolean }>`
  width: ${({ $active }) => ($active ? "24px" : "8px")};
  height: 8px;
  padding: 0;
  border: 0;
  border-radius: ${radius.pill};
  background: currentColor;
  cursor: pointer;
  opacity: ${({ $active }) => ($active ? 1 : 0.4)};
  transition: width ${motion.normal};
`;
