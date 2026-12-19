import type { GetStaticPaths, GetStaticProps } from "next";
import { stories } from "@example/data";
import {
  AuthorBox,
  StoryBody,
  StoryGearList,
  StoryHero,
  StoryPhotoStrip,
  StoryRouteFacts,
} from "@example/editorial";
import { StoryList } from "@example/product";
import {
  BackToTop,
  NewsletterSignup,
  PageHeading,
  SocialFollow,
  SustainabilityPromise,
} from "@example/shared";

type StoryPageProps = { id: string };

export default function StoryPage({ id }: StoryPageProps) {
  const story = stories.find((entry) => entry.id === id);
  if (!story) {
    return null;
  }
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Guides", href: "/guides" },
    { label: story.title },
  ];
  const moreStories = stories.filter((entry) => entry.id !== story.id).slice(0, 3);

  return (
    <>
      <PageHeading title={story.title} breadcrumbs={breadcrumbs} hideTitle />
      <StoryHero story={story} />
      <StoryRouteFacts storyId={story.id} />
      <StoryBody storyId={story.id} />
      <StoryPhotoStrip storyId={story.id} />
      <StoryGearList storyId={story.id} />
      <AuthorBox name={story.author} />
      <StoryList stories={moreStories} title="More stories" />
      <NewsletterSignup />
      <BackToTop />
      <SocialFollow />
      <SustainabilityPromise />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: stories.map((story) => ({ params: { id: story.id } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<StoryPageProps> = ({ params }) => ({
  props: { id: String(params?.id) },
});
