import { useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, spacing } from "@example/theme";
import { Button, Chip, Dialog, TextArea } from "@example/ui";

type FeedbackDialogProps = { onClose: () => void; pageName: string };

const reasons = [
  "Could not find what I was looking for",
  "Information is missing",
  "Information is wrong",
  "Page is hard to use",
  "Something else",
];

const MAX_COMMENT = 500;

export default function FeedbackDialog({ onClose, pageName }: FeedbackDialogProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const [comment, setComment] = useState("");
  const [sent, setSent] = useState(false);

  const toggle = (reason: string) =>
    setSelected((current) =>
      current.includes(reason) ? current.filter((entry) => entry !== reason) : [...current, reason],
    );

  const canSend = selected.length > 0 || comment.trim().length > 0;

  return (
    <Dialog open onClose={onClose} title="What went wrong?" size="sm">
      {sent ? (
        <Body $sent>
          <p>Thank you. Our team reads every message about the {pageName} page.</p>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </Body>
      ) : (
        <Body $sent={false}>
          <p>Pick all that apply.</p>
          <Reasons aria-label="Reasons">
            {reasons.map((reason) => (
              <li key={reason}>
                <Chip selected={selected.includes(reason)} onClick={() => toggle(reason)}>
                  {reason}
                </Chip>
              </li>
            ))}
          </Reasons>
          <TextArea
            label="Tell us more (optional)"
            value={comment}
            onChange={setComment}
            maxLength={MAX_COMMENT}
            rows={3}
            hint="Please do not include order numbers or personal details."
          />
          <Button disabled={!canSend} onClick={() => setSent(true)}>
            Send feedback
          </Button>
        </Body>
      )}
    </Dialog>
  );
}

const Body = styled.div<{ $sent: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  & > p {
    margin: 0;
  }

  ${({ $sent }) =>
    $sent &&
    css`
      align-items: flex-start;
      color: ${colors.text};
      font-size: ${fontSize.md};
    `}
`;

const Reasons = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
  margin: 0;
  padding: 0;
  list-style: none;
`;
