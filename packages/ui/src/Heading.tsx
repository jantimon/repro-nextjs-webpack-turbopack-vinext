import type { ReactNode } from "react";
import { css, styled } from "@yak/react";
import { breakpoints, fontSize, fontWeight, lineHeight } from "@example/theme";

type Level = 1 | 2 | 3 | 4;
type Size = "sm" | "md" | "lg" | "xl";

type HeadingProps = {
  level: Level;
  size?: Size;
  children: ReactNode;
  id?: string;
};

const defaultSize: Record<Level, Size> = { 1: "xl", 2: "lg", 3: "md", 4: "sm" };

export function Heading({ level, size, children, id }: HeadingProps) {
  return (
    <Title level={level} id={id} $size={size ?? defaultSize[level]}>
      {children}
    </Title>
  );
}

type HeadingTagProps = { level: Level; id?: string; className?: string; children: ReactNode };

function HeadingTag({ level, ...rest }: HeadingTagProps) {
  const Tag = `h${level}` as const;
  return <Tag {...rest} />;
}

const sizes: Record<Size, { base: string; wide: string }> = {
  sm: { base: fontSize.md, wide: fontSize.lg },
  md: { base: fontSize.lg, wide: fontSize.xl },
  lg: { base: fontSize.xl, wide: fontSize.xxl },
  xl: { base: fontSize.xxl, wide: fontSize.display },
};

const Title = styled(HeadingTag)<{ $size: Size }>`
  margin: 0;
  font-size: ${({ $size }) => sizes[$size].base};
  font-weight: ${fontWeight.bold};
  line-height: ${lineHeight.tight};

  ${({ $size }) =>
    $size === "xl" &&
    css`
      letter-spacing: -0.01em;
    `}

  ${breakpoints.md} {
    font-size: ${({ $size }) => sizes[$size].wide};
  }
`;
