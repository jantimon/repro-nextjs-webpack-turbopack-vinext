import type { GetStaticPaths, GetStaticProps } from "next";
import { getCategory, getProduct, products } from "@example/data";
import { ExpertTip, ManualDownloads, ProductFaq, ProductSubNav, ProductTitle } from "@example/pdp";
import { QuestionsSection } from "@example/reviews";
import {
  ExpertAdvice,
  FeedbackPrompt,
  HelpfulLinks,
  HelpTeaser,
  PageHeading,
} from "@example/shared";

type ProductQuestionsPageProps = { slug: string };

export default function ProductQuestionsPage({ slug }: ProductQuestionsPageProps) {
  const product = getProduct(slug);
  if (!product) {
    return null;
  }
  const category = getCategory(product.category);
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: category?.name ?? "Products", href: `/list/${product.category}` },
    { label: product.name, href: `/product/${product.slug}` },
    { label: "Questions" },
  ];

  return (
    <>
      <PageHeading title="Questions" breadcrumbs={breadcrumbs} hideTitle />
      <ProductTitle product={product} />
      <ProductSubNav productSlug={product.slug} current="questions" />
      <QuestionsSection productSlug={product.slug} />
      <ProductFaq product={product} />
      <ExpertTip product={product} />
      <ManualDownloads product={product} />
      <ExpertAdvice topic={product.category} />
      <HelpTeaser topic="shopping" />
      <HelpfulLinks />
      <FeedbackPrompt pageName="product-questions" />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: products.map((product) => ({ params: { slug: product.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<ProductQuestionsPageProps> = ({ params }) => ({
  props: { slug: String(params?.slug) },
});
