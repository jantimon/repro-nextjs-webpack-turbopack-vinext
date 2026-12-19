import type { ReactNode } from "react";
import { styled } from "@yak/react";
import { colors, focusRing, fontSize, lineHeight } from "@example/theme";

type Size = "xs" | "sm" | "md";
type Tone = "default" | "muted" | "success" | "danger";

type TextProps = {
  as?: "p" | "span";
  size?: Size;
  tone?: Tone;
  children: ReactNode;
};

const toneColors: Record<Tone, string> = {
  default: colors.text,
  muted: colors.textMuted,
  success: colors.success,
  danger: colors.danger,
};

export function Text({ as = "p", size = "md", tone = "default", children }: TextProps) {
  return (
    <Body tag={as} $size={size} $tone={tone}>
      {children}
    </Body>
  );
}

type TextTagProps = { tag: "p" | "span"; className?: string; children: ReactNode };

function TextTag({ tag, ...rest }: TextTagProps) {
  return tag === "span" ? <span {...rest} /> : <p {...rest} />;
}

const Body = styled(TextTag)<{ $size: Size; $tone: Tone }>`
  margin: 0;
  color: ${({ $tone }) => toneColors[$tone]};
  font-size: ${({ $size }) => fontSize[$size]};
  line-height: ${lineHeight.normal};

  & a {
    ${focusRing};
    color: inherit;
    text-decoration: underline;
  }
`;
