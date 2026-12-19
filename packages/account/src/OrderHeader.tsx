import { useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, spacing, truncate } from "@example/theme";
import { Button } from "@example/ui";
import { formatDate, formatTime, type Order } from "./accountData";
import { LazyCancelOrderDialog } from "./LazyCancelOrderDialog";
import { LazyInvoiceDialog } from "./LazyInvoiceDialog";
import { LazyReturnRequestDialog } from "./LazyReturnRequestDialog";
import { OrderStatusBadge } from "./OrderStatusBadge";

type OpenDialog = "invoice" | "return" | "cancel" | null;

export function OrderHeader({ order }: { order: Order }) {
  const [dialog, setDialog] = useState<OpenDialog>(null);
  const [cancelled, setCancelled] = useState(false);
  const canReturn = order.status === "delivered" && order.returnDaysLeft !== undefined;
  const canCancel = order.status === "processing" && !cancelled;
  const closeDialog = () => setDialog(null);

  return (
    <Header>
      <div>
        <h2>Order {order.number}</h2>
        <Meta>
          Placed on {formatDate(order.placedAt)} at {formatTime(order.placedAt)}
        </Meta>
      </div>
      {cancelled ? <Meta>Cancellation requested</Meta> : <OrderStatusBadge status={order.status} />}
      <Actions>
        <Button variant="secondary" size="sm" onClick={() => setDialog("invoice")}>
          Invoice
        </Button>
        {canReturn && (
          <Button variant="secondary" size="sm" onClick={() => setDialog("return")}>
            Return items
          </Button>
        )}
        {canCancel && (
          <Button variant="ghost" size="sm" onClick={() => setDialog("cancel")}>
            Cancel order
          </Button>
        )}
      </Actions>
      {dialog === "invoice" && <LazyInvoiceDialog order={order} onClose={closeDialog} />}
      {dialog === "return" && <LazyReturnRequestDialog order={order} onClose={closeDialog} />}
      {dialog === "cancel" && (
        <LazyCancelOrderDialog
          orderNumber={order.number}
          onCancelled={() => setCancelled(true)}
          onClose={closeDialog}
        />
      )}
    </Header>
  );
}

const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.md};
  padding-bottom: ${spacing.lg};
  border-bottom: 1px solid ${colors.border};

  h2 {
    ${truncate};
    margin: 0;
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    flex-wrap: nowrap;
    gap: ${spacing.lg};
  }
`;

const Meta = styled.p`
  margin: ${spacing.xxs} 0 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
  width: 100%;

  ${breakpoints.md} {
    justify-content: flex-end;
    width: auto;
    margin-left: auto;
  }
`;
