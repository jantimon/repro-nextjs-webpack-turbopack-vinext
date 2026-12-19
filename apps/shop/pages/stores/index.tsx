import { StoreList, StoreMapTeaser } from "@example/service";
import {
  BackToTop,
  ExpertAdvice,
  LocalEvents,
  LoyaltyTeaser,
  NewsletterSignup,
  PageHeading,
  PromoBanner,
  RentalTeaser,
  RepairServiceTeaser,
  ServicePromises,
} from "@example/shared";

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Our stores" }];

export default function StoresPage() {
  return (
    <>
      <PromoBanner />
      <PageHeading
        title="Our stores"
        subtitle="Try on boots, pitch a tent and get advice from people who use the gear."
        breadcrumbs={breadcrumbs}
      />
      <StoreMapTeaser />
      <StoreList />
      <RentalTeaser />
      <RepairServiceTeaser />
      <LocalEvents />
      <ExpertAdvice topic="stores" />
      <ServicePromises />
      <LoyaltyTeaser />
      <NewsletterSignup />
      <BackToTop />
    </>
  );
}
