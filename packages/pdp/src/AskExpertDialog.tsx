import { type FormEvent, useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing, truncate } from "@example/theme";
import { Avatar, Button, Dialog, TextArea, TextField } from "@example/ui";

type AskExpertDialogProps = {
  onClose: () => void;
  productName: string;
  expert: { author: string; store: string };
};

const MAX_LENGTH = 600;
const MIN_LENGTH = 15;

export default function AskExpertDialog({ onClose, productName, expert }: AskExpertDialogProps) {
  const [question, setQuestion] = useState("");
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const tooShort = question.trim().length < MIN_LENGTH;
  const canSend = !tooShort && email.includes("@");

  function submit(event: FormEvent) {
    event.preventDefault();
    if (canSend) {
      setSent(true);
    }
  }

  return (
    <Dialog open onClose={onClose} title={`Ask ${expert.author}`}>
      <Expert>
        <Avatar name={expert.author} />
        <div>
          <strong>{expert.author}</strong>
          <span>Gear advisor at {expert.store}</span>
        </div>
      </Expert>
      {sent ? (
        <Reply role="status" $sent>
          Thanks! {expert.author} usually answers within one working day. The answer goes to{" "}
          {email.trim()}.
        </Reply>
      ) : (
        <Form onSubmit={submit}>
          <TextArea
            label={`Your question about the ${productName}`}
            value={question}
            onChange={setQuestion}
            maxLength={MAX_LENGTH}
            rows={5}
            hint={`${question.length} of ${MAX_LENGTH} characters`}
          />
          <TextField
            label="Email for the answer"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Reply $sent={false}>
            We only use your email for this answer. Questions about orders go to customer service.
          </Reply>
          <Button type="submit" fullWidth disabled={!canSend}>
            Send question
          </Button>
        </Form>
      )}
    </Dialog>
  );
}

const Expert = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  margin-bottom: ${spacing.lg};

  & > div {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  & span {
    ${truncate};
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  & strong {
    font-weight: ${fontWeight.bold};
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
`;

const Reply = styled.p<{ $sent: boolean }>`
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};

  ${({ $sent }) =>
    $sent &&
    css`
      padding: ${spacing.md};
      border-radius: ${radius.md};
      background: ${colors.successSubtle};
      color: ${colors.text};
      font-size: ${fontSize.sm};
    `}
`;
