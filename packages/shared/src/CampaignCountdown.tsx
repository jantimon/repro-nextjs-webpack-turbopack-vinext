import { useEffect, useState } from "react";
import { keyframes, styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

type CampaignCountdownProps = { endsAt: string };

export function CampaignCountdown({ endsAt }: CampaignCountdownProps) {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const end = Date.parse(endsAt);
    const tick = () => setRemaining(Math.max(0, end - Date.now()));
    tick();
    const interval = window.setInterval(tick, 60 * 1000);
    return () => window.clearInterval(interval);
  }, [endsAt]);

  if (remaining === 0) {
    return <Wrapper>Campaign ended</Wrapper>;
  }

  const days = remaining === null ? null : Math.floor(remaining / DAY);
  const hours = remaining === null ? null : Math.floor((remaining % DAY) / HOUR);
  const lastDay = days === 0;

  return (
    <Wrapper>
      Ends in
      <Unit dateTime={endsAt} data-last-day={lastDay} $lastDay={lastDay}>
        {days ?? "–"} <span>days</span>
      </Unit>
      <Unit dateTime={endsAt} data-last-day={lastDay} $lastDay={lastDay}>
        {hours ?? "–"} <span>hours</span>
      </Unit>
    </Wrapper>
  );
}

const pulse = keyframes`
  50% {
    opacity: 0.6;
  }
`;

const Wrapper = styled.p`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.sm};
  color: ${colors.textInverse};
  font-size: ${fontSize.sm};
`;

const Unit = styled.time<{ $lastDay: boolean }>`
  padding: ${spacing.xs} ${spacing.sm};
  border-radius: ${radius.sm};
  background: ${({ $lastDay }) => ($lastDay ? colors.sale : colors.surface)};
  color: ${({ $lastDay }) => ($lastDay ? colors.textInverse : colors.text)};
  font-size: ${fontSize.lg};
  font-weight: ${fontWeight.bold};
  font-variant-numeric: tabular-nums;

  &[data-last-day="true"] {
    animation: ${pulse} 1.6s ease-in-out infinite;
  }

  & > span {
    font-size: ${fontSize.xs};
    font-weight: ${fontWeight.regular};
  }

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;
