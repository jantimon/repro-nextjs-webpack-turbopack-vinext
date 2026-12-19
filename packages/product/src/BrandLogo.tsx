import { styled } from "@yak/react";
import { fontSize, fontWeight } from "@example/theme";

type BrandLogoProps = { brand: string; size?: "sm" | "md" };

type WordMark = {
  family: string;
  weight: string;
  tracking: string;
  uppercase: boolean;
};

const wordMarks: Record<string, WordMark> = {
  Tarnwick: {
    family: "Georgia, serif",
    weight: fontWeight.bold,
    tracking: "0.08em",
    uppercase: true,
  },
  "Sorrel Peak": {
    family: "inherit",
    weight: fontWeight.bold,
    tracking: "-0.02em",
    uppercase: false,
  },
  Brackfell: { family: "inherit", weight: fontWeight.medium, tracking: "0.2em", uppercase: true },
  Hollin: { family: "Georgia, serif", weight: fontWeight.regular, tracking: "0", uppercase: false },
  Ollvan: { family: "inherit", weight: fontWeight.bold, tracking: "0.02em", uppercase: false },
};

const fallbackMark: WordMark = {
  family: "inherit",
  weight: fontWeight.bold,
  tracking: "0",
  uppercase: false,
};

export function BrandLogo({ brand, size = "md" }: BrandLogoProps) {
  return (
    <Mark $mark={wordMarks[brand] ?? fallbackMark} $size={size}>
      {brand}
    </Mark>
  );
}

const Mark = styled.span<{ $mark: WordMark; $size: "sm" | "md" }>`
  display: inline-block;
  font-family: ${({ $mark }) => $mark.family};
  font-size: ${({ $size }) => ($size === "sm" ? fontSize.sm : fontSize.xl)};
  font-weight: ${({ $mark }) => $mark.weight};
  letter-spacing: ${({ $mark }) => $mark.tracking};
  text-transform: ${({ $mark }) => ($mark.uppercase ? "uppercase" : "none")};
  white-space: nowrap;
`;
