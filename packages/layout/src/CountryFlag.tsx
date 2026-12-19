import { styled } from "@yak/react";
import { fontWeight, radius } from "@example/theme";
import type { Country } from "./chatContent";

type CountryFlagProps = { code: Country["code"]; size?: "sm" | "md" };

const dimensions = {
  sm: { width: "24px", height: "16px", fontSize: "9px" },
  md: { width: "32px", height: "22px", fontSize: "11px" },
} as const;

export function CountryFlag({ code, size = "md" }: CountryFlagProps) {
  return (
    <Mark aria-hidden $size={size}>
      {code.toUpperCase()}
    </Mark>
  );
}

const Mark = styled.span<{ $size: "sm" | "md" }>`
  display: inline-grid;
  place-items: center;
  flex-shrink: 0;
  width: ${({ $size }) => dimensions[$size].width};
  height: ${({ $size }) => dimensions[$size].height};
  border: 1px solid currentColor;
  border-radius: ${radius.sm};
  font-size: ${({ $size }) => dimensions[$size].fontSize};
  font-weight: ${fontWeight.bold};
  letter-spacing: 0.04em;
  line-height: 1;
`;
