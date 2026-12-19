import { useEffect, useState } from "react";
import { css, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  motion,
  radius,
  resetButton,
  shadow,
  spacing,
  zIndex,
} from "@example/theme";
import { VisuallyHidden } from "@example/ui";

const SHOW_AFTER_PX = 800;

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <FloatingButton
      type="button"
      $visible={visible}
      tabIndex={visible ? 0 : -1}
      onClick={scrollToTop}
    >
      <span aria-hidden="true">↑</span>
      <VisuallyHidden>Back to top</VisuallyHidden>
    </FloatingButton>
  );
}

const FloatingButton = styled.button<{ $visible: boolean }>`
  ${resetButton};
  ${focusRing};
  position: fixed;
  right: ${spacing.lg};
  bottom: ${spacing.lg};
  z-index: ${zIndex.sticky};
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: ${radius.pill};
  background: ${colors.surface};
  box-shadow: ${shadow.md};
  color: ${colors.primary};
  font-size: ${fontSize.lg};
  opacity: 0;
  pointer-events: none;
  transition: opacity ${motion.normal};

  ${({ $visible }) =>
    $visible &&
    css`
      opacity: 1;
      pointer-events: auto;
    `}

  ${breakpoints.md} {
    right: ${spacing.xl};
    bottom: ${spacing.xl};
  }
`;
