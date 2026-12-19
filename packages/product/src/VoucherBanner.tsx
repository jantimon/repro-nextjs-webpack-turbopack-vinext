import { useEffect, useState } from "react";
import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  radius,
  spacing,
  truncate,
} from "@example/theme";
import { Button } from "@example/ui";

type VoucherBannerProps = { code: string; text: string };

type CopyState = "idle" | "copied" | "failed";

const RESET_AFTER_MS = 2500;

export function VoucherBanner({ code, text }: VoucherBannerProps) {
  const [copyState, setCopyState] = useState<CopyState>("idle");

  useEffect(() => {
    if (copyState === "idle") {
      return;
    }
    const timer = window.setTimeout(() => setCopyState("idle"), RESET_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  return (
    <Banner aria-label="Voucher">
      <p>{text}</p>
      <Code>{code}</Code>
      <Button variant="secondary" size="sm" onClick={() => void copyCode()}>
        {copyState === "copied" ? "Copied" : "Copy code"}
      </Button>
      <span role="status">
        {copyState === "failed" ? "Copying did not work. Select the code and copy it." : ""}
      </span>
    </Banner>
  );
}

const Banner = styled.aside`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.md};
  padding: ${spacing.lg};
  border-radius: ${radius.md};
  background: ${colors.accentSubtle};
  color: ${colors.text};
  font-size: ${fontSize.sm};

  ${breakpoints.md} {
    flex-direction: row;
    align-items: center;
    padding: ${spacing.lg} ${spacing.xl};
    font-size: ${fontSize.md};
  }
`;

const Code = styled.code`
  ${truncate};
  max-width: 100%;
  padding: ${spacing.xs} ${spacing.md};
  border: 2px dashed ${colors.accent};
  border-radius: ${radius.sm};
  background: ${colors.surface};
  color: ${colors.accent};
  font-weight: ${fontWeight.bold};
  letter-spacing: 0.08em;
  user-select: all;
`;
