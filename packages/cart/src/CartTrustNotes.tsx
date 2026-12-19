import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, spacing, surface } from "@example/theme";
import { Icon } from "@example/ui";
import { ReturnPolicyNote } from "./ReturnPolicyNote";

const notes = [
  { icon: "check", text: "Two-year warranty, repairs in our own workshop" },
  { icon: "lock", text: "Secure payment by card, invoice or bank transfer" },
] as const;

export function CartTrustNotes() {
  return (
    <List>
      <li>
        <ReturnPolicyNote />
      </li>
      {notes.map((note) => (
        <Item key={note.text}>
          <Icon name={note.icon} size={18} />
          {note.text}
        </Item>
      ))}
    </List>
  );
}

const List = styled.ul`
  ${surface};
  display: grid;
  gap: ${spacing.sm};
  padding: ${spacing.md};

  ${breakpoints.lg} {
    padding: ${spacing.lg};
  }
`;

const Item = styled.li`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.xs};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  & svg {
    flex-shrink: 0;
    color: ${colors.success};
  }
`;
