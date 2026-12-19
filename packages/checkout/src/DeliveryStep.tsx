import Link from "next/link";
import { useState } from "react";
import { css, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  spacing,
} from "@example/theme";
import { deliveryMethods, deliveryPrice, pickupStores } from "./checkoutData";
import { DeliveryMethodCard } from "./DeliveryMethodCard";
import { type DeliverySlot, DeliverySlotPicker } from "./DeliverySlotPicker";
import { LazyPickupStoreDialog } from "./LazyPickupStoreDialog";
import { useCheckoutTotals } from "./useCheckoutTotals";

export function DeliveryStep() {
  const { subtotal, method: chosen, setMethodId } = useCheckoutTotals();
  const methodId = chosen.id;
  const [slot, setSlot] = useState<DeliverySlot | null>(null);
  const [storeId, setStoreId] = useState<string | null>(null);
  const [storeDialogOpen, setStoreDialogOpen] = useState(false);
  const store = pickupStores.find((stock) => stock.store.id === storeId)?.store;
  const missing =
    methodId === "evening" && !slot
      ? "Choose an evening slot to continue."
      : methodId === "pickup" && !store
        ? "Choose a store to continue."
        : null;

  return (
    <Section aria-labelledby="delivery-methods">
      <h2 id="delivery-methods">How would you like to receive your order?</h2>
      <Methods>
        {deliveryMethods.map((method) => (
          <li key={method.id}>
            <DeliveryMethodCard
              method={method}
              price={deliveryPrice(method, subtotal)}
              selected={method.id === methodId}
              onSelect={() => setMethodId(method.id)}
            />
            {method.id === methodId && method.id === "evening" && (
              <Details>
                <DeliverySlotPicker value={slot} onChange={setSlot} />
              </Details>
            )}
            {method.id === methodId && method.id === "pickup" && (
              <Details>
                {store ? (
                  <p>
                    <strong>{store.name}</strong>, {store.address}
                    <br />
                    {store.hours} · ready from {store.pickupFrom}
                  </p>
                ) : (
                  <p>No store chosen yet.</p>
                )}
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setStoreDialogOpen(true)}
                >
                  {store ? "Choose another store" : "Choose a store"}
                </button>
              </Details>
            )}
          </li>
        ))}
      </Methods>
      <Footer $blocked={missing !== null}>
        {missing && <span role="status">{missing}</span>}
        <Link
          href={missing ? "/checkout/delivery" : "/checkout/payment"}
          aria-disabled={missing !== null}
          onClick={(event) => {
            if (missing) {
              event.preventDefault();
            }
          }}
        >
          Continue to payment
        </Link>
      </Footer>
      {storeDialogOpen && (
        <LazyPickupStoreDialog
          selectedId={storeId ?? undefined}
          onSelect={setStoreId}
          onClose={() => setStoreDialogOpen(false)}
        />
      )}
    </Section>
  );
}

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};

  & > h2 {
    margin: 0;
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }
`;

const Methods = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Details = styled.div`
  margin: ${spacing.sm} 0 0 ${spacing.xl};
  font-size: ${fontSize.sm};

  & > p {
    margin: 0 0 ${spacing.sm};
  }

  & > button {
    padding: ${spacing.xs} ${spacing.md};
    border: 1px solid ${colors.borderStrong};
    border-radius: ${radius.sm};
    background: ${colors.surface};
    font: inherit;
    cursor: pointer;
  }

  ${breakpoints.md} {
    margin-left: 56px;
  }
`;

const Footer = styled.div<{ $blocked: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  align-items: stretch;

  & > span {
    color: ${colors.warning};
    font-size: ${fontSize.sm};
  }

  & > a {
    ${focusRing};
    padding: ${spacing.md} ${spacing.xl};
    border-radius: ${radius.md};
    background: ${colors.primary};
    color: ${colors.textInverse};
    font-weight: ${fontWeight.bold};
    text-align: center;
    text-decoration: none;
  }

  ${({ $blocked }) =>
    $blocked &&
    css`
      & > a {
        background: ${colors.border};
        color: ${colors.textMuted};
        cursor: not-allowed;
      }
    `}

  ${breakpoints.md} {
    flex-direction: row;
    align-items: center;
    justify-content: flex-end;
  }
`;
