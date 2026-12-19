import { styled } from "@yak/react";
import { Rating } from "@example/product";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";
import { Dialog, ProgressBar } from "@example/ui";

type TrustDetailsDialogProps = { onClose: () => void };

const breakdown = [
  { stars: 5, count: 9110 },
  { stars: 4, count: 2246 },
  { stars: 3, count: 624 },
  { stars: 2, count: 250 },
  { stars: 1, count: 250 },
];

const shopReviews = [
  {
    id: "r1",
    rating: 5,
    author: "Maren, Brindlewick",
    text: "Ordered boots on Monday, wore them on Wednesday. The fitting advice on the phone was spot on.",
  },
  {
    id: "r2",
    rating: 4,
    author: "Tobias, Eastmere",
    text: "Return of a sleeping bag was easy. Refund took four days, a little slower than I hoped.",
  },
  {
    id: "r3",
    rating: 5,
    author: "Saoirse, Fernlea Bridge",
    text: "The repair workshop fixed a broken tent pole in a week for less than a new pole costs.",
  },
];

export default function TrustDetailsDialog({ onClose }: TrustDetailsDialogProps) {
  const total = breakdown.reduce((sum, row) => sum + row.count, 0);
  const average = breakdown.reduce((sum, row) => sum + row.stars * row.count, 0) / total;

  return (
    <Dialog open onClose={onClose} title="What customers say about us" size="md">
      <Layout>
        <Rating value={average} count={total} />
        <ul aria-label="Rating breakdown">
          {breakdown.map((row) => (
            <Bar key={row.stars} $strong={row.stars >= 4}>
              <span>{row.stars} ★</span>
              <ProgressBar value={row.count / total} label={`${row.stars} stars`} tone="rating" />
              <span>{Math.round((row.count / total) * 100)}%</span>
            </Bar>
          ))}
        </ul>
        <h3>Recent reviews</h3>
        <ul>
          {shopReviews.map((review) => (
            <li key={review.id}>
              <Rating value={review.rating} />
              <p>{review.text}</p>
              <small>{review.author}</small>
            </li>
          ))}
        </ul>
      </Layout>
    </Dialog>
  );
}

const Layout = styled.div`
  display: grid;
  gap: ${spacing.md};
  font-size: ${fontSize.sm};

  & > ul {
    display: grid;
    gap: ${spacing.xs};
    margin: 0;
    padding: 0;
    list-style: none;
  }

  & > ul:last-child {
    gap: ${spacing.lg};
  }

  & > h3 {
    margin: ${spacing.lg} 0 0;
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  & p {
    margin: ${spacing.xs} 0;
  }

  & small {
    color: ${colors.textMuted};
  }

  ${breakpoints.md} {
    gap: ${spacing.lg};
  }
`;

const Bar = styled.li<{ $strong: boolean }>`
  display: grid;
  grid-template-columns: 40px 1fr 40px;
  align-items: center;
  gap: ${spacing.sm};
  color: ${({ $strong }) => ($strong ? colors.text : colors.textMuted)};
  font-size: ${fontSize.xs};
  font-variant-numeric: tabular-nums;

  & > span:last-child {
    text-align: right;
  }
`;
