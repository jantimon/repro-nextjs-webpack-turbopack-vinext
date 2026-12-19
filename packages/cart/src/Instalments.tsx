import { useState } from "react";
import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { colors, fontSize } from "@example/theme";
import { InstalmentsDialog } from "./InstalmentsDialog";
import { instalmentPlans, instalmentsFrom, monthlyRate } from "./serviceData";

type InstalmentsProps = { total: number };

export function Instalments({ total }: InstalmentsProps) {
  const [open, setOpen] = useState(false);
  if (total < instalmentsFrom) {
    return null;
  }

  const longestPlan = instalmentPlans[instalmentPlans.length - 1];
  const lowestRate = monthlyRate(total, longestPlan);

  return (
    <>
      <Hint>
        Or from {formatPrice(lowestRate)}/month in instalments.{" "}
        <button type="button" onClick={() => setOpen(true)}>
          Details
        </button>
      </Hint>
      <InstalmentsDialog total={total} open={open} onClose={() => setOpen(false)} />
    </>
  );
}

const Hint = styled.p`
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  & button {
    border: 0;
    background: none;
    padding: 0;
    color: ${colors.primary};
    font: inherit;
    text-decoration: underline;
    cursor: pointer;
  }
`;
