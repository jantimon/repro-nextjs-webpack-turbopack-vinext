import { useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, radius, spacing, visuallyHidden } from "@example/theme";
import { Button, Divider } from "@example/ui";

type ExpressOption = "saved-card" | "wallet";

export function ExpressCheckout() {
  const [pending, setPending] = useState<ExpressOption | null>(null);

  return (
    <Section aria-labelledby="express-title">
      <Title id="express-title">Express checkout</Title>
      <Buttons>
        <Button
          variant="secondary"
          size="lg"
          disabled={pending !== null}
          onClick={() => setPending("saved-card")}
        >
          {pending === "saved-card" ? "Opening…" : "Saved card ending 4417"}
        </Button>
        <Button
          variant="secondary"
          size="lg"
          disabled={pending !== null}
          onClick={() => setPending("wallet")}
        >
          {pending === "wallet" ? "Opening…" : "Pay with your phone wallet"}
        </Button>
      </Buttons>
      <p>Uses the address and delivery you chose. You confirm the amount in the next screen.</p>
      <Divider label="or pay another way" />
    </Section>
  );
}

const Section = styled.section`
  & > p {
    margin: ${spacing.sm} 0 0;
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }
`;

const Title = styled.h2`
  ${visuallyHidden};
`;

const Buttons = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.sm};
  padding: ${spacing.md};
  border-radius: ${radius.md};
  background: ${colors.surfaceRaised};

  ${breakpoints.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;
