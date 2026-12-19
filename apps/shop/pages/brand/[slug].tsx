import type { GetStaticPaths, GetStaticProps } from "next";
import { brands, products } from "@example/data";
import {
  BrandBestsellers,
  BrandCategoryLinks,
  BrandHero,
  BrandStory,
  BrandValues,
} from "@example/editorial";
import { ListingLayout } from "@example/search";
import {
  CustomerQuotes,
  PageHeading,
  PromoBanner,
  RecentlyViewed,
  RepairServiceTeaser,
  ServicePromises,
  SustainabilityPromise,
  TrustBar,
} from "@example/shared";

type BrandPageProps = { slug: string };

export default function BrandPage({ slug }: BrandPageProps) {
  const brand = brands.find((entry) => entry.slug === slug);
  if (!brand) {
    return null;
  }
  const brandProducts = products.filter((product) => product.brand === brand.name);
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Brands" }, { label: brand.name }];

  return (
    <>
      <PromoBanner />
      <PageHeading title={brand.name} breadcrumbs={breadcrumbs} count={brandProducts.length} />
      <BrandHero brand={brand} />
      <BrandStory brand={brand} />
      <BrandValues brandSlug={brand.slug} />
      <BrandCategoryLinks brand={brand} />
      <BrandBestsellers brand={brand} />
      <ListingLayout products={brandProducts} />
      <RecentlyViewed />
      <ServicePromises />
      <TrustBar />
      <SustainabilityPromise />
      <CustomerQuotes />
      <RepairServiceTeaser />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: brands.map((brand) => ({ params: { slug: brand.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<BrandPageProps> = ({ params }) => ({
  props: { slug: String(params?.slug) },
});
