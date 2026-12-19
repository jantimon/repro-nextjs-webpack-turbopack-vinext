import Link from "next/link";
import { useRouter } from "next/router";
import { styled } from "@yak/react";
import { breakpoints, focusRing, radius, spacing } from "@example/theme";
import { Icon } from "@example/ui";
import { AccountButton } from "./AccountButton";
import { CartButton } from "./CartButton";
import { WishlistLink } from "./WishlistLink";

export function HeaderActions() {
  const { pathname } = useRouter();
  const inCheckout = pathname === "/cart";

  return (
    <Actions $inCheckout={inCheckout}>
      <li>
        <Link href="/help" aria-label="Help and contact">
          <Icon name="info" />
        </Link>
      </li>
      {!inCheckout && (
        <>
          <li>
            <AccountButton />
          </li>
          <li>
            <WishlistLink />
          </li>
        </>
      )}
      <li>
        <CartButton />
      </li>
    </Actions>
  );
}

const Actions = styled.ul<{ $inCheckout: boolean }>`
  display: flex;
  align-items: center;
  gap: ${({ $inCheckout }) => ($inCheckout ? spacing.lg : spacing.xxs)};
  margin-left: auto;

  li:first-child {
    display: none;
  }

  li:first-child a {
    ${focusRing};
    display: inline-flex;
    padding: ${spacing.sm};
    border-radius: ${radius.pill};
  }

  ${breakpoints.md} {
    gap: ${spacing.xs};

    li:first-child {
      display: block;
    }
  }
`;
