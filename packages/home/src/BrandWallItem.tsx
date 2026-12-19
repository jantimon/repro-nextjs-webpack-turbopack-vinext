import Link from "next/link";
import { styled } from "@yak/react";
import type { Brand } from "@example/data";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  motion,
  shadow,
  spacing,
  surface,
} from "@example/theme";

export function BrandWallItem({ brand }: { brand: Brand }) {
  return (
    <Tile href={`/brand/${brand.slug}`} title={brand.tagline}>
      <strong>{brand.name}</strong>
      <small>Since {brand.founded}</small>
    </Tile>
  );
}

const Tile = styled(Link)`
  ${surface};
  ${focusRing};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${spacing.xxs};
  padding: ${spacing.lg} ${spacing.md};
  color: ${colors.text};
  transition:
    transform ${motion.normal},
    box-shadow ${motion.normal};

  strong {
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
    letter-spacing: -0.01em;
  }

  small {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }

  ${breakpoints.hover} {
    &:hover {
      transform: translateY(-3px);
      box-shadow: ${shadow.md};
    }
  }

  ${breakpoints.reducedMotion} {
    transition: none;
  }
`;
