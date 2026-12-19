import { css, styled } from "@yak/react";
import { colors, fontSize, radius, spacing, visuallyHidden } from "@example/theme";
import { Chip, ScrollArea } from "@example/ui";
import { eveningDays } from "./checkoutData";

export type DeliverySlot = { dayId: string; time: string };

type DeliverySlotPickerProps = {
  value: DeliverySlot | null;
  onChange: (slot: DeliverySlot) => void;
};

export function DeliverySlotPicker({ value, onChange }: DeliverySlotPickerProps) {
  const selectedDay =
    eveningDays.find((day) => day.id === value?.dayId) ??
    eveningDays.find((day) => day.slots.some((slot) => !slot.full)) ??
    eveningDays[0];

  if (!selectedDay) {
    return null;
  }

  const pickDay = (dayId: string) => {
    const day = eveningDays.find((item) => item.id === dayId);
    const firstFree = day?.slots.find((slot) => !slot.full);
    if (day && firstFree) {
      onChange({ dayId: day.id, time: firstFree.time });
    }
  };

  return (
    <Group>
      <legend>Choose your evening</legend>
      <ScrollArea label="Delivery days">
        <Row $wrap={false}>
          {eveningDays.map((day) => (
            <Chip key={day.id} selected={day.id === selectedDay.id} onClick={() => pickDay(day.id)}>
              {day.label}
            </Chip>
          ))}
        </Row>
      </ScrollArea>
      <Row $wrap aria-label={`Time slots on ${selectedDay.label}`}>
        {selectedDay.slots.map((slot) =>
          slot.full ? (
            <s key={slot.time}>
              {slot.time} <span>fully booked</span>
            </s>
          ) : (
            <Chip
              key={slot.time}
              selected={value?.dayId === selectedDay.id && value.time === slot.time}
              onClick={() => onChange({ dayId: selectedDay.id, time: slot.time })}
            >
              {slot.time}
            </Chip>
          ),
        )}
      </Row>
    </Group>
  );
}

const Group = styled.fieldset`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  min-width: 0;
  margin: 0;
  padding: ${spacing.md};
  border: 0;
  border-radius: ${radius.md};
  background: ${colors.surfaceRaised};

  & > legend {
    ${visuallyHidden};
  }
`;

const Row = styled.div<{ $wrap: boolean }>`
  display: flex;
  flex-wrap: ${({ $wrap }) => ($wrap ? "wrap" : "nowrap")};
  align-items: center;
  gap: ${spacing.sm};
  padding-block: ${spacing.xs};

  & > s {
    padding: ${spacing.xs} ${spacing.md};
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  ${({ $wrap }) =>
    !$wrap &&
    css`
      width: max-content;
    `}
`;
