import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { fontSize, spacing } from "@example/theme";
import { DefinitionList, Dialog } from "@example/ui";
import { instalmentPlans, monthlyRate } from "./serviceData";

type InstalmentsDialogProps = {
  total: number;
  open: boolean;
  onClose: () => void;
};

export function InstalmentsDialog({ total, open, onClose }: InstalmentsDialogProps) {
  const items = instalmentPlans.map((plan) => ({
    term: `${plan.months} months`,
    value: `${formatPrice(monthlyRate(total, plan))} / month${plan.interest === 0 ? " · 0% interest" : ` · ${plan.interest}% APR`}`,
  }));

  return (
    <Dialog open={open} onClose={onClose} title="Pay in instalments" size="sm">
      <p>Spread the cost of your order of {formatPrice(total)} over several months.</p>
      <DefinitionList items={items} />
      <SmallPrint>
        Subject to a credit check by our payment partner. Choose the plan at checkout; you can pay
        off the rest early at any time without fees.
      </SmallPrint>
    </Dialog>
  );
}

const SmallPrint = styled.p`
  margin-top: ${spacing.md};
  font-size: ${fontSize.xs};
`;
