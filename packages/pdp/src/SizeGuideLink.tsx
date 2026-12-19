import { useState } from "react";
import { css, styled } from "@yak/react";
import { colors, focusRing, fontSize, resetButton } from "@example/theme";
import { LazySizeGuideDialog } from "./LazySizeGuideDialog";
import type { SizeChart } from "./productDetails";

export function SizeGuideLink({ chart }: { chart: SizeChart }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <LinkButton type="button" aria-haspopup="dialog" $open={open} onClick={() => setOpen(true)}>
        Size guide
      </LinkButton>
      {open && <LazySizeGuideDialog chart={chart} onClose={() => setOpen(false)} />}
    </>
  );
}

const LinkButton = styled.button<{ $open: boolean }>`
  ${resetButton};
  ${focusRing};
  flex-shrink: 0;
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  text-decoration: underline;
  text-underline-offset: 3px;

  &:hover {
    color: ${colors.primaryHover};
  }

  ${({ $open }) =>
    $open &&
    css`
      color: ${colors.primaryHover};
      text-decoration-thickness: 2px;
    `}
`;
