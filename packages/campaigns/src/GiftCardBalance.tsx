import { useState } from "react";
import { styled } from "@yak/react";
import { colors, fontSize, radius, spacing, surface } from "@example/theme";
import { Button } from "@example/ui";
import { LazyBalanceCheckDialog } from "./LazyBalanceCheckDialog";

export function GiftCardBalance() {
  const [open, setOpen] = useState(false);

  return (
    <Box aria-labelledby="gift-card-balance-title">
      <div>
        <h2 id="gift-card-balance-title">Already have a gift card?</h2>
        <p>Check what is left on it with the code and PIN on the back.</p>
      </div>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Check balance
      </Button>
      {open && <LazyBalanceCheckDialog onClose={() => setOpen(false)} />}
    </Box>
  );
}

const Box = styled.section`
  ${surface};
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.md};
  padding: ${spacing.lg};
  border-radius: ${radius.lg};

  h2 {
    font-size: ${fontSize.lg};
  }

  p {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }
`;
