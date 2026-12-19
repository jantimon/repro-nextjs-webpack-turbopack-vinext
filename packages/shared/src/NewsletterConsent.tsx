import { useState } from "react";
import { styled } from "@yak/react";
import { colors, fontSize } from "@example/theme";
import { Checkbox, Dialog } from "@example/ui";

type NewsletterConsentProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function NewsletterConsent({ checked, onChange }: NewsletterConsentProps) {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <div>
      <Checkbox
        label="Send me trip ideas, new gear and offers. I can unsubscribe at any time."
        checked={checked}
        onChange={onChange}
      />
      <PrivacyLink type="button" onClick={() => setPrivacyOpen(true)}>
        How we use your email address
      </PrivacyLink>
      <Dialog
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
        title="Your privacy"
        size="sm"
      >
        <p>
          We use your email address only for the newsletter. We never sell it, and every email has a
          link to unsubscribe. We count opens and clicks to learn which topics you like.
        </p>
      </Dialog>
    </div>
  );
}

const PrivacyLink = styled.button`
  border: 0;
  padding: 0;
  background: none;
  color: ${colors.primary};
  font-size: ${fontSize.xs};
  text-decoration: underline;
  cursor: pointer;
`;
