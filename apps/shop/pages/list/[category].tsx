import type { GetStaticPaths, GetStaticProps } from "next";
import {
  categories,
  type CategoryId,
  getCategory,
  getProductsByCategory,
  guides,
} from "@example/data";
import { CompareBar } from "@example/product";
import {
  CategoryBuyingGuide,
  CategoryFaq,
  CategoryHero,
  CategoryIntro,
  ListingLayout,
  SubcategoryNav,
  TopBrandsInCategory,
} from "@example/search";
import {
  BackToTop,
  DeliveryCountdown,
  ExpertAdvice,
  FeedbackPrompt,
  HelpTeaser,
  LoyaltyTeaser,
  NewsletterSignup,
  PageHeading,
  PriceMatchNote,
  PromoBanner,
  RecentlyViewed,
  RentalTeaser,
  SeasonCampaign,
  ServicePromises,
  SizeHelpTeaser,
  StoreFinderTeaser,
  TrustBar,
} from "@example/shared";

type ListPageProps = { categoryId: CategoryId };

export default function ListPage({ categoryId }: ListPageProps) {
  const category = getCategory(categoryId);
  if (!category) {
    return null;
  }
  const products = getProductsByCategory(category.id);
  const guide = guides.find((item) => item.category === category.id);
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: category.name }];

  return (
    <>
      <PromoBanner />
      <PageHeading title={category.name} breadcrumbs={breadcrumbs} hideTitle />
      <CategoryHero category={category} productCount={products.length} />
      <SubcategoryNav category={category} />
      <CategoryIntro category={category} />
      <TopBrandsInCategory categoryId={category.id} />
      <DeliveryCountdown />
      <ListingLayout key={category.id} products={products} bannerGuide={guide} />
      <PriceMatchNote />
      <TrustBar />
      <SeasonCampaign />
      <CategoryBuyingGuide categoryId={category.id} />
      <SizeHelpTeaser />
      <CategoryFaq categoryId={category.id} />
      <ExpertAdvice topic={category.id} />
      <ServicePromises />
      <RecentlyViewed />
      <StoreFinderTeaser />
      <RentalTeaser />
      <HelpTeaser topic="shopping" />
      <LoyaltyTeaser />
      <NewsletterSignup />
      <FeedbackPrompt pageName="category" />
      <CompareBar />
      <BackToTop />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: categories.map((category) => ({ params: { category: category.id } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<ListPageProps> = ({ params }) => ({
  props: { categoryId: String(params?.category) as CategoryId },
});
