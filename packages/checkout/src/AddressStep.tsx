import { useState } from "react";
import { css, styled } from "@yak/react";
import { LazyAddressFormDialog } from "@example/shared";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  resetButton,
  spacing,
} from "@example/theme";
import { Button, Checkbox } from "@example/ui";
import { type Address, formatAddress, savedAddresses } from "./checkoutData";
import { SavedAddressPicker } from "./SavedAddressPicker";

type AddressDialog = "delivery" | "billing" | null;

export function AddressStep() {
  const [addresses, setAddresses] = useState(savedAddresses);
  const [deliveryId, setDeliveryId] = useState(savedAddresses[0]?.id ?? "");
  const [billingSame, setBillingSame] = useState(true);
  const [billing, setBilling] = useState<Address | null>(null);
  const [dialog, setDialog] = useState<AddressDialog>(null);
  const canContinue = deliveryId !== "" && (billingSame || billing !== null);

  const saveAddress = (address: Address, makeDefault: boolean) => {
    if (dialog === "billing") {
      setBilling(address);
    } else {
      const id = `new-${addresses.length + 1}`;
      const added = { ...address, id, label: makeDefault ? "Default" : "New address" };
      setAddresses(makeDefault ? [added, ...addresses] : [...addresses, added]);
      setDeliveryId(id);
    }
    setDialog(null);
  };

  return (
    <Form
      action="/checkout/delivery"
      onSubmit={(event) => {
        if (!canContinue) {
          event.preventDefault();
        }
      }}
    >
      <Group>
        <legend>Where should we deliver?</legend>
        <SavedAddressPicker addresses={addresses} value={deliveryId} onChange={setDeliveryId} />
        <AddLink type="button" onClick={() => setDialog("delivery")}>
          + Add a new address
        </AddLink>
      </Group>

      <Group $muted={billingSame}>
        <legend>Billing address</legend>
        <Checkbox
          label="Billing address is the same as the delivery address"
          checked={billingSame}
          onChange={setBillingSame}
        />
        {!billingSame &&
          (billing ? (
            <p>
              <strong>{billing.name}</strong>
              <span>
                {formatAddress(billing)}, {billing.country}
              </span>
              <AddLink type="button" onClick={() => setDialog("billing")}>
                Change
              </AddLink>
            </p>
          ) : (
            <AddLink type="button" onClick={() => setDialog("billing")}>
              + Enter billing address
            </AddLink>
          ))}
      </Group>

      <Actions>
        <Button type="submit" size="lg" disabled={!canContinue}>
          Continue to delivery
        </Button>
      </Actions>

      {dialog && (
        <LazyAddressFormDialog
          title={dialog === "billing" ? "Billing address" : "New delivery address"}
          onSave={saveAddress}
          onClose={() => setDialog(null)}
        />
      )}
    </Form>
  );
}

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xl};
`;

const Group = styled.fieldset<{ $muted?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  min-width: 0;
  margin: 0;
  padding: ${spacing.lg};
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};

  & > legend {
    padding-inline: ${spacing.xs};
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }

  & > p {
    display: flex;
    flex-direction: column;
    gap: ${spacing.xxs};
    margin: 0;
    font-size: ${fontSize.sm};
  }

  ${({ $muted }) =>
    $muted &&
    css`
      background: ${colors.surfaceRaised};
    `}

  ${breakpoints.md} {
    padding: ${spacing.xl};
  }
`;

const AddLink = styled.button`
  ${resetButton};
  ${focusRing};
  align-self: flex-start;
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.medium};

  &:hover {
    text-decoration: underline;
  }
`;

const Actions = styled.div`
  display: flex;
  justify-content: stretch;

  & > button {
    flex: 1;
  }

  ${breakpoints.md} {
    justify-content: flex-end;

    & > button {
      flex: none;
    }
  }
`;
