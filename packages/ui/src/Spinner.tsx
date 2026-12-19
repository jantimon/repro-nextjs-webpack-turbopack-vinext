import { keyframes, styled } from "@yak/react";
import { breakpoints } from "@example/theme";

type SpinnerProps = { size?: number; label?: string };

export function Spinner({ size = 20, label = "Loading" }: SpinnerProps) {
  return <Ring role="status" aria-label={label} $size={size} />;
}

const rotate = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const Ring = styled.span<{ $size: number }>`
  display: inline-block;
  flex-shrink: 0;
  width: ${({ $size }) => `${$size}px`};
  height: ${({ $size }) => `${$size}px`};
  border: ${({ $size }) => ($size > 24 ? "3px" : "2px")} solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: ${rotate} 0.7s linear infinite;

  ${breakpoints.reducedMotion} {
    animation-duration: 2s;
  }
`;
