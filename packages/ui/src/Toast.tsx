import { useEffect } from "react";
import { keyframes, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  motion,
  radius,
  shadow,
  spacing,
  zIndex,
} from "@example/theme";

const AUTO_CLOSE_MS = 5000;

type ToastProps = {
  message: string;
  action?: { label: string; onClick: () => void };
  onClose: () => void;
};

export function Toast({ message, action, onClose }: ToastProps) {
  useEffect(() => {
    const timer = window.setTimeout(onClose, AUTO_CLOSE_MS);
    return () => window.clearTimeout(timer);
  }, [message, onClose]);

  return (
    <Bar role="status" aria-live="polite">
      <span>{message}</span>
      {action && (
        <ActionButton
          type="button"
          onClick={() => {
            action.onClick();
            onClose();
          }}
        >
          {action.label}
        </ActionButton>
      )}
    </Bar>
  );
}

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(100%);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Bar = styled.div`
  position: fixed;
  right: ${spacing.lg};
  bottom: ${spacing.lg};
  left: ${spacing.lg};
  z-index: ${zIndex.toast};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.lg};
  padding: ${spacing.md} ${spacing.lg};
  border-radius: ${radius.md};
  background: ${colors.text};
  box-shadow: ${shadow.lg};
  color: ${colors.textInverse};
  font-size: ${fontSize.sm};
  animation: ${slideUp} ${motion.slow};

  ${breakpoints.md} {
    right: auto;
    left: 50%;
    min-width: 360px;
    translate: -50% 0;
  }

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;

const ActionButton = styled.button`
  flex-shrink: 0;
  padding: 0;
  border: 0;
  background: none;
  color: ${colors.accent};
  font: inherit;
  font-weight: ${fontWeight.bold};
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;
