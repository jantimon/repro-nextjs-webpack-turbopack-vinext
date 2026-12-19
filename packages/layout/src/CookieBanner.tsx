import { useState } from "react";
import { keyframes, styled } from "@yak/react";
import { breakpoints, colors, fontSize, motion, shadow, spacing, zIndex } from "@example/theme";
import { Button, TextLink } from "@example/ui";
import { cookiePurposes, type CookieConsent } from "./chatContent";
import { LazyCookieSettingsDialog } from "./LazyCookieSettingsDialog";

type CookieBannerProps = { onClose: () => void; onSave: (consent: CookieConsent) => void };

function consentFor(accepted: boolean): CookieConsent {
  return Object.fromEntries(
    cookiePurposes.map((purpose) => [purpose.id, purpose.required || accepted]),
  ) as CookieConsent;
}

export default function CookieBanner({ onClose, onSave }: CookieBannerProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);

  function save(consent: CookieConsent) {
    onSave(consent);
    onClose();
  }

  return (
    <Banner role="region" aria-label="Cookie consent">
      <Text>
        <strong>Cookies at Cairnline</strong>
        <p>
          We use cookies to keep your cart, remember your country and, with your consent, to measure
          visits and show you our offers elsewhere. Read more in our{" "}
          <TextLink href="/legal/cookies">cookie policy</TextLink>.
        </p>
      </Text>
      <Button variant="ghost" onClick={() => setSettingsOpen(true)}>
        Settings
      </Button>
      <Button variant="secondary" onClick={() => save(consentFor(false))}>
        Only necessary
      </Button>
      <Button onClick={() => save(consentFor(true))}>Accept all</Button>
      {settingsOpen && (
        <LazyCookieSettingsDialog
          initialConsent={consentFor(false)}
          onSave={save}
          onClose={() => setSettingsOpen(false)}
        />
      )}
    </Banner>
  );
}

const slideUp = keyframes`
  from {
    transform: translateY(100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;

const Banner = styled.div`
  position: fixed;
  inset: auto 0 0;
  z-index: ${zIndex.overlay};
  display: grid;
  gap: ${spacing.sm};
  padding: ${spacing.lg};
  border-top: 1px solid ${colors.border};
  background: ${colors.surface};
  box-shadow: ${shadow.lg};
  animation: ${slideUp} ${motion.slow};

  ${breakpoints.md} {
    grid-template-columns: minmax(0, 1fr) repeat(3, auto);
    align-items: center;
    gap: ${spacing.md};
    padding: ${spacing.lg} ${spacing.xxl};
  }

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;

const Text = styled.div`
  display: grid;
  gap: ${spacing.xxs};
  color: ${colors.text};

  p {
    margin: 0;
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }
`;
