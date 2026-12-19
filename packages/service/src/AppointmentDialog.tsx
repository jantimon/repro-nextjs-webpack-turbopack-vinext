import { useState, type FormEvent } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing, surface } from "@example/theme";
import { Button, Chip, Dialog, RadioGroup, TextField } from "@example/ui";
import {
  appointmentDays,
  appointmentTimes,
  serviceInfo,
  type StoreDetails,
  type StoreService,
} from "./storeDetails";

type AppointmentDialogProps = {
  store: StoreDetails;
  initialService: StoreService;
  onClose: () => void;
};

// Same seed per store and day, so the booked-out times stay stable between renders.
function isBookedOut(storeId: string, day: string, time: string): boolean {
  const seed = [...`${storeId}${day}${time}`].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return seed % 4 === 0;
}

export default function AppointmentDialog({
  store,
  initialService,
  onClose,
}: AppointmentDialogProps) {
  const [service, setService] = useState<StoreService>(initialService);
  const [day, setDay] = useState(appointmentDays[0] ?? "");
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const services = store.services.filter((entry) => entry !== "rental");
  const canSubmit = time !== null && name.trim() !== "" && phone.trim() !== "";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (canSubmit) {
      setConfirmed(true);
    }
  };

  if (confirmed) {
    return (
      <Dialog open onClose={onClose} title="Appointment booked">
        <Confirmation>
          <strong>{serviceInfo[service].label}</strong>
          <span>
            {day} at {time}, Cairnline {store.name}
          </span>
          <span>We send a reminder by text message to {phone} the day before.</span>
        </Confirmation>
        <Button onClick={onClose} fullWidth>
          Done
        </Button>
      </Dialog>
    );
  }

  return (
    <Dialog open onClose={onClose} title={`Book an appointment in ${store.name}`}>
      <form onSubmit={handleSubmit}>
        <Group>
          <legend>Service</legend>
          <RadioGroup
            name="appointment-service"
            value={service}
            options={services.map((entry) => ({
              value: entry,
              title: serviceInfo[entry].label,
              description: `${serviceInfo[entry].duration} · ${serviceInfo[entry].price}`,
            }))}
            onChange={(value) => setService(services.find((entry) => entry === value) ?? service)}
          />
        </Group>
        <Group>
          <legend>Day</legend>
          <Chips>
            {appointmentDays.map((entry) => (
              <Chip
                key={entry}
                selected={entry === day}
                onClick={() => {
                  setDay(entry);
                  setTime(null);
                }}
              >
                {entry}
              </Chip>
            ))}
          </Chips>
        </Group>
        <Group>
          <legend>Time</legend>
          <Chips>
            {appointmentTimes.map((entry) => {
              const bookedOut = isBookedOut(store.id, day, entry);
              return (
                <Slot key={entry} $bookedOut={bookedOut}>
                  <Chip
                    selected={entry === time}
                    onClick={bookedOut ? undefined : () => setTime(entry)}
                  >
                    {entry}
                    {bookedOut && " · full"}
                  </Chip>
                </Slot>
              );
            })}
          </Chips>
        </Group>
        <Group>
          <legend>Your details</legend>
          <TextField
            label="Name"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <TextField
            label="Mobile number"
            type="tel"
            autoComplete="tel"
            hint="For the reminder the day before"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
        </Group>
        <Button type="submit" fullWidth disabled={!canSubmit}>
          {time ? `Book ${day}, ${time}` : "Choose a time"}
        </Button>
      </form>
    </Dialog>
  );
}

const Group = styled.fieldset`
  display: grid;
  gap: ${spacing.sm};
  margin: 0 0 ${spacing.lg};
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
  gap: ${spacing.xs};
`;

const Slot = styled.span<{ $bookedOut: boolean }>`
  ${({ $bookedOut }) =>
    $bookedOut &&
    css`
      opacity: 0.45;
      text-decoration: line-through;
      pointer-events: none;
    `}
`;

const Confirmation = styled.p`
  ${surface};
  display: grid;
  gap: ${spacing.xs};
  margin-bottom: ${spacing.lg};
  padding: ${spacing.lg};
  border-color: ${colors.success};
  background: ${colors.successSubtle};
  color: ${colors.text};
  font-size: ${fontSize.sm};

  strong {
    color: ${colors.success};
    font-size: ${fontSize.md};
  }
`;
