import type { GetStaticPaths, GetStaticProps } from "next";
import {
  ArticleFeedback,
  ContactOptions,
  getHelpTopic,
  HelpArticle,
  HelpSideNav,
  helpTopics,
  RelatedArticles,
} from "@example/service";
import { BackToTop, HelpfulLinks, PageHeading, StoreFinderTeaser } from "@example/shared";

type HelpTopicPageProps = { topic: string };

export default function HelpTopicPage({ topic }: HelpTopicPageProps) {
  const helpTopic = getHelpTopic(topic);
  if (!helpTopic) {
    return null;
  }
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Help centre", href: "/help" },
    { label: helpTopic.title },
  ];

  return (
    <>
      <PageHeading title="Help" breadcrumbs={breadcrumbs} hideTitle />
      <HelpSideNav current={helpTopic.id} />
      <HelpArticle topic={helpTopic} />
      <ArticleFeedback topicId={helpTopic.id} />
      <RelatedArticles topic={helpTopic} />
      <ContactOptions topic={helpTopic.id} />
      <StoreFinderTeaser />
      <HelpfulLinks />
      <BackToTop />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: helpTopics.map((entry) => ({ params: { topic: entry.id } })),
  fallback: "blocking",
});

export const getStaticProps: GetStaticProps<HelpTopicPageProps> = ({ params }) => ({
  props: { topic: String(params?.topic) },
});
