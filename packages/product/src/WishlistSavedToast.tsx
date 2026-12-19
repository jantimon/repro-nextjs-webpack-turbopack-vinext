import { keyframes, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  fontSize,
  motion,
  radius,
  shadow,
  spacing,
  zIndex,
} from "@example/theme";
import { TextLink, Toast } from "@example/ui";

type WishlistSavedToastProps = { onClose: () => void; onUndo: () => void; savedCount: number };

export default function WishlistSavedToast({
  onClose,
  onUndo,
  savedCount,
}: WishlistSavedToastProps) {
  return (
    <>
      <Toast
        message="Saved to your wishlist"
        action={{ label: "Undo", onClick: onUndo }}
        onClose={onClose}
      />
      <ListLink>
        <TextLink href="/wishlist" withArrow>
          View wishlist ({savedCount})
        </TextLink>
      </ListLink>
    </>
  );
}

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
`;

const ListLink = styled.div`
  position: fixed;
  bottom: calc(${spacing.lg} + 56px);
  left: 50%;
  z-index: ${zIndex.toast};
  padding: ${spacing.xs} ${spacing.md};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  box-shadow: ${shadow.md};
  font-size: ${fontSize.sm};
  translate: -50% 0;
  animation: ${fadeIn} ${motion.slow};

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;
