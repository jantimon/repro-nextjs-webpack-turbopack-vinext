import type { GetStaticPaths, GetStaticProps } from "next";
import { getCategory, getProduct, products } from "@example/data";
import {
  CertificateList,
  getProductDetails,
  InTheBoxList,
  ManualDownloads,
  MaterialsSection,
  ProductStatsBar,
  ProductSubNav,
  ProductTitle,
  RepairInfo,
  SpecsSection,
  TechnologyExplainer,
  WarrantyInfo,
} from "@example/pdp";
import {
  BackToTop,
  FeedbackPrompt,
  PageHeading,
  RepairServiceTeaser,
  ServicePromises,
  SizeHelpTeaser,
  SustainabilityPromise,
} from "@example/shared";

type ProductSpecsPageProps = { slug: string };

export default function ProductSpecsPage({ slug }: ProductSpecsPageProps) {
  const product = getProduct(slug);
  if (!product) {
    return null;
  }
  const category = getCategory(product.category);
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: category?.name ?? "Products", href: `/list/${product.category}` },
    { label: product.name, href: `/product/${product.slug}` },
    { label: "Specifications" },
  ];
  const details = getProductDetails(product);

  return (
    <>
      <PageHeading title="Specifications" breadcrumbs={breadcrumbs} hideTitle />
      <ProductTitle product={product} />
      <ProductSubNav productSlug={product.slug} current="specs" />
      <ProductStatsBar product={product} />
      <SpecsSection product={product} />
      <TechnologyExplainer product={product} />
      <MaterialsSection product={product} />
      <CertificateList product={product} />
      <InTheBoxList items={details.inTheBox} />
      <ManualDownloads product={product} />
      <WarrantyInfo product={product} />
      <RepairInfo product={product} />
      <SustainabilityPromise />
      <RepairServiceTeaser />
      <SizeHelpTeaser />
      <ServicePromises />
      <FeedbackPrompt pageName="product-specs" />
      <BackToTop />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: products.map((product) => ({ params: { slug: product.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<ProductSpecsPageProps> = ({ params }) => ({
  props: { slug: String(params?.slug) },
});
