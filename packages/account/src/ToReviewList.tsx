import { useState } from "react";
import { styled } from "@yak/react";
import { getProduct } from "@example/data";
import { ProductImage } from "@example/product";
import { LazyWriteReviewDialog } from "@example/reviews";
import { breakpoints, fontSize, fontWeight, spacing, surface, truncate } from "@example/theme";
import { Button } from "@example/ui";
import { productsToReview } from "./myReviewsData";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

export function ToReviewList() {
  const [reviewing, setReviewing] = useState<string | null>(null);

  if (productsToReview.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="to-review">
      <h2 id="to-review">Waiting for your review</h2>
      <Cards>
        {productsToReview.map((entry) => {
          const product = getProduct(entry.productSlug);
          if (!product) {
            return null;
          }
          return (
            <Card key={entry.productSlug}>
              <ProductImage category={product.category} name={product.name} />
              <div>
                <strong>{product.name}</strong>
                <span>
                  {entry.color} · delivered on {dateFormat.format(new Date(entry.deliveredOn))}
                </span>
              </div>
              <Button size="sm" variant="secondary" onClick={() => setReviewing(product.slug)}>
                Write a review
              </Button>
            </Card>
          );
        })}
      </Cards>
      {reviewing && (
        <LazyWriteReviewDialog productSlug={reviewing} onClose={() => setReviewing(null)} />
      )}
    </section>
  );
}

const Cards = styled.ul`
  display: grid;
  gap: ${spacing.md};
  margin-block: ${spacing.lg} ${spacing.xxl};

  ${breakpoints.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${breakpoints.lg} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const Card = styled.li`
  ${surface};
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr);
  align-items: center;
  gap: ${spacing.sm} ${spacing.md};
  padding: ${spacing.md};

  div {
    display: grid;
    min-width: 0;
  }

  strong {
    ${truncate};
    font-weight: ${fontWeight.bold};
  }

  span {
    font-size: ${fontSize.xs};
  }

  button {
    grid-column: 1 / -1;
  }
`;
