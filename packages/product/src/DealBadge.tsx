import { useState } from "react";
import { styled } from "@yak/react";
import { focusRing, resetButton, spacing } from "@example/theme";
import { Badge } from "@example/ui";
import { DealCountdown } from "./DealCountdown";
import { LazyDealInfoDialog } from "./LazyDealInfoDialog";

type DealBadgeProps = { endsAt: string };

export function DealBadge({ endsAt }: DealBadgeProps) {
  const [infoOpen, setInfoOpen] = useState(false);
  return (
    <Wrapper>
      <button type="button" aria-label="Deal conditions" onClick={() => setInfoOpen(true)}>
        <Badge tone="sale">Deal</Badge>
      </button>
      <DealCountdown endsAt={endsAt} />
      {infoOpen && <LazyDealInfoDialog endsAt={endsAt} onClose={() => setInfoOpen(false)} />}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.sm};

  & > button {
    ${resetButton};
    ${focusRing};
    display: inline-flex;
  }
`;
