import Link from "next/link";
import { styled } from "@yak/react";
import { OpeningHours } from "@example/shared";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { checkoutHotline, checkoutHours } from "./checkoutData";

export function CheckoutHelp() {
  return (
    <Box aria-labelledby="checkout-help-title">
      <div>
        <h2 id="checkout-help-title">Questions about your order?</h2>
        <Contacts>
          <li>
            Call us: <a href={checkoutHotline.href}>{checkoutHotline.display}</a>, free from
            landlines and mobiles
          </li>
          <li>
            Or <Link href="/help">chat with our advisers</Link>. Most answers take under two
            minutes.
          </li>
        </Contacts>
      </div>
      <OpeningHours hours={checkoutHours} />
    </Box>
  );
}

const Box = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};
  padding: ${spacing.lg};
  border-radius: ${radius.md};
  background: ${colors.surfaceRaised};
  font-size: ${fontSize.sm};

  & h2 {
    margin: 0 0 ${spacing.xs};
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
    gap: ${spacing.xl};
  }
`;

const Contacts = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  color: ${colors.textMuted};

  & a {
    color: ${colors.primary};
    font-weight: ${fontWeight.medium};
  }
`;
