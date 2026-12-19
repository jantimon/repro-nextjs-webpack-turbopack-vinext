import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { css, keyframes, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  motion,
  radius,
  resetButton,
  shadow,
  spacing,
  zIndex,
} from "@example/theme";

type PopoverProps = {
  trigger: ReactNode;
  label: string;
  children: ReactNode;
  align?: "start" | "end";
  defaultOpen?: boolean;
  onClose?: () => void;
};

export function Popover({
  trigger,
  label,
  children,
  align = "start",
  defaultOpen = false,
  onClose,
}: PopoverProps) {
  const [open, setOpen] = useState(defaultOpen);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }
    const close = () => {
      setOpen(false);
      onClose?.();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        close();
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <Anchor ref={rootRef}>
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setOpen(!open);
          if (open) {
            onClose?.();
          }
        }}
      >
        {trigger}
      </button>
      {open && (
        <Panel id={panelId} role="dialog" aria-label={label} $align={align}>
          {children}
        </Panel>
      )}
    </Anchor>
  );
}

const popIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
`;

const Anchor = styled.div`
  position: relative;
  display: inline-flex;

  & > button {
    ${resetButton};
    ${focusRing};
    display: inline-flex;
    border-radius: ${radius.pill};
  }
`;

const Panel = styled.div<{ $align: "start" | "end" }>`
  position: absolute;
  top: calc(100% + ${spacing.sm});
  z-index: ${zIndex.dropdown};
  width: min(320px, calc(100vw - ${spacing.xxl}));
  padding: ${spacing.md};
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};
  background: ${colors.surface};
  box-shadow: ${shadow.md};
  color: ${colors.text};
  animation: ${popIn} ${motion.normal};

  ${({ $align }) =>
    $align === "end"
      ? css`
          right: 0;
        `
      : css`
          left: 0;
        `}

  ${breakpoints.md} {
    width: 280px;
  }

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;
