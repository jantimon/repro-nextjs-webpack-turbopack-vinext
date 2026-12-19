import { useEffect, useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing, truncate } from "@example/theme";
import { Button, Dialog, TextField } from "@example/ui";
import { ShareTargets } from "./ShareTargets";

type ShareDialogProps = { onClose: () => void; url: string; title: string };

const COPIED_RESET_MS = 2500;

export default function ShareDialog({ onClose, url, title }: ShareDialogProps) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => setCopied(false), COPIED_RESET_MS);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopyFailed(false);
      setCopied(true);
    } catch {
      setCopyFailed(true);
    }
  };

  return (
    <Dialog open onClose={onClose} title="Share" size="sm">
      <Preview>
        <strong>{title}</strong>
        <span>{url}</span>
      </Preview>
      <CopyRow $copied={copied}>
        <TextField
          label="Link"
          hideLabel
          value={url}
          readOnly
          onFocus={(event) => event.target.select()}
          error={
            copyFailed ? "Copying did not work. Select the link and copy it by hand." : undefined
          }
        />
        <Button variant={copied ? "secondary" : "primary"} onClick={copyLink}>
          {copied ? "Copied" : "Copy link"}
        </Button>
      </CopyRow>
      <ShareTargets url={url} title={title} />
    </Dialog>
  );
}

const Preview = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xxs};
  margin-bottom: ${spacing.lg};
  padding: ${spacing.md};
  border-radius: ${radius.md};
  background: ${colors.surfaceRaised};

  & > strong {
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  & > span {
    ${truncate};
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }
`;

const CopyRow = styled.div<{ $copied: boolean }>`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: start;
  gap: ${spacing.sm};
  margin-bottom: ${spacing.xl};

  ${({ $copied }) =>
    $copied &&
    css`
      & input {
        border-color: ${colors.success};
      }
    `}
`;
