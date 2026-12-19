import { useState } from "react";
import { styled } from "@yak/react";
import { colors, fontSize, spacing, truncate } from "@example/theme";
import { Button, Checkbox, Drawer } from "@example/ui";
import type { ChecklistItem } from "./editorialContent";

type ChecklistDrawerProps = {
  onClose: () => void;
  title: string;
  items: ChecklistItem[];
  checked: string[];
  onToggle: (id: string) => void;
};

export default function ChecklistDrawer({
  onClose,
  title,
  items,
  checked,
  onToggle,
}: ChecklistDrawerProps) {
  const [copied, setCopied] = useState(false);
  const missing = items.filter((item) => !checked.includes(item.id));

  async function copyList() {
    const lines = items.map((item) => `${checked.includes(item.id) ? "[x]" : "[ ]"} ${item.label}`);
    await navigator.clipboard.writeText(`${title}\n\n${lines.join("\n")}`);
    setCopied(true);
  }

  return (
    <Drawer
      open
      onClose={onClose}
      title="Your checklist"
      footer={
        <Actions>
          <Button variant="secondary" onClick={copyList}>
            {copied ? "Copied" : "Copy list"}
          </Button>
          <Button onClick={() => window.print()}>Print</Button>
        </Actions>
      }
    >
      <Source>{title}</Source>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <Checkbox
              label={item.label}
              checked={checked.includes(item.id)}
              onChange={() => onToggle(item.id)}
            />
          </li>
        ))}
      </ul>
      <Source>
        {missing.length === 0
          ? "Everything is packed."
          : `Still missing: ${missing.map((item) => item.label).join(", ")}`}
      </Source>
    </Drawer>
  );
}

const Source = styled.p`
  ${truncate};
  margin-block: ${spacing.md};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${spacing.sm};
  padding-top: ${spacing.md};
  border-top: 1px solid ${colors.border};
`;
