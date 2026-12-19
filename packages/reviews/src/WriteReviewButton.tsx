import { useState } from "react";
import { css, styled } from "@yak/react";
import {
  colors,
  focusRing,
  fontSize,
  fontWeight,
  motion,
  radius,
  resetButton,
  spacing,
} from "@example/theme";
import { LazyWriteReviewDialog } from "./LazyWriteReviewDialog";

export function WriteReviewButton({ productSlug }: { productSlug: string }) {
  const [open, setOpen] = useState(false);

  return (
    <Wrapper>
      <Trigger type="button" aria-haspopup="dialog" $open={open} onClick={() => setOpen(true)}>
        Write a review
      </Trigger>
      <p>Reviews go online after a short check by our team.</p>
      {open && <LazyWriteReviewDialog productSlug={productSlug} onClose={() => setOpen(false)} />}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
  margin-top: ${spacing.lg};

  & > p {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
    text-align: center;
  }
`;

const Trigger = styled.button<{ $open: boolean }>`
  ${resetButton};
  ${focusRing};
  width: 100%;
  padding: ${spacing.sm} ${spacing.lg};
  border: 1px solid ${colors.borderStrong};
  border-radius: ${radius.md};
  background: ${({ $open }) => ($open ? colors.surfaceRaised : colors.surface)};
  font-weight: ${fontWeight.medium};
  transition: border-color ${motion.fast};

  &:hover {
    border-color: ${colors.text};
  }

  ${({ $open }) =>
    $open &&
    css`
      border-color: ${colors.primary};
    `}
`;
