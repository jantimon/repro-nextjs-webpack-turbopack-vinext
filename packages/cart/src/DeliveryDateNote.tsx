import { useEffect, useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize } from "@example/theme";
import { Icon, IconButton } from "@example/ui";
import { LazyDeliveryInfoDialog } from "./LazyDeliveryInfoDialog";

type DeliveryDateNoteProps = { deliveryDays: number; inStock: boolean };

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
});

function addWorkingDays(start: Date, days: number): Date {
  const date = new Date(start);
  let remaining = days;
  while (remaining > 0) {
    date.setDate(date.getDate() + 1);
    const weekday = date.getDay();
    if (weekday !== 0 && weekday !== 6) {
      remaining -= 1;
    }
  }
  return date;
}

export function DeliveryDateNote({ deliveryDays, inStock }: DeliveryDateNoteProps) {
  const days = inStock ? deliveryDays : deliveryDays + 10;
  const [date, setDate] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);

  // The date depends on today, so it is set after mount to keep server and client HTML equal.
  useEffect(() => {
    setDate(dateFormat.format(addWorkingDays(new Date(), days)));
  }, [days]);

  return (
    <>
      <Note $late={!inStock || days > 3}>
        {date ? `Delivered ${date}` : `Delivered in ${days} working days`}
        {!inStock && " · back in stock soon"}
        <IconButton
          size="sm"
          label="Delivery times and costs"
          icon={<Icon name="info" size={16} />}
          onClick={() => setInfoOpen(true)}
        />
      </Note>
      {infoOpen && <LazyDeliveryInfoDialog onClose={() => setInfoOpen(false)} />}
    </>
  );
}

const Note = styled.p<{ $late: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.25em;
  color: ${colors.success};
  font-size: ${fontSize.sm};

  ${({ $late }) =>
    $late &&
    css`
      color: ${colors.warning};
    `}
`;
