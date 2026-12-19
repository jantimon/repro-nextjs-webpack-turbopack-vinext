import { useEffect, useState } from "react";
import { keyframes, styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, spacing, zIndex } from "@example/theme";
import { saleEndsAt } from "./campaignContent";

const DAY = 24 * 60 * 60 * 1000;

export function DealsCountdownBar() {
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    const update = () =>
      setDaysLeft(Math.max(0, Math.ceil((Date.parse(saleEndsAt) - Date.now()) / DAY)));
    update();
    const interval = window.setInterval(update, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  if (daysLeft === null || daysLeft === 0) {
    return null;
  }

  return (
    <Bar role="status">
      <Dot aria-hidden />
      {daysLeft === 1 ? "Last day of the winter sale" : `Winter sale ends in ${daysLeft} days`}
    </Bar>
  );
}

const pulse = keyframes`
  50% {
    opacity: 0.3;
  }
`;

const Bar = styled.p`
  position: sticky;
  bottom: 0;
  z-index: ${zIndex.sticky};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${spacing.sm};
  padding: ${spacing.sm} ${spacing.lg};
  background: ${colors.sale};
  color: ${colors.textInverse};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};

  ${breakpoints.md} {
    position: static;
    font-size: ${fontSize.md};
  }
`;

const Dot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
  animation: ${pulse} 1.6s ease-in-out infinite;

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;
