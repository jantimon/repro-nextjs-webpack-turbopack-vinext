import { useState } from "react";
import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontWeight,
  radius,
  shadow,
  spacing,
  zIndex,
} from "@example/theme";
import { Icon } from "@example/ui";
import { LazyChatPanel } from "./LazyChatPanel";

export function ChatButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {!open && (
        <Floating type="button" aria-haspopup="dialog" onClick={() => setOpen(true)}>
          <Icon name="chat" />
          <span>Chat with an advisor</span>
        </Floating>
      )}
      {open && <LazyChatPanel onClose={() => setOpen(false)} />}
    </>
  );
}

const Floating = styled.button`
  ${focusRing};
  position: fixed;
  right: ${spacing.lg};
  bottom: 72px;
  z-index: ${zIndex.sticky};
  display: inline-flex;
  align-items: center;
  gap: ${spacing.sm};
  padding: ${spacing.md};
  border: 0;
  border-radius: ${radius.pill};
  background: ${colors.primary};
  box-shadow: ${shadow.md};
  color: ${colors.textInverse};
  font: inherit;
  font-weight: ${fontWeight.medium};
  cursor: pointer;

  svg {
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
  }

  span {
    display: none;
  }

  &:hover {
    background: ${colors.primaryHover};
  }

  ${breakpoints.md} {
    bottom: ${spacing.lg};
    padding: ${spacing.sm} ${spacing.lg};

    span {
      display: inline;
    }
  }
`;
