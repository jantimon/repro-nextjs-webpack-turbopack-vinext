import { useState } from "react";
import { css, styled } from "@yak/react";
import { spacing } from "@example/theme";
import { Button, Dialog, TextArea } from "@example/ui";

type WishlistNoteDialogProps = {
  onClose: () => void;
  productName: string;
  note: string;
  onSave: (note: string) => void;
};

export default function WishlistNoteDialog({
  onClose,
  productName,
  note,
  onSave,
}: WishlistNoteDialogProps) {
  const [value, setValue] = useState(note);
  const changed = value.trim() !== note;

  return (
    <Dialog open onClose={onClose} title={`Note for ${productName}`} size="sm">
      <TextArea
        label="Your note"
        hint="Only you can see this, e.g. 'size for Ben'."
        value={value}
        onChange={setValue}
        maxLength={140}
        rows={3}
      />
      <Actions $spread={note !== ""}>
        {note !== "" && (
          <Button variant="ghost" onClick={() => onSave("")}>
            Delete note
          </Button>
        )}
        <Button disabled={!changed} onClick={() => onSave(value.trim())}>
          Save note
        </Button>
      </Actions>
    </Dialog>
  );
}

const Actions = styled.div<{ $spread: boolean }>`
  display: flex;
  justify-content: flex-end;
  gap: ${spacing.sm};
  margin-top: ${spacing.lg};

  ${({ $spread }) =>
    $spread &&
    css`
      justify-content: space-between;
    `}
`;
