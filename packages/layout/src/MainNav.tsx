import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import { css, styled } from "@yak/react";
import type { CategoryId } from "@example/data";
import { breakpoints, colors, layout, shadow, spacing } from "@example/theme";
import { LazyMegaMenu } from "./LazyMegaMenu";
import { MainNavItem } from "./MainNavItem";
import { navigation } from "./navigation";

const OPEN_DELAY = 150;
const CLOSE_DELAY = 250;

export function MainNav() {
  const router = useRouter();
  const [openId, setOpenId] = useState<CategoryId | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const activeId = router.pathname === "/list/[category]" ? router.query.category : undefined;

  function schedule(next: CategoryId | null, delay: number) {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpenId(next), delay);
  }

  useEffect(() => {
    const close = () => setOpenId(null);
    router.events.on("routeChangeStart", close);
    return () => {
      router.events.off("routeChangeStart", close);
      window.clearTimeout(timer.current);
    };
  }, [router.events]);

  return (
    <Nav
      aria-label="Categories"
      $menuOpen={openId !== null}
      onMouseLeave={() => schedule(null, CLOSE_DELAY)}
    >
      <List>
        {navigation.map((entry) => (
          <MainNavItem
            key={entry.id}
            label={entry.label}
            href={entry.href}
            active={entry.id === activeId}
            expanded={entry.id === openId}
            onOpen={() => schedule(entry.id, openId ? 0 : OPEN_DELAY)}
          />
        ))}
        <MainNavItem label="Sale" href="/search?q=sale" highlight />
      </List>
      {openId && <LazyMegaMenu categoryId={openId} onClose={() => setOpenId(null)} />}
    </Nav>
  );
}

const Nav = styled.nav<{ $menuOpen: boolean }>`
  position: relative;
  display: none;
  border-top: 1px solid ${colors.border};

  ${({ $menuOpen }) =>
    $menuOpen &&
    css`
      box-shadow: ${shadow.sm};
    `}

  ${breakpoints.lg} {
    display: block;
  }
`;

const List = styled.ul`
  display: flex;
  gap: ${spacing.xs};
  max-width: ${layout.maxWidth};
  margin-inline: auto;
  padding-inline: ${spacing.sm};
`;
