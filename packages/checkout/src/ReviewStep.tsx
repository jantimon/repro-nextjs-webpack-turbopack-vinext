import { styled } from "@yak/react";
import { useLocalStorage } from "@example/data";
import { breakpoints, colors, fontSize, spacing } from "@example/theme";
import { Button } from "@example/ui";
import {
  formatAddress,
  type PaymentMethodId,
  paymentMethods,
  savedAddresses,
} from "./checkoutData";
import { ReviewBlock } from "./ReviewBlock";
import { TermsCheckbox } from "./TermsCheckbox";
import { useCheckoutTotals } from "./useCheckoutTotals";

export function ReviewStep() {
  const [accepted, setAccepted] = useLocalStorage("checkout-terms", false);
  const address = savedAddresses[0];
  const { method: delivery } = useCheckoutTotals();
  const [paymentId] = useLocalStorage<PaymentMethodId>("checkout-payment", "card");
  const payment = paymentMethods.find((option) => option.id === paymentId);

  return (
    <Section aria-labelledby="review-title">
      <h2 id="review-title">Please check your details</h2>
      <Blocks>
        {address && (
          <ReviewBlock title="Delivery address" changeHref="/checkout">
            <p>{address.name}</p>
            <p>
              {formatAddress(address)}, {address.country}
            </p>
            <p>Billing address is the same.</p>
          </ReviewBlock>
        )}
        {delivery && (
          <ReviewBlock title="Delivery" changeHref="/checkout/delivery">
            <p>{delivery.name}</p>
            <p>{delivery.description}</p>
          </ReviewBlock>
        )}
        {payment && (
          <ReviewBlock title="Payment" changeHref="/checkout/payment">
            <p>{payment.name}</p>
            <p>Charged when we ship your order.</p>
          </ReviewBlock>
        )}
      </Blocks>
      <Confirm id="terms">
        <TermsCheckbox checked={accepted} onChange={setAccepted} />
        <Button variant="ghost" onClick={() => window.print()}>
          Print summary
        </Button>
      </Confirm>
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
  }
`;

const Blocks = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};

  ${breakpoints.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const Confirm = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.md};
  padding-top: ${spacing.lg};
  border-top: 1px solid ${colors.border};

  ${breakpoints.md} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;
