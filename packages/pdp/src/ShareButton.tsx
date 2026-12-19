import { useEffect, useState } from "react";
import { css, styled } from "@yak/react";
import { LazyShareDialog } from "@example/shared";
import { colors, focusRing, fontSize, resetButton, spacing } from "@example/theme";
import { Icon } from "@example/ui";

type ShareButtonProps = { title: string; path: string };

export function ShareButton({ title, path }: ShareButtonProps) {
  const [shared, setShared] = useState(false);
  const [shareUrl, setShareUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!shared) {
      return;
    }
    const timer = window.setTimeout(() => setShared(false), 2000);
    return () => window.clearTimeout(timer);
  }, [shared]);

  async function share() {
    const url = new URL(path, window.location.origin).toString();
    if (navigator.share) {
      await navigator
        .share({ title, url })
        .then(() => setShared(true))
        .catch(() => undefined);
      return;
    }
    setShareUrl(url);
  }

  return (
    <>
      <Share type="button" onClick={() => void share()} $shared={shared}>
        <Icon name={shared ? "check" : "share"} size={18} />
        <span aria-live="polite">{shared ? "Shared" : "Share"}</span>
      </Share>
      {shareUrl && (
        <LazyShareDialog url={shareUrl} title={title} onClose={() => setShareUrl(null)} />
      )}
    </>
  );
}

const Share = styled.button<{ $shared: boolean }>`
  ${resetButton};
  ${focusRing};
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  color: ${colors.text};
  font-size: ${fontSize.sm};

  &:hover {
    color: ${colors.primary};
  }

  ${({ $shared }) =>
    $shared &&
    css`
      color: ${colors.success};
    `}
`;
