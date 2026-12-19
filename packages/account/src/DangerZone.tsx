import { useState } from "react";
import { css, styled } from "@yak/react";
import { pluralize } from "@example/data";
import { colors, fontSize, radius, spacing } from "@example/theme";
import { Button } from "@example/ui";
import { isOpenOrder, orders } from "./accountData";
import { LazyDeleteAccountDialog } from "./LazyDeleteAccountDialog";

export function DangerZone() {
  const [open, setOpen] = useState(false);
  const openOrders = orders.filter(isOpenOrder).length;
  const blocked = openOrders > 0;

  return (
    <Zone $blocked={blocked} aria-labelledby="danger-zone-title">
      <h2 id="danger-zone-title">Delete account</h2>
      <Text>
        {blocked
          ? `You have ${pluralize(openOrders, "open order", "open orders")}. We complete them before we delete your account.`
          : "This removes your profile, addresses, wishlist and club points. Invoices are kept for ten years, as the law requires."}
      </Text>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Delete my account
      </Button>
      {open && <LazyDeleteAccountDialog onClose={() => setOpen(false)} />}
    </Zone>
  );
}

const Zone = styled.section<{ $blocked: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.sm};
  padding: ${spacing.lg};
  border: 1px solid ${colors.danger};
  border-radius: ${radius.md};

  h2 {
    margin: 0;
    color: ${colors.danger};
    font-size: ${fontSize.lg};
  }

  ${({ $blocked }) =>
    $blocked &&
    css`
      border-color: ${colors.border};
      background: ${colors.surfaceRaised};
    `}
`;

const Text = styled.p`
  margin: 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;
