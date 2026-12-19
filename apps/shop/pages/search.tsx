import type { GetServerSideProps } from "next";
import { brands, getCategory, searchGuides, searchProducts } from "@example/data";
import { CompareBar } from "@example/product";
import {
  ListingLayout,
  RelatedSearches,
  SearchBrandHit,
  SearchCategoryHits,
  SearchEmpty,
  SearchFeedback,
  SearchGuideResults,
  SearchHeader,
  SearchStoreHit,
  SpellingSuggestion,
  SponsoredHint,
} from "@example/search";
import {
  BackToTop,
  ClubPriceBanner,
  DeliveryCountdown,
  FeedbackPrompt,
  HelpfulLinks,
  HelpTeaser,
  LoyaltyTeaser,
  NewsletterSignup,
  PageHeading,
  PriceMatchNote,
  PromoBanner,
  RecentlyViewed,
  ServicePromises,
  StoreFinderTeaser,
  TrustBar,
} from "@example/shared";

type SearchPageProps = { query: string; categoryId: string | null };

export default function SearchPage({ query, categoryId }: SearchPageProps) {
  const category = categoryId ? getCategory(categoryId) : undefined;
  const results = searchProducts(query).filter(
    (product) => !category || product.category === category.id,
  );
  const brand = brands.find((item) => item.name.toLowerCase() === query.trim().toLowerCase());
  const hasGuides = query.trim() !== "" && searchGuides(query.trim()).length > 0;
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Search" }];

  return (
    <>
      <PromoBanner />
      <PageHeading title="Search" breadcrumbs={breadcrumbs} hideTitle />
      <SearchHeader query={query} resultCount={results.length} category={category} />
      <SpellingSuggestion query={query} />
      <SearchStoreHit query={query} />
      <ClubPriceBanner />
      {brand && (
        <div>
          <SponsoredHint />
          <SearchBrandHit brand={brand.name} productCount={results.length} />
        </div>
      )}
      <SearchCategoryHits query={query} />
      <RelatedSearches query={query} />
      <DeliveryCountdown />
      {results.length > 0 ? (
        <ListingLayout
          key={`${query}:${categoryId ?? ""}`}
          products={results}
          guideResults={hasGuides ? <SearchGuideResults query={query} /> : undefined}
        />
      ) : (
        <SearchEmpty query={query} />
      )}
      <SearchFeedback query={query} />
      <PriceMatchNote />
      <TrustBar />
      <ServicePromises />
      <RecentlyViewed />
      <StoreFinderTeaser />
      <HelpTeaser topic="shopping" />
      <HelpfulLinks />
      <LoyaltyTeaser />
      <NewsletterSignup />
      <FeedbackPrompt pageName="search" />
      <CompareBar />
      <BackToTop />
    </>
  );
}

export const getServerSideProps: GetServerSideProps<SearchPageProps> = async ({ query }) => ({
  props: {
    query: typeof query.q === "string" ? query.q : "",
    categoryId: typeof query.category === "string" ? query.category : null,
  },
});
