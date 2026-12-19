import { keyframes, styled } from "@yak/react";
import { breakpoints, colors, radius as radii } from "@example/theme";

type SkeletonProps = { width?: string; height: string; radius?: "sm" | "md" | "pill" };

export function Skeleton({ width = "100%", height, radius = "sm" }: SkeletonProps) {
  return <Block aria-hidden="true" $width={width} $height={height} $radius={radius} />;
}

const shimmer = keyframes`
  from {
    background-position: 100% 0;
  }
  to {
    background-position: -100% 0;
  }
`;

const Block = styled.span<{ $width: string; $height: string; $radius: "sm" | "md" | "pill" }>`
  display: block;
  width: ${({ $width }) => $width};
  height: ${({ $height }) => $height};
  border-radius: ${({ $radius }) => radii[$radius]};
  background: linear-gradient(
    90deg,
    ${colors.surfaceRaised} 25%,
    ${colors.border} 50%,
    ${colors.surfaceRaised} 75%
  );
  background-size: 200% 100%;
  animation: ${shimmer} 1.4s linear infinite;

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;
