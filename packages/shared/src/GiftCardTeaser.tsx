import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  radius,
  spacing,
  surface,
} from "@example/theme";
import { Chip, LinkButton } from "@example/ui";

const amounts = [2500, 5000, 10000, 15000];

export function GiftCardTeaser() {
  return (
    <Wrapper aria-labelledby="gift-card-title">
      <div>
        <h2 id="gift-card-title">Not sure what they need?</h2>
        <p>
          Gift cards from {formatPrice(amounts[0] ?? 0)}, valid for three years online and in store.
        </p>
      </div>
      <Amounts aria-label="Gift card amounts">
        {amounts.map((amount) => (
          <li key={amount}>
            <Chip href={`/gift-cards?amount=${amount / 100}`}>{formatPrice(amount)}</Chip>
          </li>
        ))}
      </Amounts>
      <LinkButton href="/gift-cards">Choose a gift card</LinkButton>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  ${surface};
  display: grid;
  gap: ${spacing.lg};
  margin-block: ${spacing.xl};
  padding: ${spacing.xl} ${spacing.lg};
  border-radius: ${radius.lg};
  border-left: 4px solid ${colors.accent};

  & h2 {
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }

  & p {
    color: ${colors.textMuted};
  }

  ${breakpoints.lg} {
    grid-template-columns: minmax(0, 2fr) auto auto;
    align-items: center;
  }
`;

const Amounts = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.xs};
  margin: 0;
  padding: 0;
  list-style: none;
`;
