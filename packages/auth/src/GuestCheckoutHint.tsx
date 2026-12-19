import { styled } from "@yak/react";
import { colors, fontSize, spacing, surface } from "@example/theme";
import { LinkButton } from "@example/ui";

export function GuestCheckoutHint() {
  return (
    <Box>
      <h2>New here or in a hurry?</h2>
      <p>
        You can order without an account. We only ask for your address and send the order
        confirmation by email.
      </p>
      <LinkButton href="/checkout" variant="secondary">
        Order as a guest
      </LinkButton>
    </Box>
  );
}

const Box = styled.section`
  ${surface};
  display: grid;
  justify-items: start;
  gap: ${spacing.sm};
  margin-top: ${spacing.xl};
  padding: ${spacing.lg};

  h2 {
    font-size: ${fontSize.md};
  }

  p {
    margin: 0;
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }
`;
