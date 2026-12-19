import { ClubFaq, ClubHero, ClubLevels, PointsCalculator } from "@example/editorial";
import {
  AppTeaser,
  ClubPriceBanner,
  GiftCardTeaser,
  NewsletterSignup,
  PageHeading,
  TrustBar,
} from "@example/shared";

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Cairnline Club" }];

export default function ClubPage() {
  return (
    <>
      <PageHeading title="Cairnline Club" breadcrumbs={breadcrumbs} />
      <ClubHero />
      <ClubLevels />
      <PointsCalculator />
      <ClubFaq />
      <NewsletterSignup />
      <TrustBar />
      <ClubPriceBanner />
      <GiftCardTeaser />
      <AppTeaser />
    </>
  );
}
