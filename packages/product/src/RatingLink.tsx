import Link from "next/link";
import { styled } from "@yak/react";
import { pluralize } from "@example/data";
import { colors, focusRing, fontSize, spacing } from "@example/theme";
import { Rating } from "./Rating";

type RatingLinkProps = { value: number; count: number; href: string };

export function RatingLink({ value, count, href }: RatingLinkProps) {
  if (count === 0) {
    return (
      <Anchor href={href}>
        <span>Be the first to write a review</span>
      </Anchor>
    );
  }

  return (
    <Anchor
      href={href}
      aria-label={`${value.toFixed(1)} of 5 stars, read ${pluralize(count, "review", "reviews")}`}
    >
      <Rating value={value} />
      <span>Read {pluralize(count, "review", "reviews")}</span>
    </Anchor>
  );
}

const Anchor = styled(Link)`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  gap: ${spacing.sm};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  text-decoration: none;

  &:hover > span:last-child {
    color: ${colors.primary};
    text-decoration: underline;
  }
`;
