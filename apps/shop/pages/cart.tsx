import {
  CartCrossSell,
  CartEmpty,
  CartLayout,
  FreeShippingProgress,
  SavedForLater,
} from "@example/cart";
import { getProduct, useCart } from "@example/data";
import { VoucherBanner } from "@example/product";
import {
  BackToTop,
  DeliveryCountdown,
  FeedbackPrompt,
  GiftCardTeaser,
  HelpTeaser,
  LoyaltyTeaser,
  NewsletterSignup,
  PageHeading,
  PaymentOptions,
  PriceMatchNote,
  PromoBanner,
  RecentlyViewed,
  ReturnsPromise,
  ServicePromises,
  StoreFinderTeaser,
  TrustBar,
} from "@example/shared";

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Cart" }];

export default function CartPage() {
  const { lines, itemCount } = useCart();
  const subtotal = lines.reduce(
    (sum, line) => sum + (getProduct(line.productSlug)?.price ?? 0) * line.quantity,
    0,
  );

  return (
    <>
      <PromoBanner />
      <PageHeading title="Your cart" breadcrumbs={breadcrumbs} count={itemCount} />
      {lines.length === 0 ? (
        <CartEmpty />
      ) : (
        <>
          <VoucherBanner code="TRAIL10" text="10% off your whole order with this code" />
          <FreeShippingProgress subtotal={subtotal} />
          <DeliveryCountdown />
          <CartLayout />
          <PriceMatchNote />
        </>
      )}
      <SavedForLater />
      <TrustBar />
      <PaymentOptions />
      <ReturnsPromise />
      <CartCrossSell />
      <ServicePromises />
      <RecentlyViewed />
      <StoreFinderTeaser />
      <LoyaltyTeaser />
      <GiftCardTeaser />
      <HelpTeaser topic="shopping" />
      <FeedbackPrompt pageName="cart" />
      <NewsletterSignup />
      <BackToTop />
    </>
  );
}
