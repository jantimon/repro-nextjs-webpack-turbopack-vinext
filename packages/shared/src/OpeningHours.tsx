import { Fragment, useEffect, useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing } from "@example/theme";
import type { OpeningSlot } from "./helpContent";

type OpeningHoursProps = { hours: OpeningSlot[] };

function toMinutes(time: string): number {
  const [hours = 0, minutes = 0] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function isOpen(hours: OpeningSlot[], now: Date): boolean {
  const minutes = now.getHours() * 60 + now.getMinutes();
  return hours.some(
    (slot) =>
      slot.days.includes(now.getDay()) &&
      minutes >= toMinutes(slot.opens) &&
      minutes < toMinutes(slot.closes),
  );
}

export function OpeningHours({ hours }: OpeningHoursProps) {
  const [openNow, setOpenNow] = useState<boolean | null>(null);

  useEffect(() => {
    setOpenNow(isOpen(hours, new Date()));
  }, [hours]);

  return (
    <div>
      {openNow !== null && <Status $open={openNow}>{openNow ? "Open now" : "Closed now"}</Status>}
      <Hours>
        {hours.map((slot) => (
          <Fragment key={slot.label}>
            <dt>{slot.label}</dt>
            <dd>
              {slot.opens}–{slot.closes}
            </dd>
          </Fragment>
        ))}
      </Hours>
    </div>
  );
}

const Status = styled.p<{ $open: boolean }>`
  margin-bottom: ${spacing.xs};
  color: ${colors.danger};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};

  ${({ $open }) =>
    $open &&
    css`
      color: ${colors.success};
    `}
`;

const Hours = styled.dl`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: ${spacing.xxs} ${spacing.md};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  font-variant-numeric: tabular-nums;
`;
