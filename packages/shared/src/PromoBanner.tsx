import { useState } from "react";
import { css, styled } from "@yak/react";
import { useLocalStorage } from "@example/data";
import { colors, fontSize, motion, spacing } from "@example/theme";
import { Button, Icon, Text } from "@example/ui";
import { LazyPromoTermsDialog } from "./LazyPromoTermsDialog";

const PROMO_ID = "winter-layers";

export function PromoBanner() {
  const [dismissedId, setDismissedId] = useLocalStorage<string | null>("dismissed-promo", null);
  const [closing, setClosing] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  if (dismissedId === PROMO_ID) {
    return null;
  }

  return (
    <Strip $closing={closing} onTransitionEnd={() => closing && setDismissedId(PROMO_ID)}>
      <Text as="p" size="sm">
        Winter layers week: 15% off fleece and down jackets until Sunday.
      </Text>
      <Button variant="ghost" size="sm" onClick={() => setTermsOpen(true)}>
        Conditions
      </Button>
      <CloseButton type="button" aria-label="Hide offer" onClick={() => setClosing(true)}>
        <Icon name="close" size={16} />
      </CloseButton>
      {termsOpen && <LazyPromoTermsDialog onClose={() => setTermsOpen(false)} />}
    </Strip>
  );
}

const Strip = styled.div<{ $closing: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${spacing.md};
  padding: ${spacing.sm} ${spacing.lg};
  background: ${colors.accentSubtle};
  color: ${colors.text};
  text-align: center;
  transition: opacity ${motion.normal};

  ${({ $closing }) =>
    $closing &&
    css`
      opacity: 0;
    `}
`;

const CloseButton = styled.button`
  display: grid;
  place-items: center;
  padding: ${spacing.xs};
  border: 0;
  background: none;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  cursor: pointer;
`;
