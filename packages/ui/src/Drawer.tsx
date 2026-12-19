import { useEffect, useId, type ReactNode } from "react";
import { css, keyframes, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  motion,
  shadow,
  spacing,
  zIndex,
} from "@example/theme";
import { Icon } from "./Icon";
import { IconButton } from "./IconButton";

type Side = "left" | "right";

type DrawerProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: Side;
  children: ReactNode;
  footer?: ReactNode;
};

export function Drawer({ open, onClose, title, side = "right", children, footer }: DrawerProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <Backdrop onClick={onClose}>
      <Panel
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        $side={side}
        onClick={(event) => event.stopPropagation()}
      >
        <Top>
          <h2 id={titleId}>{title}</h2>
          <IconButton label="Close" icon={<Icon name="close" />} onClick={onClose} />
        </Top>
        <div>{children}</div>
        {footer && <footer>{footer}</footer>}
      </Panel>
    </Backdrop>
  );
}

const slideFromRight = keyframes`
  from {
    transform: translateX(100%);
  }
`;

const slideFromLeft = keyframes`
  from {
    transform: translateX(-100%);
  }
`;

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: ${zIndex.overlay};
  background: ${colors.overlay};
`;

const Panel = styled.aside<{ $side: Side }>`
  position: absolute;
  top: 0;
  bottom: 0;
  display: grid;
  grid-template-rows: auto 1fr auto;
  width: min(100%, 400px);
  background: ${colors.surface};
  box-shadow: ${shadow.lg};

  ${({ $side }) =>
    $side === "left"
      ? css`
          left: 0;
          animation: ${slideFromLeft} ${motion.slow};
        `
      : css`
          right: 0;
          animation: ${slideFromRight} ${motion.slow};
        `}

  & > div {
    overflow-y: auto;
    padding: ${spacing.lg};
  }

  & > footer {
    padding: ${spacing.lg};
    border-top: 1px solid ${colors.border};
  }

  ${breakpoints.md} {
    width: 440px;
  }

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;

const Top = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${spacing.md} ${spacing.lg};
  border-bottom: 1px solid ${colors.border};

  & > h2 {
    margin: 0;
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }
`;
