import { categories, guides, stories } from "@example/data";
import {
  ActivityPicker,
  BrandWall,
  CommunityPhotos,
  GearFinderTeaser,
  HeroBanner,
  HomeSaleStrip,
  SeasonPicks,
  WeatherTip,
} from "@example/home";
import { CategoryTiles, GuideTeaser, StoryList, VoucherBanner } from "@example/product";
import {
  AppTeaser,
  BackToTop,
  FeedbackPrompt,
  GiftCardTeaser,
  HelpTeaser,
  LocalEvents,
  LoyaltyTeaser,
  NewsletterSignup,
  PageHeading,
  PromoBanner,
  RecentlyViewed,
  SeasonCampaign,
  ServicePromises,
  SocialFollow,
  StoreFinderTeaser,
  SustainabilityPromise,
  TrustBar,
} from "@example/shared";

const SALE_ENDS_AT = "2026-12-31T23:00:00Z";

const categoryTiles = categories.map((category) => ({
  id: category.id,
  title: category.name,
  href: `/list/${category.id}`,
  categoryId: category.id,
}));

export default function HomePage() {
  const featuredGuide = guides[2];

  return (
    <>
      <PromoBanner />
      <PageHeading title="Cairnline Outdoor" hideTitle />
      <HeroBanner />
      <TrustBar />
      <CategoryTiles tiles={categoryTiles} columns={4} />
      <ActivityPicker />
      <SeasonPicks />
      <VoucherBanner code="FIRSTTRIP10" text="10% off your first order over €80" />
      <HomeSaleStrip endsAt={SALE_ENDS_AT} />
      <SeasonCampaign />
      <GearFinderTeaser />
      <GuideTeaser guide={featuredGuide} />
      <BrandWall />
      <StoryList title="Stories from the trail" stories={stories.slice(0, 3)} />
      <CommunityPhotos />
      <SocialFollow />
      <WeatherTip />
      <RecentlyViewed />
      <ServicePromises />
      <SustainabilityPromise />
      <StoreFinderTeaser />
      <LocalEvents />
      <LoyaltyTeaser />
      <GiftCardTeaser />
      <AppTeaser />
      <NewsletterSignup />
      <HelpTeaser topic="shopping" />
      <FeedbackPrompt pageName="home" />
      <BackToTop />
    </>
  );
}
