import type { GetStaticPaths, GetStaticProps } from "next";
import { getCategory, getProduct, getStoriesForProduct, products } from "@example/data";
import {
  AccessoriesSection,
  BundleOffer,
  BuyingAdvice,
  CertificateList,
  CompleteTheLook,
  CustomerPhotos,
  ExpertTip,
  ManualDownloads,
  ProductComparisonTeaser,
  ProductDetailsTabs,
  ProductFaq,
  ProductLayout,
  ProductStatsBar,
  ProductSubNav,
  ProductVideoTeaser,
  QuestionsTeaser,
  RepairInfo,
  ReviewHighlights,
  SectionNav,
  SimilarProducts,
  SizeFitSummary,
  StickyBuyBar,
  TechnologyExplainer,
  UseCaseGallery,
  WarrantyInfo,
} from "@example/pdp";
import { CompareBar, StoryList } from "@example/product";
import { QuestionsSection, ReviewsSection } from "@example/reviews";
import {
  AppTeaser,
  BackToTop,
  ClubPriceBanner,
  CustomerQuotes,
  DeliveryCountdown,
  ExpertAdvice,
  FeedbackPrompt,
  GiftCardTeaser,
  HelpfulLinks,
  HelpTeaser,
  LocalEvents,
  LoyaltyTeaser,
  NewsletterSignup,
  PageHeading,
  PaymentOptions,
  PriceMatchNote,
  PromoBanner,
  RecentlyViewed,
  RentalTeaser,
  RepairServiceTeaser,
  ReturnsPromise,
  SeasonCampaign,
  ServicePromises,
  SizeHelpTeaser,
  StoreFinderTeaser,
  SustainabilityPromise,
  TrustBar,
} from "@example/shared";

type ProductPageProps = { slug: string };

export default function ProductPage({ slug }: ProductPageProps) {
  const product = getProduct(slug);
  if (!product) {
    return null;
  }
  const category = getCategory(product.category);
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: category?.name ?? "Products", href: `/list/${product.category}` },
    { label: product.subcategory },
  ];
  const stories = getStoriesForProduct(product.slug);

  return (
    <>
      <PromoBanner />
      <PageHeading title={product.name} breadcrumbs={breadcrumbs} hideTitle />
      <ProductSubNav productSlug={product.slug} current="overview" />
      <ClubPriceBanner />
      <ProductLayout product={product} />
      <DeliveryCountdown />
      <PriceMatchNote />
      <TrustBar />
      <SectionNav productSlug={product.slug} reviewCount={product.reviewCount} />
      <ProductStatsBar product={product} />
      <ProductDetailsTabs product={product} />
      <TechnologyExplainer product={product} />
      <UseCaseGallery product={product} />
      <CertificateList product={product} />
      <SustainabilityPromise />
      <BundleOffer product={product} />
      <CompleteTheLook product={product} />
      <ExpertTip product={product} />
      <QuestionsTeaser productSlug={product.slug} />
      <ProductVideoTeaser product={product} />
      <SizeHelpTeaser />
      <WarrantyInfo product={product} />
      <RepairInfo product={product} />
      <RepairServiceTeaser />
      <ManualDownloads product={product} />
      <AccessoriesSection product={product} />
      <SizeFitSummary productSlug={product.slug} />
      <ReviewHighlights productSlug={product.slug} />
      <CustomerPhotos productSlug={product.slug} />
      <ReviewsSection productSlug={product.slug} />
      <QuestionsSection productSlug={product.slug} />
      <ProductFaq product={product} />
      {stories.length > 0 && <StoryList stories={stories} title="Seen in our stories" />}
      <ProductComparisonTeaser product={product} />
      <SimilarProducts product={product} />
      <BuyingAdvice category={product.category} />
      <ExpertAdvice topic={product.category} />
      <RentalTeaser />
      <CustomerQuotes />
      <PaymentOptions />
      <ReturnsPromise />
      <ServicePromises />
      <RecentlyViewed excludeSlug={product.slug} />
      <StoreFinderTeaser />
      <HelpTeaser topic="shopping" />
      <LoyaltyTeaser />
      <SeasonCampaign />
      <GiftCardTeaser />
      <LocalEvents />
      <AppTeaser />
      <HelpfulLinks />
      <NewsletterSignup />
      <FeedbackPrompt pageName="product" />
      <CompareBar />
      <StickyBuyBar product={product} />
      <BackToTop />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: products.map((product) => ({ params: { slug: product.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<ProductPageProps> = ({ params }) => ({
  props: { slug: String(params?.slug) },
});
