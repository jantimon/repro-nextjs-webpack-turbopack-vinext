import { useEffect, useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing } from "@example/theme";
import { Table } from "@example/ui";
import { getWeek, type StoreDetails } from "./storeDetails";

type StoreHoursTableProps = { store: StoreDetails };

export function StoreHoursTable({ store }: StoreHoursTableProps) {
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    setToday(new Date().getDay());
  }, []);

  const week = getWeek(store);
  const closedDays = week.filter((entry) => entry.hours === null).length;

  return (
    <section aria-labelledby="store-hours-title">
      <h2 id="store-hours-title">Opening hours</h2>
      <Table
        caption={`Opening hours of Cairnline ${store.name}`}
        columns={[
          { key: "day", label: "Day" },
          { key: "hours", label: "Hours", align: "end" },
        ]}
        rows={week.map((entry) => ({
          day: (
            <Day $today={entry.day === today}>
              {entry.label}
              {entry.day === today && " (today)"}
            </Day>
          ),
          hours: entry.hours ?? <Day $today={false}>Closed</Day>,
        }))}
        zebra
      />
      {(store.holidayNotes.length > 0 || closedDays > 0) && (
        <Notes>
          {closedDays > 0 && (
            <li>
              Closed {closedDays} {closedDays === 1 ? "day" : "days"} a week. Click &amp; collect
              orders wait for you until we reopen.
            </li>
          )}
          {store.holidayNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </Notes>
      )}
    </section>
  );
}

const Day = styled.span<{ $today: boolean }>`
  color: ${colors.textMuted};

  ${({ $today }) =>
    $today &&
    css`
      color: ${colors.primary};
      font-weight: ${fontWeight.bold};
    `}
`;

const Notes = styled.ul`
  display: grid;
  gap: ${spacing.xs};
  margin-top: ${spacing.md};
  padding: ${spacing.md};
  border-left: 3px solid ${colors.warning};
  background: ${colors.warningSubtle};
  font-size: ${fontSize.sm};
`;
