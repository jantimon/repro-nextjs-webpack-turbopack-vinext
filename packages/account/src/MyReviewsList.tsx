import Link from "next/link";
import { styled } from "@yak/react";
import { getProduct, pluralize } from "@example/data";
import { ReviewCard } from "@example/reviews";
import { breakpoints, fontSize, fontWeight, spacing } from "@example/theme";
import { myReviews } from "./myReviewsData";
import { ReviewStatus } from "./ReviewStatus";

export function MyReviewsList() {
  const published = myReviews.filter((entry) => entry.state === "published").length;
  const helpfulVotes = myReviews.reduce((sum, entry) => sum + entry.review.helpful, 0);

  return (
    <section aria-labelledby="my-reviews">
      <Header>
        <h2 id="my-reviews">Your reviews</h2>
        <p>
          {pluralize(published, "review", "reviews")} published ·{" "}
          {pluralize(helpfulVotes, "person found them", "people found them")} helpful
        </p>
      </Header>
      <List>
        {myReviews.map((entry) => {
          const product = getProduct(entry.productSlug);
          return (
            <li key={entry.review.id}>
              {product && <Link href={`/product/${product.slug}/reviews`}>{product.name}</Link>}
              <ReviewStatus state={entry.state} />
              <ReviewCard review={entry.review} />
            </li>
          );
        })}
      </List>
    </section>
  );
}

const Header = styled.header`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xxs};
  margin-bottom: ${spacing.lg};

  p {
    margin: 0;
    font-size: ${fontSize.sm};
  }

  ${breakpoints.md} {
    flex-direction: row;
    align-items: baseline;
    justify-content: space-between;
  }
`;

const List = styled.ul`
  display: grid;
  gap: ${spacing.xl};

  li {
    display: grid;
    gap: ${spacing.sm};
  }

  li > a {
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.lg} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;
