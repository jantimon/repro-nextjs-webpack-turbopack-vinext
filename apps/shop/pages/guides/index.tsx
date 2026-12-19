import { guides, stories } from "@example/data";
import { FeaturedGuide, GuideGrid, GuideHubHero } from "@example/editorial";
import { StoryList } from "@example/product";
import {
  ExpertAdvice,
  NewsletterSignup,
  PageHeading,
  PromoBanner,
  SocialFollow,
  StoreFinderTeaser,
  SustainabilityPromise,
} from "@example/shared";

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Guides" }];

export default function GuidesPage() {
  const featured = guides[0];

  return (
    <>
      <PromoBanner />
      <PageHeading title="Guides" breadcrumbs={breadcrumbs} />
      <GuideHubHero />
      {featured && <FeaturedGuide guide={featured} />}
      <GuideGrid excludeSlug={featured?.slug} />
      <StoryList stories={stories} title="Stories from the trail" />
      <NewsletterSignup />
      <StoreFinderTeaser />
      <ExpertAdvice />
      <SocialFollow />
      <SustainabilityPromise />
    </>
  );
}
