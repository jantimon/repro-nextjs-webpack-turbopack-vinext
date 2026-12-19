import { styled } from "@yak/react";
import {
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  shadow,
  spacing,
  visuallyHidden,
  zIndex,
} from "@example/theme";

type SkipLinkProps = {
  targetId: string;
  label?: string;
};

export function SkipLink({ targetId, label = "Skip to content" }: SkipLinkProps) {
  return <Anchor href={`#${targetId}`}>{label}</Anchor>;
}

const Anchor = styled.a`
  ${visuallyHidden};
  ${focusRing};

  &:focus {
    position: fixed;
    top: ${spacing.sm};
    left: ${spacing.sm};
    z-index: ${zIndex.toast};
    width: auto;
    height: auto;
    padding: ${spacing.sm} ${spacing.lg};
    clip-path: none;
    border-radius: ${radius.pill};
    background: ${colors.surface};
    box-shadow: ${shadow.md};
    color: ${colors.primary};
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.bold};
  }
`;
