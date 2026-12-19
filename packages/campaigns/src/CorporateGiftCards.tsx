import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, radius, spacing } from "@example/theme";
import { LinkButton } from "@example/ui";

const benefits = [
  "From 10 cards, with your logo on the card face",
  "Up to 8% off the value for orders over €2,500",
  "Pay by invoice, cards sent to one address or to each employee",
];

export function CorporateGiftCards() {
  return (
    <Box aria-labelledby="corporate-gift-cards-title">
      <div>
        <h2 id="corporate-gift-cards-title">Gift cards for your team</h2>
        <List>
          {benefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </List>
      </div>
      <LinkButton href="/help" variant="secondary">
        Request a quote
      </LinkButton>
    </Box>
  );
}

const Box = styled.section`
  display: grid;
  gap: ${spacing.lg};
  padding: ${spacing.xl} ${spacing.lg};
  border: 1px solid ${colors.border};
  border-radius: ${radius.lg};

  h2 {
    font-size: ${fontSize.lg};
  }

  ${breakpoints.md} {
    grid-template-columns: 1fr auto;
    align-items: center;
    padding: ${spacing.xl};
  }
`;

const List = styled.ul`
  display: grid;
  gap: ${spacing.xs};
  margin-top: ${spacing.sm};
  padding-left: ${spacing.lg};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;
