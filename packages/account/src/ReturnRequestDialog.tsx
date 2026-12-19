import { useState } from "react";
import { css, styled } from "@yak/react";
import { pluralize } from "@example/data";
import { ProductImage } from "@example/product";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  radius,
  spacing,
  surface,
  truncate,
} from "@example/theme";
import { Button, Checkbox, Dialog, TextArea } from "@example/ui";
import { returnReasons, type Order } from "./accountData";
import { ReturnReasonList } from "./ReturnReasonList";

type ReturnRequestDialogProps = {
  onClose: () => void;
  order: Order;
};

type Step = "select" | "label";

export default function ReturnRequestDialog({ onClose, order }: ReturnRequestDialogProps) {
  const [step, setStep] = useState<Step>("select");
  const [selected, setSelected] = useState<string[]>([]);
  const [reason, setReason] = useState("");
  const [comment, setComment] = useState("");
  const [showErrors, setShowErrors] = useState(false);

  const selectedLines = order.lines.filter((line) => selected.includes(line.productSlug));
  const itemCount = selectedLines.reduce((sum, line) => sum + line.quantity, 0);
  const reasonTitle = returnReasons.find((option) => option.value === reason)?.title;
  const returnNumber = `R-${order.id}-${selected.length}`;
  const canSubmit = selected.length > 0 && reason !== "";

  const toggleLine = (slug: string, checked: boolean) => {
    setSelected((current) =>
      checked ? [...current, slug] : current.filter((item) => item !== slug),
    );
  };

  const submit = () => {
    if (!canSubmit) {
      setShowErrors(true);
      return;
    }
    setStep("label");
  };

  if (step === "label") {
    return (
      <Dialog open onClose={onClose} title="Your return label">
        <LabelCard>
          <p>Return number</p>
          <strong>{returnNumber}</strong>
          <p>
            {pluralize(itemCount, "item", "items")} · {reasonTitle}
          </p>
        </LabelCard>
        <p>
          We have emailed the label to you as well. Pack the items in their original packaging if
          you still have it, stick the label on the box and drop it at any Parcelway point within 14
          days. Your refund arrives within five working days after we receive the parcel.
        </p>
        <Actions>
          <Button onClick={() => window.print()}>Print label</Button>
          <Button variant="secondary" onClick={onClose}>
            Done
          </Button>
        </Actions>
      </Dialog>
    );
  }

  return (
    <Dialog open onClose={onClose} title={`Return items from ${order.number}`} size="lg">
      <p>
        Select the items you want to send back. You have {order.returnDaysLeft ?? 30} days left to
        return this order.
      </p>
      <Lines aria-label="Items in this order">
        {order.lines.map((line) => {
          const checked = selected.includes(line.productSlug);
          return (
            <LineItem key={line.productSlug} $selected={checked}>
              <ProductImage category={line.category} name={line.name} />
              <Checkbox
                label={`${line.brand} ${line.name}`}
                checked={checked}
                onChange={(value) => toggleLine(line.productSlug, value)}
                count={line.quantity}
              />
            </LineItem>
          );
        })}
      </Lines>
      <ReturnReasonList value={reason} onChange={setReason} />
      <TextArea
        label="Anything we should know? (optional)"
        value={comment}
        onChange={setComment}
        maxLength={500}
        rows={3}
        hint="Helps us improve sizes and product descriptions."
      />
      <Actions>
        {showErrors && !canSubmit && (
          <p role="alert">
            {selected.length === 0
              ? "Select at least one item to return."
              : "Choose a reason for the return."}
          </p>
        )}
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={submit}>
          {selected.length > 0
            ? `Return ${pluralize(itemCount, "item", "items")}`
            : "Create return label"}
        </Button>
      </Actions>
    </Dialog>
  );
}

const Lines = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  margin: ${spacing.md} 0 ${spacing.lg};
  padding: 0;
  list-style: none;
`;

const LineItem = styled.li<{ $selected: boolean }>`
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr);
  gap: ${spacing.md};
  align-items: center;
  padding: ${spacing.sm};
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};

  label span {
    ${truncate};
  }

  ${({ $selected }) =>
    $selected &&
    css`
      border-color: ${colors.primary};
      background: ${colors.primarySubtle};
    `}

  ${breakpoints.md} {
    grid-template-columns: 72px minmax(0, 1fr);
    padding: ${spacing.md};
  }
`;

const LabelCard = styled.div`
  ${surface};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${spacing.xs};
  margin-bottom: ${spacing.lg};
  padding: ${spacing.xl};
  border-style: dashed;
  text-align: center;

  p {
    margin: 0;
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  strong {
    font-family: monospace;
    font-size: ${fontSize.xxl};
    font-weight: ${fontWeight.bold};
    letter-spacing: 0.08em;
  }
`;

const Actions = styled.div`
  display: flex;
  flex-direction: column-reverse;
  gap: ${spacing.sm};
  margin-top: ${spacing.lg};

  p {
    margin: 0;
    color: ${colors.danger};
    font-size: ${fontSize.sm};
  }

  ${breakpoints.md} {
    flex-direction: row;
    align-items: center;
    justify-content: flex-end;

    p {
      margin-right: auto;
    }
  }
`;
