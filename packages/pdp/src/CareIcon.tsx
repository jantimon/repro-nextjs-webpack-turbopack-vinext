import { styled } from "@yak/react";
import { colors, fontWeight } from "@example/theme";
import type { CareSymbol } from "./productDetails";

const TUB = "M3 8h18l-2 11H5L3 8Zm0 0c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0";
const CROSS = "M4 4l16 16M20 4 4 20";

const shapes: Record<CareSymbol, string[]> = {
  wash30: [TUB],
  handWash: [TUB, "M10 4c0 2 2 2 2 4m2-4c0 2 2 2 2 4"],
  noBleach: ["M12 4 21 20H3L12 4Z", CROSS],
  noTumbleDry: ["M4 4h16v16H4z", "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z", CROSS],
  noIron: ["M4 17h16l-2-7H9c-3 0-5 3-5 7Z", CROSS],
  airDry: ["M4 4h16v16H4z", "M8 8v8m4-8v8m4-8v8"],
};

export function CareIcon({ symbol }: { symbol: CareSymbol }) {
  return (
    <Svg viewBox="0 0 24 24" width={28} height={28} aria-hidden>
      {shapes[symbol].map((path) => (
        <path key={path} d={path} />
      ))}
      {symbol === "wash30" && (
        <text x="12" y="17" textAnchor="middle">
          30
        </text>
      )}
    </Svg>
  );
}

const Svg = styled.svg`
  flex-shrink: 0;
  fill: none;
  stroke: ${colors.text};
  stroke-width: 1.5;
  stroke-linejoin: round;

  & > text {
    fill: ${colors.text};
    stroke: none;
    font-size: 7px;
    font-weight: ${fontWeight.bold};
  }
`;
