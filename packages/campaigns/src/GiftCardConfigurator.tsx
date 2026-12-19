import { useState } from "react";
import { css, styled } from "@yak/react";
import { formatPrice } from "@example/data";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  radius,
  spacing,
  surface,
} from "@example/theme";
import { Button, Chip, RadioGroup, TextArea, TextField } from "@example/ui";
import {
  giftCardAmounts,
  giftCardDesigns,
  giftCardMaxAmount,
  giftCardMinAmount,
} from "./campaignContent";
import { LazyGiftCardPreviewDialog } from "./LazyGiftCardPreviewDialog";

type Delivery = "email" | "post";

const MESSAGE_LIMIT = 240;

const deliveryOptions = [
  { value: "email", title: "By email", description: "Sent on the date you choose, free" },
  { value: "post", title: "By post", description: "Printed card in an envelope, €2.90" },
];

export function GiftCardConfigurator() {
  const [designId, setDesignId] = useState(giftCardDesigns[0].id);
  const [amount, setAmount] = useState<number | null>(giftCardAmounts[1]);
  const [ownAmount, setOwnAmount] = useState("");
  const [delivery, setDelivery] = useState<Delivery>("email");
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [added, setAdded] = useState(false);

  const design = giftCardDesigns.find((item) => item.id === designId) ?? giftCardDesigns[0];
  const ownCents = Math.round(Number(ownAmount.replace(",", ".")) * 100);
  const ownInvalid =
    ownAmount !== "" &&
    (Number.isNaN(ownCents) || ownCents < giftCardMinAmount || ownCents > giftCardMaxAmount);
  const value = amount ?? (ownAmount && !ownInvalid ? ownCents : null);
  const canAdd = value !== null && recipient.trim() !== "";

  return (
    <Panel id="gift-card-configurator" aria-labelledby="gift-card-configurator-title">
      <h2 id="gift-card-configurator-title">Make your gift card</h2>
      <Step>
        <legend>Design</legend>
        <Chips>
          {giftCardDesigns.map((item) => (
            <Chip
              key={item.id}
              selected={item.id === designId}
              onClick={() => setDesignId(item.id)}
            >
              {item.name}
            </Chip>
          ))}
        </Chips>
      </Step>
      <Step>
        <legend>Amount</legend>
        <Chips>
          {giftCardAmounts.map((option) => (
            <Chip
              key={option}
              selected={option === amount}
              onClick={() => {
                setAmount(option);
                setOwnAmount("");
              }}
            >
              {formatPrice(option)}
            </Chip>
          ))}
        </Chips>
        <TextField
          label="Or your own amount (€)"
          inputMode="decimal"
          value={ownAmount}
          onChange={(event) => {
            setOwnAmount(event.target.value);
            setAmount(null);
          }}
          hint={`From ${formatPrice(giftCardMinAmount)} to ${formatPrice(giftCardMaxAmount)}`}
          error={ownInvalid ? "Enter an amount within the range" : undefined}
        />
      </Step>
      <Step>
        <legend>Delivery</legend>
        <RadioGroup
          name="gift-card-delivery"
          value={delivery}
          options={deliveryOptions}
          onChange={(next) => setDelivery(next === "post" ? "post" : "email")}
        />
      </Step>
      <Step>
        <legend>Recipient</legend>
        <TextField
          label={delivery === "email" ? "Recipient's email" : "Recipient's name"}
          type={delivery === "email" ? "email" : "text"}
          value={recipient}
          onChange={(event) => setRecipient(event.target.value)}
        />
        <TextArea
          label="Personal message"
          value={message}
          onChange={setMessage}
          maxLength={MESSAGE_LIMIT}
          rows={3}
          hint={`${MESSAGE_LIMIT - message.length} characters left`}
        />
      </Step>
      <Footer $ready={canAdd}>
        <strong>{value === null ? "Choose an amount" : formatPrice(value)}</strong>
        <Button variant="secondary" onClick={() => setPreviewOpen(true)}>
          Preview
        </Button>
        <Button disabled={!canAdd} onClick={() => setAdded(true)}>
          Add to cart
        </Button>
        {added && <p role="status">Gift card added to your cart.</p>}
      </Footer>
      {previewOpen && (
        <LazyGiftCardPreviewDialog
          design={design}
          amount={value ?? giftCardAmounts[1]}
          message={message}
          onClose={() => setPreviewOpen(false)}
        />
      )}
    </Panel>
  );
}

const Panel = styled.section`
  ${surface};
  display: grid;
  gap: ${spacing.lg};
  padding: ${spacing.lg};

  h2 {
    font-size: ${fontSize.xl};
  }

  ${breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: ${spacing.xxl};

    h2 {
      grid-column: 1 / -1;
    }
  }
`;

const Step = styled.fieldset`
  display: grid;
  gap: ${spacing.md};
  margin: 0;
  padding: 0;
  border: 0;

  legend {
    margin-bottom: ${spacing.sm};
    font-weight: ${fontWeight.bold};
  }
`;

const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
`;

const Footer = styled.div<{ $ready: boolean }>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.md};
  padding: ${spacing.md};
  border-radius: ${radius.md};
  background: ${colors.surfaceRaised};

  strong {
    margin-right: auto;
    font-size: ${fontSize.xl};
  }

  p {
    flex-basis: 100%;
    color: ${colors.success};
    font-size: ${fontSize.sm};
  }

  ${({ $ready }) =>
    $ready &&
    css`
      background: ${colors.primarySubtle};
    `}

  ${breakpoints.md} {
    grid-column: 1 / -1;
  }
`;
