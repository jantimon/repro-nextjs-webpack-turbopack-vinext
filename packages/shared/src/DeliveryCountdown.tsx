import { useEffect, useState } from "react";
import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing } from "@example/theme";
import { Icon } from "@example/ui";

const CUTOFF_HOUR = 18;

function minutesUntilCutoff(now: Date): number {
  const cutoff = new Date(now);
  cutoff.setHours(CUTOFF_HOUR, 0, 0, 0);
  return Math.floor((cutoff.getTime() - now.getTime()) / 60000);
}

export function DeliveryCountdown() {
  const [minutesLeft, setMinutesLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setMinutesLeft(minutesUntilCutoff(new Date()));
    tick();
    const interval = window.setInterval(tick, 30000);
    return () => window.clearInterval(interval);
  }, []);

  if (minutesLeft === null) {
    return null;
  }

  const beforeCutoff = minutesLeft > 0;
  const hours = Math.floor(minutesLeft / 60);
  const minutes = minutesLeft % 60;

  return (
    <Note $urgent={beforeCutoff && minutesLeft < 60}>
      <Icon name="truck" size={18} />
      {beforeCutoff ? (
        <span>
          Order within <Time>{hours > 0 ? `${hours} h ${minutes} min` : `${minutes} min`}</Time> for
          delivery tomorrow
        </span>
      ) : (
        <span>Order now for delivery the day after tomorrow</span>
      )}
    </Note>
  );
}

const Note = styled.p<{ $urgent: boolean }>`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  padding-block: ${spacing.sm};
  color: ${colors.text};
  font-size: ${fontSize.sm};

  & > svg {
    color: ${({ $urgent }) => ($urgent ? colors.warning : colors.success)};
  }
`;

const Time = styled.strong`
  color: ${colors.success};
  font-weight: ${fontWeight.bold};
  font-variant-numeric: tabular-nums;
`;
