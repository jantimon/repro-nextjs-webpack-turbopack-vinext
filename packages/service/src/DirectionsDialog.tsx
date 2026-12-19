import { useState } from "react";
import { css, styled } from "@yak/react";
import { fontSize, spacing } from "@example/theme";
import { Dialog, SegmentedControl } from "@example/ui";
import type { StoreDetails, TravelMode } from "./storeDetails";

type DirectionsDialogProps = { store: StoreDetails; onClose: () => void };

const modes: { value: TravelMode; label: string }[] = [
  { value: "car", label: "Car" },
  { value: "train", label: "Train" },
  { value: "bike", label: "Bike" },
];

export default function DirectionsDialog({ store, onClose }: DirectionsDialogProps) {
  const [mode, setMode] = useState<TravelMode>("train");
  const route = store.directions[mode];

  return (
    <Dialog open onClose={onClose} title={`Directions to ${store.name}`} size="sm">
      <SegmentedControl
        label="Travel by"
        value={mode}
        options={modes}
        onChange={(value) =>
          setMode(modes.find((option) => option.value === value)?.value ?? "train")
        }
      />
      <Summary>{route.duration}</Summary>
      <Steps $single={route.steps.length === 1}>
        {route.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </Steps>
    </Dialog>
  );
}

const Summary = styled.p`
  margin-block: ${spacing.md} ${spacing.sm};
  font-size: ${fontSize.sm};
`;

const Steps = styled.ol<{ $single: boolean }>`
  display: grid;
  gap: ${spacing.sm};
  padding-left: ${spacing.xl};
  list-style: decimal;

  ${({ $single }) =>
    $single &&
    css`
      padding-left: 0;
      list-style: none;
    `}
`;
