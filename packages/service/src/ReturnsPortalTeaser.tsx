import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, spacing, surface } from "@example/theme";
import { LinkButton } from "@example/ui";

export function ReturnsPortalTeaser() {
  return (
    <Panel aria-labelledby="returns-portal-title">
      <div>
        <h2 id="returns-portal-title">Return without an account</h2>
        <Text>
          All you need is your order number and the email address you ordered with. Print the label
          or show the QR code at a drop-off point.
        </Text>
      </div>
      <LinkButton href="/help/returns">Start a return</LinkButton>
    </Panel>
  );
}

const Panel = styled.section`
  ${surface};
  display: grid;
  gap: ${spacing.md};
  justify-items: start;
  margin-block: ${spacing.xl};
  padding: ${spacing.lg};
  border-left: 4px solid ${colors.accent};

  h2 {
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    grid-template-columns: 1fr auto;
    align-items: center;
    padding: ${spacing.xl};
  }
`;

const Text = styled.p`
  margin-top: ${spacing.xs};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;
