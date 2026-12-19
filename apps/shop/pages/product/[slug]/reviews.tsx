import { useState } from "react";
import type { GetStaticPaths, GetStaticProps } from "next";
import { getCategory, getProduct, products } from "@example/data";
import {
  CustomerPhotos,
  ProductSubNav,
  ProductTitle,
  ReviewHighlights,
  SizeFitSummary,
} from "@example/pdp";
import {
  getReviewsFor,
  RatingBreakdown,
  ReviewFilter,
  ReviewList,
  reviewMatchesTopic,
  ReviewPagination,
  type ReviewSort,
  ReviewSortBar,
  ReviewsPageHeader,
  ReviewSummary,
  ReviewTopics,
} from "@example/reviews";
import {
  BackToTop,
  CustomerQuotes,
  FeedbackPrompt,
  HelpTeaser,
  PageHeading,
  SizeHelpTeaser,
} from "@example/shared";

type ProductReviewsPageProps = { slug: string };

const PAGE_SIZE = 10;

export default function ProductReviewsPage({ slug }: ProductReviewsPageProps) {
  const [stars, setStars] = useState<number | null>(null);
  const [sort, setSort] = useState<ReviewSort>("helpful");
  const [photosOnly, setPhotosOnly] = useState(false);
  const [topic, setTopic] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const product = getProduct(slug);
  if (!product) {
    return null;
  }
  const category = getCategory(product.category);
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: category?.name ?? "Products", href: `/list/${product.category}` },
    { label: product.name, href: `/product/${product.slug}` },
    { label: "Reviews" },
  ];

  const reviews = getReviewsFor(product.slug);
  const matching = reviews
    .filter((review) => stars === null || review.rating === stars)
    .filter((review) => !photosOnly || review.photos > 0)
    .filter((review) => reviewMatchesTopic(review, topic))
    .sort((first, second) =>
      sort === "helpful"
        ? second.helpful - first.helpful
        : sort === "rating"
          ? second.rating - first.rating
          : second.date.localeCompare(first.date),
    );
  const pageCount = Math.ceil(matching.length / PAGE_SIZE);
  const pageReviews = matching.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function resettingPage<Value>(setter: (value: Value) => void) {
    return (value: Value) => {
      setter(value);
      setPage(1);
    };
  }

  return (
    <>
      <PageHeading title="Reviews" breadcrumbs={breadcrumbs} hideTitle />
      <ProductTitle product={product} />
      <ProductSubNav productSlug={product.slug} current="reviews" />
      <ReviewsPageHeader productSlug={product.slug} />
      <ReviewSummary
        reviews={reviews}
        selectedStars={stars}
        onSelectStars={resettingPage((value: number) => setStars(value === stars ? null : value))}
      />
      <RatingBreakdown productSlug={product.slug} />
      <ReviewHighlights productSlug={product.slug} />
      <SizeFitSummary productSlug={product.slug} />
      <CustomerPhotos productSlug={product.slug} />
      <ReviewTopics
        productSlug={product.slug}
        selected={topic}
        onSelect={resettingPage(setTopic)}
      />
      <ReviewFilter
        stars={stars}
        sort={sort}
        onStarsChange={resettingPage(setStars)}
        onSortChange={resettingPage(setSort)}
      />
      <ReviewSortBar
        count={matching.length}
        sort={sort}
        onSortChange={resettingPage(setSort)}
        photosOnly={photosOnly}
        onPhotosOnlyChange={resettingPage(setPhotosOnly)}
      />
      <ReviewList key={`${page}-${matching.length}-${sort}`} reviews={pageReviews} />
      <ReviewPagination page={page} pageCount={pageCount} onChange={setPage} />
      <HelpTeaser topic="shopping" />
      <FeedbackPrompt pageName="reviews" />
      <BackToTop />
      <CustomerQuotes />
      <SizeHelpTeaser />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: products.map((product) => ({ params: { slug: product.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<ProductReviewsPageProps> = ({ params }) => ({
  props: { slug: String(params?.slug) },
});
