import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { keyframes, styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { breakpoints, colors, fontSize, fontWeight, shadow, spacing, zIndex } from "@example/theme";
import { Button, Spinner } from "@example/ui";
import { useCheckoutTotals } from "./useCheckoutTotals";

const PLACE_ORDER_DELAY_MS = 1200;

export function PlaceOrderBar() {
  const router = useRouter();
  const { items, total } = useCheckoutTotals();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!pending) {
      return;
    }
    const timer = window.setTimeout(() => {
      void router.push("/checkout/confirmation");
    }, PLACE_ORDER_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [pending, router]);

  const placeOrder = () => {
    if (window.localStorage.getItem("checkout-terms") !== "true") {
      setError("Please accept the terms and conditions first.");
      document.getElementById("terms")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setError(null);
    setPending(true);
  };

  return (
    <Bar aria-label="Place your order">
      <Total>
        <span>Total incl. VAT</span>
        <strong>{formatPrice(total)}</strong>
        {error && <em role="alert">{error}</em>}
      </Total>
      <Button
        size="lg"
        disabled={pending || items.length === 0}
        icon={pending ? <Spinner size={18} label="Placing your order" /> : undefined}
        onClick={placeOrder}
      >
        {pending ? "Placing order…" : "Place order"}
      </Button>
    </Bar>
  );
}

const slideUp = keyframes`
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
`;

const Bar = styled.section`
  position: sticky;
  bottom: 0;
  z-index: ${zIndex.sticky};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.md};
  margin-inline: -${spacing.lg};
  padding: ${spacing.md} ${spacing.lg};
  border-top: 1px solid ${colors.border};
  background: ${colors.surface};
  box-shadow: ${shadow.lg};
  animation: ${slideUp} 240ms ease-out;

  ${breakpoints.reducedMotion} {
    animation: none;
  }

  ${breakpoints.md} {
    position: static;
    margin-inline: 0;
    padding-inline: 0;
    border-top: 0;
    background: none;
    box-shadow: none;
    animation: none;
  }
`;

const Total = styled.p`
  display: flex;
  flex-direction: column;
  margin: 0;
  font-size: ${fontSize.sm};

  & > strong {
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
    font-variant-numeric: tabular-nums;
  }

  & > em {
    color: ${colors.danger};
    font-style: normal;
  }
`;
