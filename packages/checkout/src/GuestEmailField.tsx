import { useState } from "react";
import { styled } from "@yak/react";
import { colors, fontSize, spacing, surface } from "@example/theme";
import { TextField, TextLink } from "@example/ui";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function GuestEmailField() {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const invalid = touched && !emailPattern.test(email);

  return (
    <Box>
      <TextField
        label="Email address"
        type="email"
        autoComplete="email"
        required
        value={email}
        hint="We send your order confirmation and delivery updates here."
        error={invalid ? "Please enter a valid email address, e.g. name@example.com." : undefined}
        onChange={(event) => setEmail(event.target.value)}
        onBlur={() => setTouched(true)}
      />
      <p>
        Ordered with us before? <TextLink href="/account/sign-in">Sign in</TextLink> to use your
        saved addresses.
      </p>
    </Box>
  );
}

const Box = styled.div`
  ${surface};
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  padding: ${spacing.lg};

  & > p {
    margin: 0;
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }
`;
