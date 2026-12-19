import type { ReactNode } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, fontWeight, lineHeight, radius, spacing } from "@example/theme";
import { Icon, type IconName } from "./Icon";

type Tone = "info" | "success" | "warning" | "danger";

type NoticeProps = {
  tone?: Tone;
  title?: string;
  children: ReactNode;
};

const toneIcons: Record<Tone, IconName> = {
  info: "info",
  success: "check",
  warning: "info",
  danger: "close",
};

const toneColors: Record<Tone, { background: string; accent: string }> = {
  info: { background: colors.primarySubtle, accent: colors.primary },
  success: { background: colors.successSubtle, accent: colors.success },
  warning: { background: colors.warningSubtle, accent: colors.warning },
  danger: { background: colors.dangerSubtle, accent: colors.danger },
};

export function Notice({ tone = "info", title, children }: NoticeProps) {
  const urgent = tone === "warning" || tone === "danger";
  return (
    <Box role={urgent ? "alert" : "status"} $tone={tone}>
      <Icon name={toneIcons[tone]} size={18} />
      <Content>
        {title && <strong>{title}</strong>}
        <div>{children}</div>
      </Content>
    </Box>
  );
}

const Box = styled.div<{ $tone: Tone }>`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.sm};
  padding: ${spacing.md};
  border-radius: ${radius.md};
  background: ${({ $tone }) => toneColors[$tone].background};
  color: ${colors.text};

  & > svg {
    margin-top: 2px;
    color: ${({ $tone }) => toneColors[$tone].accent};
  }

  ${({ $tone }) =>
    $tone === "danger" &&
    css`
      border-left: 3px solid ${colors.danger};
    `}
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xxs};
  font-size: ${fontSize.sm};
  line-height: ${lineHeight.normal};

  & > strong {
    font-weight: ${fontWeight.bold};
  }
`;
