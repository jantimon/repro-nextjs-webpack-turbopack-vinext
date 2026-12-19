import {
  DealAlertSignup,
  DealCategoryChips,
  DealOfTheDay,
  DealsCountdownBar,
  DealsHero,
} from "@example/campaigns";
import { products } from "@example/data";
import { VoucherBanner } from "@example/product";
import { ListingLayout } from "@example/search";
import {
  BackToTop,
  DeliveryCountdown,
  NewsletterSignup,
  PageHeading,
  PriceMatchNote,
  PromoBanner,
  SeasonCampaign,
} from "@example/shared";

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Deals" }];

export default function DealsPage() {
  const deals = products.filter((product) => product.previousPrice !== undefined);

  return (
    <>
      <PromoBanner />
      <PageHeading title="Deals" breadcrumbs={breadcrumbs} count={deals.length} hideTitle />
      <DealsHero />
      <DealOfTheDay />
      <DealCategoryChips />
      <ListingLayout products={deals} />
      <DealAlertSignup />
      <VoucherBanner code="WINTER15" text="15% off full-price clothing with code" />
      <DealsCountdownBar />
      <NewsletterSignup />
      <BackToTop />
      <DeliveryCountdown />
      <PriceMatchNote />
      <SeasonCampaign />
    </>
  );
}
