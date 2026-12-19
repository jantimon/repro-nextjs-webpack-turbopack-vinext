import type { GetStaticPaths, GetStaticProps } from "next";
import { getCategory, guides } from "@example/data";
import {
  AuthorBox,
  GuideArticleHeader,
  GuideBody,
  GuideChecklist,
  GuideProducts,
  GuideShare,
  GuideTableOfContents,
} from "@example/editorial";
import {
  BackToTop,
  ExpertAdvice,
  FeedbackPrompt,
  HelpTeaser,
  PageHeading,
  RecentlyViewed,
  SizeHelpTeaser,
} from "@example/shared";

type GuidePageProps = { slug: string };

export default function GuidePage({ slug }: GuidePageProps) {
  const guide = guides.find((entry) => entry.slug === slug);
  if (!guide) {
    return null;
  }
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Guides", href: "/guides" },
    { label: guide.title },
  ];

  return (
    <>
      <PageHeading title={guide.title} breadcrumbs={breadcrumbs} hideTitle />
      <GuideArticleHeader guide={guide} />
      <GuideTableOfContents guideSlug={guide.slug} />
      <GuideBody guideSlug={guide.slug} />
      <GuideChecklist guideSlug={guide.slug} title={guide.title} />
      <GuideShare guide={guide} />
      <AuthorBox guideSlug={guide.slug} />
      <GuideProducts guideSlug={guide.slug} />
      <RecentlyViewed />
      <HelpTeaser />
      <FeedbackPrompt pageName="guide" />
      <BackToTop />
      <ExpertAdvice topic={getCategory(guide.category)?.name} />
      <SizeHelpTeaser />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: guides.map((guide) => ({ params: { slug: guide.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<GuidePageProps> = ({ params }) => ({
  props: { slug: String(params?.slug) },
});
