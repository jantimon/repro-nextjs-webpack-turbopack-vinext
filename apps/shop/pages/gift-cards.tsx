import {
  CorporateGiftCards,
  GiftCardBalance,
  GiftCardConfigurator,
  GiftCardFaq,
  GiftCardHero,
} from "@example/campaigns";
import { GiftCardTeaser, HelpTeaser, PageHeading, PaymentOptions, TrustBar } from "@example/shared";

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Gift cards" }];

export default function GiftCardsPage() {
  return (
    <>
      <PageHeading title="Gift cards" breadcrumbs={breadcrumbs} hideTitle />
      <GiftCardHero />
      <GiftCardConfigurator />
      <GiftCardBalance />
      <CorporateGiftCards />
      <GiftCardFaq />
      <TrustBar />
      <HelpTeaser topic="shopping" />
      <GiftCardTeaser />
      <PaymentOptions />
    </>
  );
}
