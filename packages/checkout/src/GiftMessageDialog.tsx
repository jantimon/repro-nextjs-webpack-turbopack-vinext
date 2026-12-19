import { useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, spacing } from "@example/theme";
import { Button, Dialog, TextArea } from "@example/ui";
import { GiftNotePreview } from "./GiftNotePreview";

const maxLength = 240;

type GiftMessageDialogProps = {
  onClose: () => void;
  initialMessage?: string;
  onSave: (message: string) => void;
};

export default function GiftMessageDialog({
  onClose,
  initialMessage = "",
  onSave,
}: GiftMessageDialogProps) {
  const [message, setMessage] = useState(initialMessage);
  const remaining = maxLength - message.length;
  const lineCount = message.split("\n").length;
  const tooManyLines = lineCount > 6;

  return (
    <Dialog open onClose={onClose} title="Gift message">
      <Layout>
        <div>
          <TextArea
            label="Your message"
            value={message}
            rows={6}
            maxLength={maxLength}
            hint="We print it on a folded card and add it without a receipt."
            error={tooManyLines ? "The card fits six lines at most." : undefined}
            onChange={setMessage}
          />
          <Count $low={remaining < 20} aria-live="polite">
            {remaining} characters left
          </Count>
        </div>
        <GiftNotePreview message={message.trim()} />
      </Layout>
      <Layout>
        <Button variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button
          disabled={tooManyLines}
          onClick={() => {
            onSave(message.trim());
            onClose();
          }}
        >
          Save message
        </Button>
      </Layout>
    </Dialog>
  );
}

const Layout = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.lg};
  margin-bottom: ${spacing.lg};

  & > * {
    flex: 1 1 220px;
  }

  & > button {
    flex: none;
  }

  &:last-child {
    justify-content: flex-end;
    margin-bottom: 0;
  }
`;

const Count = styled.p<{ $low: boolean }>`
  margin: ${spacing.xs} 0 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  text-align: right;

  ${({ $low }) =>
    $low &&
    css`
      color: ${colors.warning};
    `}
`;
