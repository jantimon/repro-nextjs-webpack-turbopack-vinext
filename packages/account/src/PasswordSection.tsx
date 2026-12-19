import { useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, fontSize, spacing, surface } from "@example/theme";
import { Button } from "@example/ui";
import { customer, formatDate } from "./accountData";
import { LazyChangePasswordDialog } from "./LazyChangePasswordDialog";

export function PasswordSection() {
  const [open, setOpen] = useState(false);
  const [changed, setChanged] = useState(false);

  return (
    <Wrapper aria-labelledby="password-title">
      <div>
        <h2 id="password-title">Password</h2>
        <p aria-label="Password hidden">••••••••••••</p>
        <p>
          {changed ? "Changed just now" : `Last changed ${formatDate(customer.passwordChangedAt)}`}
        </p>
      </div>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Change password
      </Button>
      {open && (
        <LazyChangePasswordDialog
          onChanged={() => setChanged(true)}
          onClose={() => setOpen(false)}
        />
      )}
    </Wrapper>
  );
}

const Wrapper = styled.section`
  ${surface};
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.md};
  padding: ${spacing.lg};

  h2 {
    margin: 0 0 ${spacing.xs};
    font-size: ${fontSize.lg};
  }

  p {
    margin: 0;
    font-size: ${fontSize.sm};
  }

  ${breakpoints.md} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;
