import { styled } from "@yak/react";
import { breakpoints, fontSize, spacing } from "@example/theme";
import { Dialog, TextLink } from "@example/ui";
import { SignInForm } from "./SignInForm";
import { SocialSignIn } from "./SocialSignIn";

type LoginDialogProps = { onClose: () => void };

export default function LoginDialog({ onClose }: LoginDialogProps) {
  return (
    <Dialog open onClose={onClose} title="Sign in" size="sm">
      <Body>
        <p>Sign in to see your orders, collect club points and check out faster.</p>
        <SignInForm onSignedIn={onClose} />
        <SocialSignIn />
        <Register>
          <p>New to Cairnline?</p>
          <TextLink href="/account/register" withArrow>
            Create an account
          </TextLink>
        </Register>
      </Body>
    </Dialog>
  );
}

const Body = styled.div`
  display: grid;
  gap: ${spacing.lg};

  > p {
    margin: 0;
    font-size: ${fontSize.sm};
  }

  ${breakpoints.md} {
    gap: ${spacing.xl};
    padding-inline: ${spacing.sm};
  }
`;

const Register = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${spacing.xs};
  padding-top: ${spacing.md};
  font-size: ${fontSize.sm};

  p {
    margin: 0;
  }

  ${breakpoints.md} {
    padding-top: ${spacing.lg};
  }
`;
