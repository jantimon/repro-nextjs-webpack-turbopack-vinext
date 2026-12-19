import { keyframes, styled } from "@yak/react";
import { breakpoints, colors, fontSize, spacing } from "@example/theme";

const promises = [
  "Free delivery from €50",
  "30 days to change your mind",
  "Advice in 12 stores",
] as const;

export function UspBar() {
  return (
    <Strip aria-label="Our promises">
      {promises.map((promise, index) => (
        <Item key={promise} $index={index}>
          {promise}
        </Item>
      ))}
    </Strip>
  );
}

const rotate = keyframes`
  0%, 5% { opacity: 0; transform: translateY(100%); }
  10%, 28% { opacity: 1; transform: translateY(0); }
  33%, 100% { opacity: 0; transform: translateY(-100%); }
`;

const Strip = styled.ul`
  position: relative;
  height: 28px;
  overflow: hidden;
  background: ${colors.primary};
  color: ${colors.textInverse};
  font-size: ${fontSize.xs};

  ${breakpoints.md} {
    display: flex;
    justify-content: center;
    gap: ${spacing.xxl};
  }
`;

const Item = styled.li<{ $index: number }>`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  opacity: 0;
  animation: ${rotate} 12s ${({ $index }) => `${$index * 4}s`} infinite;

  ${breakpoints.reducedMotion} {
    animation: none;
    opacity: ${({ $index }) => ($index === 0 ? 1 : 0)};
  }

  ${breakpoints.md} {
    position: static;
    opacity: 1;
    animation: none;
  }
`;
