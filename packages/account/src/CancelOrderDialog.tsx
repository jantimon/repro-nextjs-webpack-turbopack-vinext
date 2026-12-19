import { useState } from "react";
import { css, styled } from "@yak/react";
import { spacing } from "@example/theme";
import { Button, Dialog, Notice, Select } from "@example/ui";

type CancelOrderDialogProps = {
  onClose: () => void;
  onCancelled: () => void;
  orderNumber: string;
};

const reasons = [
  { value: "", label: "Choose a reason" },
  { value: "too-slow", label: "Delivery takes too long" },
  { value: "cheaper", label: "Found it cheaper elsewhere" },
  { value: "mistake", label: "Ordered by mistake" },
  { value: "change", label: "Want to change the order" },
];

export default function CancelOrderDialog({
  onClose,
  onCancelled,
  orderNumber,
}: CancelOrderDialogProps) {
  const [reason, setReason] = useState("");
  const [done, setDone] = useState(false);

  const confirm = () => {
    setDone(true);
    onCancelled();
  };

  return (
    <Dialog open onClose={onClose} title={`Cancel order ${orderNumber}?`} size="sm">
      {done ? (
        <Notice tone="success" title="Cancellation requested">
          We stop the order before it leaves the warehouse and refund you within three working days.
        </Notice>
      ) : (
        <>
          <Notice tone="warning">Orders can only be cancelled until they are packed.</Notice>
          <Select label="Reason" value={reason} options={reasons} onChange={setReason} />
        </>
      )}
      <Actions $done={done}>
        {done ? (
          <Button onClick={onClose}>Close</Button>
        ) : (
          <>
            <Button variant="secondary" onClick={onClose}>
              Keep order
            </Button>
            <Button disabled={reason === ""} onClick={confirm}>
              Cancel order
            </Button>
          </>
        )}
      </Actions>
    </Dialog>
  );
}

const Actions = styled.div<{ $done: boolean }>`
  display: flex;
  justify-content: flex-end;
  gap: ${spacing.sm};
  margin-top: ${spacing.lg};

  ${({ $done }) =>
    $done &&
    css`
      justify-content: center;
    `}
`;
