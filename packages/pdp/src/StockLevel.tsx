import { useState } from "react";
import { styled } from "@yak/react";
import { StockCount } from "@example/product";
import { colors, focusRing, fontSize, fontWeight, resetButton, spacing } from "@example/theme";
import { LazyNotifyMeDialog } from "./LazyNotifyMeDialog";

type Level = "out" | "low" | "in";

type StockLevelProps = { stock: number; sizes?: string[] };

const LOW_STOCK = 5;

const levelColors: Record<Level, string> = {
  out: colors.danger,
  low: colors.warning,
  in: colors.success,
};

export function StockLevel({ stock, sizes = [] }: StockLevelProps) {
  const [notifyOpen, setNotifyOpen] = useState(false);
  const level: Level = stock === 0 ? "out" : stock < LOW_STOCK ? "low" : "in";

  if (level !== "out") {
    return (
      <Status $level={level}>
        <StockCount stock={stock} />
      </Status>
    );
  }

  return (
    <>
      <Status $level={level}>
        Out of stock online
        <NotifyButton type="button" aria-haspopup="dialog" onClick={() => setNotifyOpen(true)}>
          Notify me
        </NotifyButton>
      </Status>
      {notifyOpen && <LazyNotifyMeDialog sizes={sizes} onClose={() => setNotifyOpen(false)} />}
    </>
  );
}

const Status = styled.div<{ $level: Level }>`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  color: ${({ $level }) => levelColors[$level]};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.medium};

  &::before {
    content: "";
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: currentColor;
  }
`;

const NotifyButton = styled.button`
  ${resetButton};
  ${focusRing};
  margin-left: auto;
  color: ${colors.primary};
  text-decoration: underline;
  text-underline-offset: 3px;

  &:hover {
    color: ${colors.primaryHover};
  }
`;
