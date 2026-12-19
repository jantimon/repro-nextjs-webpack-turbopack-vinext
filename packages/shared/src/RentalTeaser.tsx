import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
  spacing,
  surface,
} from "@example/theme";
import { Badge, LinkButton } from "@example/ui";
import { rentalItems } from "./sectionContent";

export function RentalTeaser() {
  const cheapest = Math.min(...rentalItems.map((item) => item.pricePerWeekend));

  return (
    <Wrapper aria-labelledby="rental-teaser-title">
      <div>
        <Badge tone="accent">Rent before you buy</Badge>
        <h2 id="rental-teaser-title">Try it on a real trip first</h2>
        <p>
          Rent from {formatPrice(cheapest)} a weekend. If you buy the same model within 30 days, we
          take the rental fee off the price.
        </p>
        <LinkButton href="/stores" variant="secondary">
          Find a rental store
        </LinkButton>
      </div>
      <Items>
        {rentalItems.map((item) => (
          <li key={item.name}>
            <strong>{item.name}</strong>
            <span>{item.note}</span>
            <span>from {formatPrice(item.pricePerWeekend)} / weekend</span>
          </li>
        ))}
      </Items>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: grid;
  gap: ${spacing.xl};
  margin-block: ${spacing.xl};
  padding: ${spacing.xl} ${spacing.lg};
  border-radius: ${radius.lg};
  background: ${colors.accentSubtle};

  & > div {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: ${spacing.sm};
  }

  & h2 {
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }

  & p {
    color: ${colors.textMuted};
    line-height: ${lineHeight.normal};
  }

  ${breakpoints.lg} {
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    align-items: center;
    padding: ${spacing.xxl};
  }
`;

const Items = styled.ul`
  display: grid;
  gap: ${spacing.sm};
  margin: 0;
  padding: 0;
  list-style: none;

  & > li {
    ${surface};
    display: flex;
    flex-direction: column;
    gap: ${spacing.xxs};
    padding: ${spacing.md};
    font-size: ${fontSize.sm};
  }

  & > li > span:last-child {
    color: ${colors.accent};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;
