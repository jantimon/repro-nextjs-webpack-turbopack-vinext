import {
  AddressStep,
  CheckoutHelp,
  CheckoutLayout,
  CheckoutSignInPrompt,
  GuestEmailField,
  SecureCheckoutNote,
} from "@example/checkout";
import { TrustBar } from "@example/shared";

export default function CheckoutPage() {
  return (
    <>
      <CheckoutLayout step="address">
        <CheckoutSignInPrompt />
        <GuestEmailField />
        <AddressStep />
        <SecureCheckoutNote />
        <CheckoutHelp />
      </CheckoutLayout>
      <TrustBar />
    </>
  );
}
