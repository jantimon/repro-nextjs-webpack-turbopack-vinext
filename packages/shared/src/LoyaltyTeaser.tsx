import { useState } from "react";
import { styled } from "@yak/react";
import { formatPrice, getProduct, useCart } from "@example/data";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Button, LinkButton, ProgressBar } from "@example/ui";
import { LazyLoyaltyInfoDialog } from "./LazyLoyaltyInfoDialog";

const POINTS_PER_EURO = 1;
const VOUCHER_POINTS = 500;
const VOUCHER_VALUE = 1000;

export function LoyaltyTeaser() {
  const { lines } = useCart();
  const [infoOpen, setInfoOpen] = useState(false);
  const cartTotal = lines.reduce(
    (sum, line) => sum + (getProduct(line.productSlug)?.price ?? 0) * line.quantity,
    0,
  );
  const points = Math.floor(cartTotal / 100) * POINTS_PER_EURO;
  const vouchers = Math.floor(points / VOUCHER_POINTS);
  const progress = (points % VOUCHER_POINTS) / VOUCHER_POINTS;

  return (
    <Wrapper aria-labelledby="loyalty-title">
      <div>
        <Title id="loyalty-title">Cairnline Club</Title>
        <p>
          Free to join. Earn a point for every euro, get 100-day returns and early access to sales.
        </p>
      </div>
      <div>
        {points > 0 ? (
          <p>
            Your cart would earn you <strong>{points} points</strong>
            {vouchers > 0 && ` — enough for ${vouchers} × ${formatPrice(VOUCHER_VALUE)} voucher`}.
          </p>
        ) : (
          <p>
            Every {VOUCHER_POINTS} points become a {formatPrice(VOUCHER_VALUE)} voucher.
          </p>
        )}
        <ProgressBar
          value={progress}
          label={`${points % VOUCHER_POINTS} of ${VOUCHER_POINTS} points to your next voucher`}
          tone="success"
        />
      </div>
      <div>
        <LinkButton href="/club" variant="secondary">
          Join the club
        </LinkButton>
        <Button variant="ghost" onClick={() => setInfoOpen(true)}>
          How it works
        </Button>
      </div>
      {infoOpen && <LazyLoyaltyInfoDialog onClose={() => setInfoOpen(false)} />}
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: grid;
  gap: ${spacing.lg};
  padding: ${spacing.xl} ${spacing.lg};
  border-radius: ${radius.lg};
  background: ${colors.surfaceRaised};
  border: 1px solid ${colors.border};

  ${breakpoints.lg} {
    grid-template-columns: 2fr 2fr auto;
    align-items: center;
    padding: ${spacing.xl} ${spacing.xxl};
  }
`;

const Title = styled.h2`
  margin-bottom: ${spacing.xs};
  color: ${colors.primary};
  font-size: ${fontSize.xl};
  font-weight: ${fontWeight.bold};
`;
