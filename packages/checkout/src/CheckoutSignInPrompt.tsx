import { useState } from "react";
import { styled } from "@yak/react";
import { LazyLoginDialog } from "@example/auth";
import {
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  resetButton,
  spacing,
} from "@example/theme";

export function CheckoutSignInPrompt() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Prompt>
        <span>
          <strong>Have an account?</strong> Sign in to use your saved addresses and collect Club
          points on this order.
        </span>
        <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)}>
          Sign in
        </button>
      </Prompt>
      {open && <LazyLoginDialog onClose={() => setOpen(false)} />}
    </>
  );
}

const Prompt = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm} ${spacing.lg};
  margin: 0;
  padding: ${spacing.md} ${spacing.lg};
  border-radius: ${radius.md};
  background: ${colors.primarySubtle};
  font-size: ${fontSize.sm};

  & > button {
    ${resetButton};
    ${focusRing};
    color: ${colors.primary};
    font-weight: ${fontWeight.bold};
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;
