import { styled } from "@yak/react";
import { spacing } from "@example/theme";
import { EmptyState } from "@example/ui";

const steps = [
  "Open a category or search for a product.",
  "Tick 'Compare' on up to four products of the same kind.",
  "Open the comparison bar at the bottom of the page.",
];

export function CompareEmpty() {
  return (
    <EmptyState illustration="compass" title="Nothing to compare yet">
      <Steps>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </Steps>
    </EmptyState>
  );
}

const Steps = styled.ol`
  display: grid;
  gap: ${spacing.xs};
  padding-left: ${spacing.lg};
  text-align: left;
`;
