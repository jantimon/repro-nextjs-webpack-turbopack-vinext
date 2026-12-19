import type { GetStaticPaths, GetStaticProps } from "next";
import { getCategory, getProduct, products } from "@example/data";
import {
  AccessoriesSection,
  BundleOffer,
  BuyingAdvice,
  CompleteTheLook,
  ProductComparisonTeaser,
  ProductSubNav,
  ProductTitle,
  SimilarProducts,
} from "@example/pdp";
import {
  CustomerQuotes,
  DeliveryCountdown,
  PageHeading,
  RecentlyViewed,
  TrustBar,
} from "@example/shared";

type ProductAccessoriesPageProps = { slug: string };

export default function ProductAccessoriesPage({ slug }: ProductAccessoriesPageProps) {
  const product = getProduct(slug);
  if (!product) {
    return null;
  }
  const category = getCategory(product.category);
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: category?.name ?? "Products", href: `/list/${product.category}` },
    { label: product.name, href: `/product/${product.slug}` },
    { label: "Accessories" },
  ];

  return (
    <>
      <PageHeading title="Accessories" breadcrumbs={breadcrumbs} hideTitle />
      <ProductTitle product={product} />
      <ProductSubNav productSlug={product.slug} current="accessories" />
      <DeliveryCountdown />
      <AccessoriesSection product={product} />
      <BundleOffer product={product} />
      <CompleteTheLook product={product} />
      <ProductComparisonTeaser product={product} />
      <SimilarProducts product={product} />
      <BuyingAdvice category={product.category} />
      <CustomerQuotes />
      <TrustBar />
      <RecentlyViewed excludeSlug={product.slug} />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: products.map((product) => ({ params: { slug: product.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<ProductAccessoriesPageProps> = ({ params }) => ({
  props: { slug: String(params?.slug) },
});
