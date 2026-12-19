import { useEffect } from "react";
import { keyframes, styled } from "@yak/react";
import type { CategoryId } from "@example/data";
import { breakpoints, colors, layout, motion, shadow, spacing, zIndex } from "@example/theme";
import { MegaMenuPanel } from "./MegaMenuPanel";
import { getNavEntry } from "./navigation";

type MegaMenuProps = {
  categoryId: CategoryId;
  onClose: () => void;
};

export default function MegaMenu({ categoryId, onClose }: MegaMenuProps) {
  const entry = getNavEntry(categoryId);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!entry) {
    return null;
  }

  return (
    <Dropdown aria-label={`${entry.label} menu`}>
      <Inner key={entry.id}>
        <MegaMenuPanel entry={entry} />
      </Inner>
    </Dropdown>
  );
}

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Dropdown = styled.section`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: ${zIndex.dropdown};
  max-height: calc(100vh - 160px);
  overflow-y: auto;
  background: ${colors.surface};
  border-top: 1px solid ${colors.border};
  box-shadow: ${shadow.lg};
  animation: ${fadeIn} ${motion.normal};

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;

const Inner = styled.div`
  max-width: ${layout.maxWidth};
  margin-inline: auto;
  padding: ${spacing.xl} ${spacing.lg};

  ${breakpoints.xl} {
    padding-block: ${spacing.xxl};
  }
`;
