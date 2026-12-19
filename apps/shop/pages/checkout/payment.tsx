import {
  CheckoutHelp,
  CheckoutLayout,
  ExpressCheckout,
  PaymentStep,
  SecureCheckoutNote,
} from "@example/checkout";
import { PaymentOptions, TrustBar } from "@example/shared";

export default function CheckoutPaymentPage() {
  return (
    <>
      <CheckoutLayout step="payment">
        <ExpressCheckout />
        <PaymentStep />
        <SecureCheckoutNote />
        <CheckoutHelp />
      </CheckoutLayout>
      <TrustBar />
      <PaymentOptions />
    </>
  );
}
