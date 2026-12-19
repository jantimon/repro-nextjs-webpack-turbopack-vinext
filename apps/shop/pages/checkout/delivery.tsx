import {
  CheckoutHelp,
  CheckoutLayout,
  DeliveryStep,
  GiftOptions,
  SecureCheckoutNote,
} from "@example/checkout";
import { DeliveryCountdown } from "@example/shared";

export default function CheckoutDeliveryPage() {
  return (
    <>
      <CheckoutLayout step="delivery">
        <DeliveryStep />
        <GiftOptions />
        <SecureCheckoutNote />
        <CheckoutHelp />
      </CheckoutLayout>
      <DeliveryCountdown />
    </>
  );
}
