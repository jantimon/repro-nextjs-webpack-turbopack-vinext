import { useState } from "react";
import { styled } from "@yak/react";
import { LazyLoginDialog } from "@example/auth";
import { useLocalStorage } from "@example/data";
import {
  breakpoints,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  resetButton,
  spacing,
} from "@example/theme";
import { Icon } from "@example/ui";
import { LazyAccountMenu } from "./LazyAccountMenu";

export function AccountButton() {
  const [firstName, setFirstName] = useLocalStorage<string | null>("account-first-name", null);
  const [open, setOpen] = useState(false);
  const signedIn = firstName !== null;

  return (
    <>
      {!(open && signedIn) && (
        <AccountToggle
          type="button"
          aria-label={signedIn ? `Account of ${firstName}` : "Sign in"}
          aria-haspopup="dialog"
          aria-expanded={open}
          $signedIn={signedIn}
          onClick={() => setOpen(true)}
        >
          <Icon name="user" />
          <Label>{signedIn ? `Hi ${firstName}` : "Sign in"}</Label>
        </AccountToggle>
      )}
      {open && !signedIn && <LazyLoginDialog onClose={() => setOpen(false)} />}
      {open && signedIn && (
        <LazyAccountMenu
          firstName={firstName}
          onSignOut={() => setFirstName(null)}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

const AccountToggle = styled.button<{ $signedIn: boolean }>`
  ${resetButton};
  ${focusRing};
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  padding: ${spacing.sm};
  border-radius: ${radius.pill};
  font-size: ${fontSize.sm};
  font-weight: ${({ $signedIn }) => ($signedIn ? fontWeight.bold : fontWeight.medium)};
`;

const Label = styled.span`
  display: none;
  max-width: 10ch;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  ${breakpoints.md} {
    display: inline;
  }
`;
