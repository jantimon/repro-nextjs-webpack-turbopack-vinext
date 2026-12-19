import { type FormEvent, useState } from "react";
import { css, styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { OpeningHours } from "@example/shared";
import { colors, fontSize, fontWeight, radius, spacing, surface, truncate } from "@example/theme";
import { Button, Dialog, RadioGroup, Select } from "@example/ui";
import { repairDays, repairOptions, repairStores } from "./productMedia";

type RepairBookingDialogProps = { onClose: () => void; productName: string };

export default function RepairBookingDialog({ onClose, productName }: RepairBookingDialogProps) {
  const [repairId, setRepairId] = useState(repairOptions[0]?.id ?? "");
  const [storeId, setStoreId] = useState(repairStores[0]?.id ?? "");
  const [day, setDay] = useState(repairDays[0] ?? "");
  const [booked, setBooked] = useState(false);
  const repair = repairOptions.find((option) => option.id === repairId);
  const store = repairStores.find((option) => option.id === storeId);

  function submit(event: FormEvent) {
    event.preventDefault();
    setBooked(true);
  }

  if (booked && repair && store) {
    return (
      <Dialog open onClose={onClose} title="Repair booked" size="sm">
        <Confirmation>
          <p>
            <strong>{repair.title}</strong> for your {productName}
          </p>
          <p>
            Hand it in at {store.name}, {store.street}, on {day}. It is usually ready after{" "}
            {repair.days} working days; we email you when you can pick it up.
          </p>
          <Button fullWidth onClick={onClose}>
            Done
          </Button>
        </Confirmation>
      </Dialog>
    );
  }

  return (
    <Dialog open onClose={onClose} title="Book a repair">
      <Form onSubmit={submit}>
        <Step>
          <legend>What needs fixing on your {productName}?</legend>
          <RadioGroup
            name="repair"
            value={repairId}
            onChange={setRepairId}
            options={repairOptions.map((option) => ({
              value: option.id,
              title: (
                <>
                  {option.title}
                  <Cost $free={option.price === 0}>
                    {option.price === 0 ? "Free" : `from ${formatPrice(option.price)}`}
                  </Cost>
                </>
              ),
              description: option.description,
            }))}
          />
        </Step>
        <Step>
          <legend>Where do you hand it in?</legend>
          <Select
            label="Store"
            value={storeId}
            onChange={setStoreId}
            options={repairStores.map((option) => ({ value: option.id, label: option.name }))}
          />
          {store && <OpeningHours hours={store.hours} />}
          <Select
            label="Day"
            value={day}
            onChange={setDay}
            options={repairDays.map((option) => ({ value: option, label: option }))}
          />
        </Step>
        <Button type="submit" fullWidth disabled={!repair || !store}>
          Book repair
          {repair && repair.price > 0 ? ` · pay ${formatPrice(repair.price)} in store` : ""}
        </Button>
      </Form>
    </Dialog>
  );
}

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xl};
`;

const Step = styled.fieldset`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  min-width: 0;
  border: 0;

  & > legend {
    ${truncate};
    max-width: 100%;
    margin-bottom: ${spacing.sm};
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }
`;

const Cost = styled.span<{ $free: boolean }>`
  margin-left: ${spacing.sm};
  padding: 0 ${spacing.xs};
  border-radius: ${radius.sm};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};

  ${({ $free }) =>
    $free &&
    css`
      background: ${colors.successSubtle};
      color: ${colors.success};
      font-weight: ${fontWeight.bold};
    `}
`;

const Confirmation = styled.div`
  ${surface};
  display: grid;
  gap: ${spacing.md};
  padding: ${spacing.lg};
  font-size: ${fontSize.sm};
`;
