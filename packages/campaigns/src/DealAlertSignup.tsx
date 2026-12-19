import { useState } from "react";
import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing, surface } from "@example/theme";
import { Button } from "@example/ui";
import { LazyDealAlertDialog } from "./LazyDealAlertDialog";

export function DealAlertSignup() {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <Box aria-labelledby="deal-alert-title">
      <div>
        <h2 id="deal-alert-title">Never miss a price drop</h2>
        <Text>
          {saved
            ? "Your deal alert is set. We send at most one email a day."
            : "Pick the categories you care about and a price limit, and we email you when a deal matches."}
        </Text>
      </div>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        {saved ? "Edit deal alerts" : "Get deal alerts"}
      </Button>
      {open && (
        <LazyDealAlertDialog
          onClose={() => setOpen(false)}
          onSaved={() => {
            setSaved(true);
            setOpen(false);
          }}
        />
      )}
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
    font-weight: ${fontWeight.bold};
  }
`;

const Text = styled.p`
  max-width: 36rem;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;
