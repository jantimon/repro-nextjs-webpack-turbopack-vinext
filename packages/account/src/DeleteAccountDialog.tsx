import { useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, spacing } from "@example/theme";
import { Button, Dialog, Notice, TextField } from "@example/ui";
import { customer } from "./accountData";

const confirmWord = "DELETE";

const removed = [
  "Your profile and saved addresses",
  "Your wishlist and saved comparisons",
  `${customer.clubPoints.toLocaleString("en-GB")} club points`,
  "Your reviews, which stay online without your name",
];

export default function DeleteAccountDialog({ onClose }: { onClose: () => void }) {
  const [typed, setTyped] = useState("");
  const [deleted, setDeleted] = useState(false);
  const ready = typed.trim() === confirmWord;

  if (deleted) {
    return (
      <Dialog open onClose={onClose} title="Account deleted" size="sm">
        <Notice tone="success">
          We have sent a confirmation to {customer.email}. Thank you for shopping with us.
        </Notice>
        <Actions $ready>
          <Button onClick={onClose}>Close</Button>
        </Actions>
      </Dialog>
    );
  }

  return (
    <Dialog open onClose={onClose} title="Delete your account?" size="sm">
      <Notice tone="danger" title="This cannot be undone">
        Deleting your account removes:
      </Notice>
      <List>
        {removed.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </List>
      <TextField
        label={`Type ${confirmWord} to confirm`}
        value={typed}
        autoComplete="off"
        spellCheck={false}
        onChange={(event) => setTyped(event.target.value)}
      />
      <Actions $ready={ready}>
        <Button variant="secondary" onClick={onClose}>
          Keep my account
        </Button>
        <Button disabled={!ready} onClick={() => setDeleted(true)}>
          Delete account
        </Button>
      </Actions>
    </Dialog>
  );
}

const List = styled.ul`
  margin: ${spacing.md} 0;
  padding-left: ${spacing.xl};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  li + li {
    margin-top: ${spacing.xs};
  }
`;

const Actions = styled.div<{ $ready: boolean }>`
  display: flex;
  justify-content: flex-end;
  gap: ${spacing.sm};
  margin-top: ${spacing.lg};
  padding-top: ${spacing.md};
  border-top: 1px solid ${colors.border};

  ${({ $ready }) =>
    $ready &&
    css`
      border-top-color: ${colors.danger};
    `}
`;
