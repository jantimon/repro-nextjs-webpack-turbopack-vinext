import { useState } from "react";
import { styled } from "@yak/react";
import { colors, fontSize, spacing, visuallyHidden } from "@example/theme";
import { Button, Divider } from "@example/ui";

const messages = {
  passkey: "Confirm the sign-in on your device.",
  link: "Check your inbox. The link is valid for 15 minutes.",
} as const;

export function SocialSignIn() {
  const [requested, setRequested] = useState<keyof typeof messages | null>(null);

  return (
    <Wrapper aria-labelledby="other-sign-in">
      <Title id="other-sign-in">Other ways to sign in</Title>
      <Divider label="or" />
      <Button variant="secondary" fullWidth onClick={() => setRequested("passkey")}>
        Continue with a passkey
      </Button>
      <Button variant="ghost" fullWidth onClick={() => setRequested("link")}>
        Email me a sign-in link
      </Button>
      <p role="status">{requested && messages[requested]}</p>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: grid;
  gap: ${spacing.sm};

  p {
    margin: 0;
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
    text-align: center;
  }
`;

const Title = styled.h2`
  ${visuallyHidden};
`;
