import { type FormEvent, useState } from "react";
import { css, styled } from "@yak/react";
import { spacing } from "@example/theme";
import { Button, Dialog, RadioGroup, TextArea } from "@example/ui";

type ReportReviewDialogProps = { onClose: () => void; reviewTitle: string };

const reasons = [
  {
    value: "offTopic",
    title: "Not about the product",
    description: "About delivery, price or service",
  },
  { value: "offensive", title: "Offensive or abusive" },
  { value: "personal", title: "Contains personal details" },
  { value: "fake", title: "Looks fake or paid for" },
];

export default function ReportReviewDialog({ onClose, reviewTitle }: ReportReviewDialogProps) {
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <Dialog open onClose={onClose} title="Report review" size="sm">
      <Form onSubmit={submit} $sent={sent}>
        {sent ? (
          <p role="status">Thanks. Our team checks “{reviewTitle}” within two working days.</p>
        ) : (
          <>
            <p>Why should we check “{reviewTitle}”?</p>
            <RadioGroup name="reason" value={reason} options={reasons} onChange={setReason} />
            <TextArea
              label="Note (optional)"
              value={note}
              rows={3}
              maxLength={300}
              onChange={setNote}
            />
            <Button type="submit" fullWidth disabled={reason === ""}>
              Send report
            </Button>
          </>
        )}
      </Form>
    </Dialog>
  );
}

const Form = styled.form<{ $sent: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};

  ${({ $sent }) =>
    $sent &&
    css`
      text-align: center;
    `}
`;
