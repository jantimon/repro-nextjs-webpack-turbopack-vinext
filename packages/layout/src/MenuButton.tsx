import { useState } from "react";
import { css, styled } from "@yak/react";
import { breakpoints, focusRing, radius, resetButton, spacing } from "@example/theme";
import { Icon } from "@example/ui";
import { LazyMobileMenuDrawer } from "./LazyMobileMenuDrawer";

export function MenuButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Trigger
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        $open={open}
      >
        <Icon name="menu" />
      </Trigger>
      {open && <LazyMobileMenuDrawer onClose={() => setOpen(false)} />}
    </>
  );
}

const Trigger = styled.button<{ $open: boolean }>`
  ${resetButton};
  ${focusRing};
  display: inline-flex;
  margin-left: -${spacing.sm};
  padding: ${spacing.sm};
  border-radius: ${radius.pill};
  opacity: ${({ $open }) => ($open ? 0.6 : 1)};

  ${({ $open }) =>
    $open &&
    css`
      box-shadow: inset 0 0 0 1px currentColor;
    `}

  ${breakpoints.lg} {
    display: none;
  }
`;
