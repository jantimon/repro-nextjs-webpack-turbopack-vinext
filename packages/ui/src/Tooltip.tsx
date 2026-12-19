import { useId, useState, type ReactNode } from "react";
import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  lineHeight,
  radius,
  shadow,
  spacing,
  zIndex,
} from "@example/theme";

type TooltipProps = { content: ReactNode; children: ReactNode; placement?: "top" | "bottom" };

export function Tooltip({ content, children, placement = "top" }: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const tooltipId = useId();

  return (
    <Anchor
      tabIndex={0}
      aria-describedby={tooltipId}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setVisible(false);
        }
      }}
    >
      {children}
      <Bubble id={tooltipId} role="tooltip" hidden={!visible} data-placement={placement}>
        {content}
      </Bubble>
    </Anchor>
  );
}

const Anchor = styled.span`
  ${focusRing};
  position: relative;
  display: inline-flex;
  align-items: center;
  border-radius: ${radius.sm};
  cursor: help;
`;

const Bubble = styled.span`
  position: absolute;
  left: 50%;
  z-index: ${zIndex.dropdown};
  width: max-content;
  max-width: 220px;
  padding: ${spacing.sm} ${spacing.md};
  border-radius: ${radius.sm};
  background: ${colors.text};
  box-shadow: ${shadow.md};
  color: ${colors.textInverse};
  font-size: ${fontSize.xs};
  line-height: ${lineHeight.normal};
  transform: translateX(-50%);
  pointer-events: none;

  &[data-placement="top"] {
    bottom: calc(100% + ${spacing.sm});
  }

  &[data-placement="bottom"] {
    top: calc(100% + ${spacing.sm});
  }

  &[hidden] {
    display: none;
  }

  ${breakpoints.md} {
    max-width: 280px;
    font-size: ${fontSize.sm};
  }
`;
