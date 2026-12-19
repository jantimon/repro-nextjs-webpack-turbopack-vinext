import { useState } from "react";
import { css, styled } from "@yak/react";
import { pluralize } from "@example/data";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Button, Checkbox, Dialog, TextField } from "@example/ui";

type SaveSearchDialogProps = {
  onClose: () => void;
  resultCount: number;
  filterLabels: string[];
};

export default function SaveSearchDialog({
  onClose,
  resultCount,
  filterLabels,
}: SaveSearchDialogProps) {
  const [name, setName] = useState(filterLabels.slice(0, 2).join(", ") || "My search");
  const [email, setEmail] = useState("");
  const [notify, setNotify] = useState(true);
  const [priceDrops, setPriceDrops] = useState(false);
  const [saved, setSaved] = useState(false);

  const emailMissing = notify && !email.includes("@");

  if (saved) {
    return (
      <Dialog open onClose={onClose} title="Search saved" size="sm">
        <Summary $done>
          <strong>{name}</strong> is saved in your account.
          {notify && ` We email ${email} when new products match.`}
        </Summary>
        <Button fullWidth onClick={onClose}>
          Done
        </Button>
      </Dialog>
    );
  }

  return (
    <Dialog open onClose={onClose} title="Save this search" size="sm">
      <Form
        onSubmit={(event) => {
          event.preventDefault();
          if (!emailMissing && name.trim() !== "") {
            setSaved(true);
          }
        }}
      >
        <Summary $done={false}>
          {pluralize(resultCount, "product matches", "products match")} today
          {filterLabels.length > 0 ? `: ${filterLabels.join(" · ")}` : "."}
        </Summary>
        <TextField label="Name" value={name} onChange={(event) => setName(event.target.value)} />
        <Checkbox label="Email me about new products" checked={notify} onChange={setNotify} />
        <Checkbox label="Also when prices drop" checked={priceDrops} onChange={setPriceDrops} />
        {notify && (
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            hint="At most one email a week, unsubscribe any time"
          />
        )}
        <Button type="submit" fullWidth disabled={emailMissing}>
          Save search
        </Button>
      </Form>
    </Dialog>
  );
}

const Form = styled.form`
  display: grid;
  gap: ${spacing.md};
`;

const Summary = styled.p<{ $done: boolean }>`
  padding: ${spacing.sm} ${spacing.md};
  border-radius: ${radius.sm};
  background: ${colors.surfaceRaised};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  ${({ $done }) =>
    $done &&
    css`
      margin-bottom: ${spacing.lg};
      background: ${colors.successSubtle};
      color: ${colors.text};

      strong {
        font-weight: ${fontWeight.bold};
      }
    `}
`;
