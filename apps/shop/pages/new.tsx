import { BrandNewsStrip, NewArrivalsGrid, NewArrivalsHero } from "@example/campaigns";
import {
  FeedbackPrompt,
  NewsletterSignup,
  PageHeading,
  RecentlyViewed,
  SeasonCampaign,
  ServicePromises,
  SocialFollow,
} from "@example/shared";

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "New arrivals" }];

export default function NewArrivalsPage() {
  return (
    <>
      <PageHeading title="New arrivals" breadcrumbs={breadcrumbs} hideTitle />
      <NewArrivalsHero />
      <BrandNewsStrip />
      <NewArrivalsGrid />
      <RecentlyViewed />
      <ServicePromises />
      <NewsletterSignup />
      <FeedbackPrompt pageName="new arrivals" />
      <SeasonCampaign />
      <SocialFollow />
    </>
  );
}
