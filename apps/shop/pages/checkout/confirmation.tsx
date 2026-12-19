import {
  ConfirmationAccountPrompt,
  ConfirmationHero,
  ConfirmationNextSteps,
  OrderLinesReview,
} from "@example/checkout";
import { products } from "@example/data";
import { ProductCarousel } from "@example/product";
import {
  AppTeaser,
  FeedbackPrompt,
  LoyaltyTeaser,
  NewsletterSignup,
  SocialFollow,
} from "@example/shared";

const forNextTrip = products.filter((product) => product.tags.includes("bestseller")).slice(0, 8);

export default function CheckoutConfirmationPage() {
  return (
    <>
      <ConfirmationHero />
      <ConfirmationNextSteps />
      <OrderLinesReview title="What you ordered" />
      <ConfirmationAccountPrompt />
      <ProductCarousel title="For your next trip" products={forNextTrip} />
      <LoyaltyTeaser />
      <NewsletterSignup />
      <FeedbackPrompt pageName="order confirmation" />
      <AppTeaser />
      <SocialFollow />
    </>
  );
}
