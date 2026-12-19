import { useEffect, useState } from "react";
import { css, styled } from "@yak/react";
import { LazySearchOverlay } from "@example/search";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  motion,
  radius,
  resetButton,
  spacing,
  truncate,
} from "@example/theme";
import { Icon } from "@example/ui";

const placeholders = ["tents", "rain jackets", "stoves", "trail runners"];

export function HeaderSearchButton() {
  const [open, setOpen] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement;
      const isTyping = target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);
      if (event.key === "/" && !isTyping) {
        event.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      return;
    }
    const timer = window.setInterval(
      () => setPlaceholderIndex((index) => (index + 1) % placeholders.length),
      4000,
    );
    return () => window.clearInterval(timer);
  }, [open]);

  return (
    <>
      <Field
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-keyshortcuts="/"
        $active={open}
      >
        <Icon name="search" size={18} />
        <Placeholder>Search {placeholders[placeholderIndex]}…</Placeholder>
      </Field>
      {open && <LazySearchOverlay onClose={() => setOpen(false)} />}
    </>
  );
}

const Field = styled.button<{ $active: boolean }>`
  ${resetButton};
  ${focusRing};
  display: flex;
  flex: 1;
  align-items: center;
  gap: ${spacing.sm};
  min-width: 0;
  padding: ${spacing.sm} ${spacing.md};
  border: 1px solid ${({ $active }) => ($active ? colors.primary : colors.border)};
  border-radius: ${radius.pill};
  background: ${colors.background};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  text-align: left;
  transition: border-color ${motion.fast};

  &:hover {
    border-color: ${colors.borderStrong};
  }

  ${({ $active }) =>
    $active &&
    css`
      background: ${colors.surface};
      color: ${colors.text};
    `}

  ${breakpoints.md} {
    padding: ${spacing.sm} ${spacing.lg};
  }
`;

const Placeholder = styled.span`
  ${truncate};
  flex: 1;
`;
