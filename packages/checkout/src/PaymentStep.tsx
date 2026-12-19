import Link from "next/link";
import { useState } from "react";
import { css, styled } from "@yak/react";
import { Instalments } from "@example/cart";
import { useLocalStorage } from "@example/data";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  resetButton,
  spacing,
} from "@example/theme";
import { RadioGroup } from "@example/ui";
import { CardForm } from "./CardForm";
import { type PaymentMethodId, paymentMethods } from "./checkoutData";
import { InvoiceNote } from "./InvoiceNote";
import { LazyPaymentInfoDialog } from "./LazyPaymentInfoDialog";
import { PaymentMethodLogo } from "./PaymentMethodLogo";
import { useCheckoutTotals } from "./useCheckoutTotals";

const invoiceLimit = 200000;

export function PaymentStep() {
  const { total } = useCheckoutTotals();
  const [method, setMethod] = useLocalStorage<PaymentMethodId>("checkout-payment", "card");
  const [infoOpen, setInfoOpen] = useState(false);
  const available = paymentMethods.filter(
    (option) => option.id !== "invoice" || total <= invoiceLimit,
  );

  return (
    <Section aria-labelledby="payment-title">
      <Header>
        <h2 id="payment-title">Choose how to pay</h2>
        <button type="button" aria-haspopup="dialog" onClick={() => setInfoOpen(true)}>
          How does paying later work?
        </button>
      </Header>
      <RadioGroup
        name="payment-method"
        value={method}
        onChange={(value) => setMethod(value as PaymentMethodId)}
        options={available.map((option) => ({
          value: option.id,
          title: (
            <Option>
              <PaymentMethodLogo method={option.id} />
              {option.name}
            </Option>
          ),
          description: option.description,
        }))}
      />
      <Details $plain={method === "wallet" || method === "transfer"}>
        {method === "card" && <CardForm />}
        {method === "invoice" && <InvoiceNote />}
        {method === "instalments" && <Instalments total={total} />}
        {method === "wallet" && (
          <p>After you place the order, your wallet app opens to confirm the payment.</p>
        )}
        {method === "transfer" && (
          <p>You get our bank details by email. We hold the items for seven days.</p>
        )}
      </Details>
      <Header>
        <Link href="/checkout/delivery">Back to delivery</Link>
        <Link href="/checkout/review">Check your order</Link>
      </Header>
      {infoOpen && <LazyPaymentInfoDialog onClose={() => setInfoOpen(false)} />}
    </Section>
  );
}

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
`;

const Header = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: ${spacing.sm};

  & > h2 {
    margin: 0;
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }

  & > button {
    ${resetButton};
    ${focusRing};
    color: ${colors.primary};
    font-size: ${fontSize.sm};
    text-decoration: underline;
  }

  & > a {
    ${focusRing};
    color: ${colors.text};
    font-size: ${fontSize.sm};
  }

  & > a:last-child:not(:first-child) {
    padding: ${spacing.md} ${spacing.xl};
    border-radius: ${radius.md};
    background: ${colors.primary};
    color: ${colors.textInverse};
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
    text-decoration: none;
  }
`;

const Option = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.sm};
`;

const Details = styled.div<{ $plain: boolean }>`
  & > p {
    margin: 0;
    font-size: ${fontSize.sm};
  }

  ${({ $plain }) =>
    $plain &&
    css`
      padding: ${spacing.md};
      border-left: 3px solid ${colors.primary};
      background: ${colors.primarySubtle};
    `}

  ${breakpoints.md} {
    margin-left: ${spacing.xl};
  }
`;
