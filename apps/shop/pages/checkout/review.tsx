import {
  CheckoutHelp,
  CheckoutLayout,
  OrderLinesReview,
  PlaceOrderBar,
  ReviewStep,
} from "@example/checkout";
import { ReturnsPromise } from "@example/shared";

export default function CheckoutReviewPage() {
  return (
    <>
      <CheckoutLayout step="review">
        <ReviewStep />
        <OrderLinesReview />
        <PlaceOrderBar />
        <CheckoutHelp />
      </CheckoutLayout>
      <ReturnsPromise />
    </>
  );
}
