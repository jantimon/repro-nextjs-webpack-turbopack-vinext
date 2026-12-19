import { useState } from "react";
import { css, styled } from "@yak/react";
import { pluralize } from "@example/data";
import { colors, fontSize, spacing, surface } from "@example/theme";
import { Button, Dialog, RadioGroup, TextField } from "@example/ui";
import { tripLists } from "./wishlistData";

type MoveToListDialogProps = {
  onClose: () => void;
  itemCount: number;
  currentListId?: string;
};

const NEW_LIST = "new";

export default function MoveToListDialog({
  onClose,
  itemCount,
  currentListId,
}: MoveToListDialogProps) {
  const [target, setTarget] = useState(
    tripLists.find((list) => list.id !== currentListId)?.id ?? NEW_LIST,
  );
  const [newName, setNewName] = useState("");
  const [moved, setMoved] = useState(false);

  const creating = target === NEW_LIST;
  const options = [
    ...tripLists
      .filter((list) => list.id !== currentListId)
      .map((list) => ({
        value: list.id,
        title: list.name,
        description: pluralize(list.productSlugs.length, "item", "items"),
      })),
    { value: NEW_LIST, title: "New list", description: "Give it the name of your next trip" },
  ];
  const targetName = creating
    ? newName.trim()
    : (tripLists.find((list) => list.id === target)?.name ?? "");

  return (
    <Dialog open onClose={onClose} title="Move to list" size="sm">
      {moved ? (
        <Done role="status">
          Moved {pluralize(itemCount, "item", "items")} to “{targetName}”.
        </Done>
      ) : (
        <Body $creating={creating}>
          <RadioGroup name="target-list" value={target} options={options} onChange={setTarget} />
          {creating && (
            <TextField
              label="Name of the new list"
              placeholder="e.g. Fennick Ridge Trail"
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
            />
          )}
          <Button fullWidth disabled={targetName === ""} onClick={() => setMoved(true)}>
            Move {pluralize(itemCount, "item", "items")}
          </Button>
        </Body>
      )}
    </Dialog>
  );
}

const Body = styled.div<{ $creating: boolean }>`
  display: grid;
  gap: ${spacing.md};

  ${({ $creating }) =>
    $creating &&
    css`
      gap: ${spacing.lg};
    `}
`;

const Done = styled.p`
  ${surface};
  margin: 0;
  padding: ${spacing.lg};
  color: ${colors.success};
  font-size: ${fontSize.md};
  text-align: center;
`;
