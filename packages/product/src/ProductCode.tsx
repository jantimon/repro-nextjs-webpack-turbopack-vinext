import { useEffect, useState } from "react";
import { css, styled } from "@yak/react";
import { colors, focusRing, fontSize, radius, resetButton, spacing } from "@example/theme";

const RESET_AFTER_MS = 2000;

type ProductCodeProps = { code: string };

export function ProductCode({ code }: ProductCodeProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timeout = window.setTimeout(() => setCopied(false), RESET_AFTER_MS);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  async function copyCode() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
  }

  return (
    <Code
      type="button"
      $copied={copied}
      onClick={copyCode}
      aria-label={copied ? `Item number ${code} copied` : `Copy item number ${code}`}
    >
      Item no. <span>{code}</span> {copied ? "✓" : "⧉"}
    </Code>
  );
}

const Code = styled.button<{ $copied: boolean }>`
  ${resetButton};
  ${focusRing};
  display: inline-flex;
  gap: ${spacing.xs};
  padding: ${spacing.xxs} ${spacing.xs};
  border-radius: ${radius.sm};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};

  & > span {
    font-family: ui-monospace, monospace;
  }

  &:hover {
    background: ${colors.surfaceRaised};
  }

  ${({ $copied }) =>
    $copied &&
    css`
      background: ${colors.successSubtle};
      color: ${colors.success};
    `}
`;
