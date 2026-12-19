import { styled } from "@yak/react";
import { useLocalStorage } from "@example/data";
import { colors, fontSize, spacing } from "@example/theme";
import { LinkButton, Notice } from "@example/ui";

export function SignInToSync() {
  const [firstName] = useLocalStorage<string | null>("account-first-name", null);

  if (firstName !== null) {
    return null;
  }

  return (
    <Wrapper>
      <Notice title="Your list is only saved on this device">
        Sign in to see your wishlist on your phone, laptop and in the store app.
      </Notice>
      <LinkButton href="/account/sign-in" variant="secondary">
        Sign in
      </LinkButton>
      <small>No account yet? It takes a minute and is free.</small>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: grid;
  justify-items: start;
  gap: ${spacing.sm};
  margin-block: ${spacing.lg};

  small {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }
`;
