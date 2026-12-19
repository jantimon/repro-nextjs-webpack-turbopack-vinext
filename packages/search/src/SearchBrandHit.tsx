import Link from "next/link";
import { css, styled } from "@yak/react";
import { brands, pluralize } from "@example/data";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  spacing,
} from "@example/theme";
import { Badge, Icon } from "@example/ui";

type SearchBrandHitProps = { brand: string; productCount: number };

const CURRENT_YEAR = 2026;

export function SearchBrandHit({ brand, productCount }: SearchBrandHitProps) {
  const details = brands.find((item) => item.name === brand);
  if (!details) {
    return null;
  }
  const isYoungBrand = CURRENT_YEAR - details.founded < 12;

  return (
    <Wrapper href={`/brand/${details.slug}`} $highlight={productCount > 4}>
      <Monogram aria-hidden>{details.name.charAt(0)}</Monogram>
      <div>
        <strong>{details.name}</strong>
        {isYoungBrand && <Badge tone="accent">New brand</Badge>}
        <p>{details.tagline}</p>
        <p>
          Since {details.founded} · {pluralize(productCount, "product", "products")} in our range
        </p>
      </div>
      <Icon name="chevronRight" />
    </Wrapper>
  );
}

const Wrapper = styled(Link)<{ $highlight: boolean }>`
  ${focusRing};
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: ${spacing.md};
  padding: ${spacing.md};
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};
  color: ${colors.text};

  & strong {
    margin-right: ${spacing.sm};
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }

  & p {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  ${({ $highlight }) =>
    $highlight &&
    css`
      border-color: ${colors.primary};
      background: ${colors.primarySubtle};
    `}

  ${breakpoints.md} {
    gap: ${spacing.lg};
    padding: ${spacing.lg};
  }
`;

const Monogram = styled.span`
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: ${radius.pill};
  background: ${colors.surfaceRaised};
  color: ${colors.primary};
  font-size: ${fontSize.xl};
  font-weight: ${fontWeight.bold};

  ${breakpoints.md} {
    width: 64px;
    height: 64px;
  }
`;
