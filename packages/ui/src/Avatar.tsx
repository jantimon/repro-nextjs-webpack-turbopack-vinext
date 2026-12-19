import { css, styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius } from "@example/theme";

type AvatarProps = { name: string; size?: "sm" | "md" };

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

export function Avatar({ name, size = "md" }: AvatarProps) {
  return (
    <Circle role="img" aria-label={name} $size={size}>
      {initialsOf(name)}
    </Circle>
  );
}

const Circle = styled.span<{ $size: "sm" | "md" }>`
  display: inline-grid;
  place-items: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: ${radius.pill};
  background: ${colors.primarySubtle};
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};

  ${({ $size }) =>
    $size === "sm" &&
    css`
      width: 28px;
      height: 28px;
      font-size: ${fontSize.xs};
    `}
`;
