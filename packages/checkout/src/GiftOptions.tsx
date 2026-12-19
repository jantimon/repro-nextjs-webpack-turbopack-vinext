import { useState } from "react";
import { css, styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { colors, focusRing, fontSize, radius, resetButton, spacing } from "@example/theme";
import { Checkbox } from "@example/ui";
import { LazyGiftMessageDialog } from "./LazyGiftMessageDialog";

const giftWrapPrice = 490;

export function GiftOptions() {
  const [wrapped, setWrapped] = useState(false);
  const [message, setMessage] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <Box $active={wrapped || message !== ""}>
      <h2>Is it a gift?</h2>
      <Checkbox
        label={`Wrap in recycled paper with a cotton ribbon (${formatPrice(giftWrapPrice)})`}
        checked={wrapped}
        onChange={setWrapped}
      />
      {message && <q>{message}</q>}
      <MessageButton type="button" aria-haspopup="dialog" onClick={() => setDialogOpen(true)}>
        {message ? "Edit gift message" : "Add a gift message"}
      </MessageButton>
      {dialogOpen && (
        <LazyGiftMessageDialog
          initialMessage={message}
          onSave={setMessage}
          onClose={() => setDialogOpen(false)}
        />
      )}
    </Box>
  );
}

const Box = styled.section<{ $active: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  padding: ${spacing.lg};
  border: 1px dashed ${colors.borderStrong};
  border-radius: ${radius.md};

  & > h2 {
    margin: 0;
    font-size: ${fontSize.md};
  }

  & > q {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
    font-style: italic;
  }

  ${({ $active }) =>
    $active &&
    css`
      border-style: solid;
      border-color: ${colors.accent};
      background: ${colors.accentSubtle};
    `}
`;

const MessageButton = styled.button`
  ${resetButton};
  ${focusRing};
  align-self: flex-start;
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  text-decoration: underline;
  text-underline-offset: 3px;
`;
