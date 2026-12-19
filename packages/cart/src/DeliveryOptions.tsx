import { useState } from "react";
import { css, styled } from "@yak/react";
import { spacing } from "@example/theme";
import { RadioGroup } from "@example/ui";
import { DeliveryOptionRow } from "./DeliveryOptionRow";
import { expressDeliveryFee, standardDeliveryFee } from "./serviceData";
import type { Store } from "./storeData";

type DeliveryOptionsProps = {
  deliveryDays: number;
  pickupStore?: Store;
};

export function DeliveryOptions({ deliveryDays, pickupStore }: DeliveryOptionsProps) {
  const [choice, setChoice] = useState(pickupStore ? "pickup" : "standard");
  const options = [
    {
      value: "standard",
      title: (
        <DeliveryOptionRow
          title="Standard delivery"
          price={standardDeliveryFee}
          when={`In ${deliveryDays}–${deliveryDays + 1} working days`}
        />
      ),
    },
    {
      value: "express",
      title: (
        <DeliveryOptionRow
          title="Express delivery"
          price={expressDeliveryFee}
          when="Next working day if ordered by 16:00"
        />
      ),
    },
  ];
  if (pickupStore) {
    options.unshift({
      value: "pickup",
      title: (
        <DeliveryOptionRow
          title={`Pick up in ${pickupStore.name}`}
          price={0}
          when={`Today from ${pickupStore.pickupFrom}`}
        />
      ),
    });
  }

  return (
    <Options $withPickup={Boolean(pickupStore)}>
      <h3>How would you like to get it?</h3>
      <RadioGroup name="delivery-option" value={choice} options={options} onChange={setChoice} />
    </Options>
  );
}

const Options = styled.div<{ $withPickup: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  margin-top: ${spacing.lg};

  ${({ $withPickup }) =>
    !$withPickup &&
    css`
      margin-top: ${spacing.xl};
    `}
`;
