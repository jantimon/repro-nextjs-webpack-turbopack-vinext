import { useState } from "react";
import { css, styled } from "@yak/react";
import { pluralize } from "@example/data";
import { ProductImage } from "@example/product";
import { LazyWriteReviewDialog } from "@example/reviews";
import {
  breakpoints,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  resetButton,
  spacing,
  surface,
} from "@example/theme";
import { orders, type OrderItem } from "./accountData";

const maxShown = 4;

function getUnreviewedLines(): OrderItem[] {
  const seen = new Set<string>();
  return orders
    .filter((order) => order.status === "delivered")
    .flatMap((order) => order.lines)
    .filter((line) => {
      if (line.reviewed || seen.has(line.productSlug)) {
        return false;
      }
      seen.add(line.productSlug);
      return true;
    });
}

export function ReviewReminder() {
  const [reviewing, setReviewing] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const lines = getUnreviewedLines().filter((line) => !done.includes(line.productSlug));

  if (lines.length === 0) {
    return null;
  }

  const closeDialog = () => {
    if (reviewing) {
      setDone((current) => [...current, reviewing]);
    }
    setReviewing(null);
  };

  return (
    <Strip aria-labelledby="review-reminder-title">
      <div>
        <h2 id="review-reminder-title">Rate your purchases</h2>
        <p>
          {pluralize(lines.length, "product is", "products are")} waiting for your review. Each
          review earns 50 club points.
        </p>
      </div>
      <ul>
        {lines.slice(0, maxShown).map((line) => (
          <li key={line.productSlug}>
            <Thumb
              type="button"
              $single={lines.length === 1}
              aria-label={`Review ${line.name}`}
              onClick={() => setReviewing(line.productSlug)}
            >
              <ProductImage category={line.category} name={line.name} />
            </Thumb>
          </li>
        ))}
      </ul>
      {reviewing && <LazyWriteReviewDialog productSlug={reviewing} onClose={closeDialog} />}
    </Strip>
  );
}

const Strip = styled.section`
  ${surface};
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  padding: ${spacing.lg};

  h2 {
    margin: 0;
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }

  p {
    margin: ${spacing.xxs} 0 0;
    font-size: ${fontSize.sm};
  }

  ul {
    display: flex;
    gap: ${spacing.sm};
    margin: 0;
    padding: 0;
    list-style: none;
  }

  ${breakpoints.md} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

const Thumb = styled.button<{ $single: boolean }>`
  ${resetButton};
  ${focusRing};
  display: block;
  width: 56px;
  overflow: hidden;
  border-radius: ${radius.sm};

  ${({ $single }) =>
    $single &&
    css`
      width: 80px;
    `}

  ${breakpoints.md} {
    width: 64px;
  }
`;
