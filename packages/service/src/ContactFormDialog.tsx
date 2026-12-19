import { useState, type FormEvent } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing, truncate } from "@example/theme";
import { Button, Dialog, FileInput, Select, TextArea, TextField } from "@example/ui";
import { helpTopics } from "./helpArticles";

type ContactFormDialogProps = { topic?: string; onClose: () => void };

const maxMessage = 1500;
const orderNumberPattern = /^\d{8}$/;

export default function ContactFormDialog({ topic, onClose }: ContactFormDialogProps) {
  const [subject, setSubject] = useState(
    helpTopics.find((entry) => entry.id === topic)?.id ?? "other",
  );
  const [orderNumber, setOrderNumber] = useState("");
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState(false);

  const needsOrder = subject === "delivery" || subject === "returns";
  const orderError =
    touched && needsOrder && !orderNumberPattern.test(orderNumber)
      ? "Your order number has 8 digits. You find it in the order confirmation."
      : undefined;
  const messageError =
    touched && message.trim().length < 20
      ? "Please describe your question in a few sentences."
      : undefined;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    const orderValid = !needsOrder || orderNumberPattern.test(orderNumber);
    if (orderValid && message.trim().length >= 20) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <Dialog open onClose={onClose} title="Message sent">
        <Sent>
          <strong>Thank you!</strong>
          We answer within one working day. You will get a copy of your message by email.
        </Sent>
        <Button onClick={onClose} fullWidth>
          Close
        </Button>
      </Dialog>
    );
  }

  return (
    <Dialog open onClose={onClose} title="Write to us">
      <Form onSubmit={handleSubmit} noValidate>
        <Select
          label="Topic"
          value={subject}
          options={[
            ...helpTopics.map((entry) => ({ value: entry.id, label: entry.title })),
            { value: "other", label: "Something else" },
          ]}
          onChange={setSubject}
        />
        <TextField
          label={needsOrder ? "Order number" : "Order number (optional)"}
          inputMode="numeric"
          value={orderNumber}
          error={orderError}
          onChange={(event) => setOrderNumber(event.target.value.trim())}
        />
        <TextArea
          label="Your message"
          value={message}
          rows={6}
          maxLength={maxMessage}
          hint={`${maxMessage - message.length} characters left`}
          error={messageError}
          onChange={setMessage}
        />
        <FileInput
          label="Attachments"
          accept="image/*,application/pdf"
          multiple
          hint="Photos of the damage help us a lot. Up to 3 files, 10 MB each."
          onChange={(selected) => setFiles(selected.slice(0, 3))}
        />
        {files.length > 0 && (
          <Files aria-label="Attached files">
            {files.map((file) => (
              <FileRow key={file.name} $large={file.size > 10_000_000}>
                <span>{file.name}</span>
                <span>
                  {file.size > 10_000_000 ? "Too large" : `${Math.ceil(file.size / 1000)} KB`}
                </span>
              </FileRow>
            ))}
          </Files>
        )}
        <Button type="submit" fullWidth>
          Send message
        </Button>
      </Form>
    </Dialog>
  );
}

const Form = styled.form`
  display: grid;
  gap: ${spacing.md};
`;

const Files = styled.ul`
  display: grid;
  gap: ${spacing.xs};
  font-size: ${fontSize.sm};
`;

const FileRow = styled.li<{ $large: boolean }>`
  display: flex;
  justify-content: space-between;
  gap: ${spacing.md};
  padding: ${spacing.xs} ${spacing.sm};
  border-radius: ${radius.sm};
  background: ${colors.surfaceRaised};

  span:first-child {
    ${truncate};
  }

  ${({ $large }) =>
    $large &&
    css`
      background: ${colors.dangerSubtle};
      color: ${colors.danger};
    `}
`;

const Sent = styled.p`
  display: grid;
  gap: ${spacing.xs};
  margin-bottom: ${spacing.lg};
  color: ${colors.textMuted};

  strong {
    color: ${colors.text};
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }
`;
