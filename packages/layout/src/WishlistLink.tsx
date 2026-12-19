import Link from "next/link";
import { styled } from "@yak/react";
import { useLocalStorage } from "@example/data";
import { colors, focusRing, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Icon } from "@example/ui";

export function WishlistLink() {
  const [savedSlugs] = useLocalStorage<string[]>("wishlist", []);
  const count = savedSlugs.length;

  return (
    <HeartLink
      href="/wishlist"
      aria-label={count === 0 ? "Wishlist" : `Wishlist, ${count} saved`}
      $filled={count > 0}
    >
      <Icon name="heart" />
      {count > 0 && <Count>{count}</Count>}
    </HeartLink>
  );
}

const HeartLink = styled(Link)<{ $filled: boolean }>`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xxs};
  padding: ${spacing.sm};
  border-radius: ${radius.pill};
  color: ${({ $filled }) => ($filled ? colors.sale : colors.text)};

  svg {
    fill: ${({ $filled }) => ($filled ? "currentColor" : "none")};
  }
`;

const Count = styled.span`
  color: ${colors.text};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
`;
