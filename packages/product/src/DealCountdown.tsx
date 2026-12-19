import { useEffect, useState } from "react";
import { styled } from "@yak/react";
import { colors, fontSize, fontWeight } from "@example/theme";

const LAST_HOUR = 60 * 60;

function formatRemaining(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return [hours, minutes, seconds % 60].map((part) => String(part).padStart(2, "0")).join(":");
}

export function DealCountdown({ endsAt }: { endsAt: string }) {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const end = Date.parse(endsAt);
    const tick = () => setRemaining(Math.max(0, Math.floor((end - Date.now()) / 1000)));
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [endsAt]);

  if (remaining === 0) {
    return <Label>Deal ended</Label>;
  }

  return (
    <Label>
      Ends in{" "}
      <Time dateTime={endsAt} $urgent={remaining !== null && remaining < LAST_HOUR}>
        {remaining === null ? "--:--:--" : formatRemaining(remaining)}
      </Time>
    </Label>
  );
}

const Label = styled.span`
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;

const Time = styled.time<{ $urgent: boolean }>`
  color: ${({ $urgent }) => ($urgent ? colors.sale : colors.text)};
  font-weight: ${fontWeight.bold};
  font-variant-numeric: tabular-nums;
`;
