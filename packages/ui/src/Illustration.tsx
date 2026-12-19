import { css, styled } from "@yak/react";
import { colors } from "@example/theme";

type IllustrationName = "tent" | "bag" | "compass";

const drawings: Record<IllustrationName, { fill: string; line: string }> = {
  tent: {
    fill: "M14 50 32 16l18 34Z",
    line: "M8 50h48M32 16l-18 34M32 16l18 34M32 16v34M26 50l6-12 6 12M28 10l4 6 4-6",
  },
  bag: {
    fill: "M14 22h36l-3 30H17Z",
    line: "M14 22h36l-3 30H17ZM24 22v-4a8 8 0 0 1 16 0v4M26 36h12",
  },
  compass: {
    fill: "M32 8a24 24 0 1 0 0 48 24 24 0 0 0 0-48Z",
    line: "M32 8a24 24 0 1 0 0 48 24 24 0 0 0 0-48ZM40 24l-5 11-11 5 5-11ZM32 12v3M32 49v3M12 32h3M49 32h3",
  },
};

export function Illustration({ name, size = 120 }: { name: IllustrationName; size?: number }) {
  const drawing = drawings[name];
  return (
    <Svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" $muted={name === "bag"}>
      <path d={drawing.fill} />
      <path d={drawing.line} />
    </Svg>
  );
}

const Svg = styled.svg<{ $muted: boolean }>`
  flex-shrink: 0;
  stroke-linecap: round;
  stroke-linejoin: round;

  & > path:first-child {
    fill: ${({ $muted }) => ($muted ? colors.surfaceRaised : colors.primarySubtle)};
    stroke: none;
  }

  & > path:last-child {
    fill: none;
    stroke: ${colors.primary};
    stroke-width: 1.75;
  }

  ${({ $muted }) =>
    $muted &&
    css`
      & > path:last-child {
        stroke: ${colors.textMuted};
        stroke-dasharray: 3 3;
      }
    `}
`;
