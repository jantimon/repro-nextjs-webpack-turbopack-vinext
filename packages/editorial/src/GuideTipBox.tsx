import type { ReactNode } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing, surface } from "@example/theme";
import { Icon } from "@example/ui";

type Tone = "tip" | "warning";

type GuideTipBoxProps = { title: string; tone?: Tone; children: ReactNode };

export function GuideTipBox({ title, tone = "tip", children }: GuideTipBoxProps) {
  return (
    <Box $tone={tone} role="note">
      <Icon name={tone === "warning" ? "info" : "check"} />
      <div>
        <Title>{title}</Title>
        <p>{children}</p>
      </div>
    </Box>
  );
}

const Box = styled.aside<{ $tone: Tone }>`
  ${surface};
  display: flex;
  gap: ${spacing.md};
  padding: ${spacing.lg};
  border-left: 4px solid ${colors.success};
  border-radius: ${radius.md};
  background: ${colors.successSubtle};
  color: ${colors.text};
  font-size: ${fontSize.sm};

  & > svg {
    color: ${colors.success};
  }

  ${({ $tone }) =>
    $tone === "warning" &&
    css`
      border-left-color: ${colors.warning};
      background: ${colors.warningSubtle};

      & > svg {
        color: ${colors.warning};
      }
    `}
`;

const Title = styled.strong`
  display: block;
  margin-bottom: ${spacing.xs};
  font-weight: ${fontWeight.bold};
`;
