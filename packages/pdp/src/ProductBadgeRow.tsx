import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { breakpoints, colors, fontSize, spacing, truncate } from "@example/theme";
import { Badge } from "@example/ui";
import { getProductExtras } from "./productExtras";

const MAX_AWARDS = 2;

export function ProductBadgeRow({ product }: { product: Product }) {
  const { awards } = getProductExtras(product);
  if (awards.length === 0) {
    return null;
  }
  const shown = [...awards].sort((first, second) => second.year - first.year).slice(0, MAX_AWARDS);
  const hidden = awards.length - shown.length;

  return (
    <Row aria-label="Awards">
      {shown.map((award) => (
        <li key={award.title}>
          <Badge tone="accent">{award.year}</Badge>
          <Title>{award.title}</Title>
        </li>
      ))}
      {hidden > 0 && <li>+{hidden} more</li>}
    </Row>
  );
}

const Row = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};

  & > li {
    display: flex;
    align-items: center;
    gap: ${spacing.xs};
    min-width: 0;
  }

  ${breakpoints.md} {
    flex-direction: row;
    flex-wrap: wrap;
    gap: ${spacing.md};
  }
`;

const Title = styled.span`
  ${truncate};
  color: ${colors.text};
`;
