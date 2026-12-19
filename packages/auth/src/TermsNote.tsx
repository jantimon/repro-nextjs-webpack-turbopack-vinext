import { styled } from "@yak/react";
import { colors, fontSize, lineHeight } from "@example/theme";
import { TextLink } from "@example/ui";

type TermsNoteProps = { action?: string };

export function TermsNote({ action = "creating an account" }: TermsNoteProps) {
  return (
    <Note>
      By {action} you agree to our <TextLink href="/legal/terms">terms of sale</TextLink>. Read how
      we handle your data in our <TextLink href="/legal/privacy">privacy notice</TextLink>. You can
      delete your account at any time in your settings.
    </Note>
  );
}

const Note = styled.p`
  margin: 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  line-height: ${lineHeight.normal};
`;
