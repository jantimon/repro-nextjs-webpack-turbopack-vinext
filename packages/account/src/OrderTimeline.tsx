import { css, styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { VisuallyHidden } from "@example/ui";
import { formatDate, type Order } from "./accountData";

type StepState = "done" | "current" | "upcoming";

const stateLabels: Record<StepState, string> = {
  done: "Completed",
  current: "Current step",
  upcoming: "Not yet",
};

function getSteps(order: Order) {
  const dates = [order.placedAt, order.packedAt, order.shippedAt, order.deliveredAt];
  const reached = dates.filter((date) => date !== undefined).length - 1;
  const finished = order.status === "delivered";
  return ["Ordered", "Packed", "Shipped", "Delivered"].map((label, index) => {
    const state: StepState =
      index < reached || finished ? "done" : index === reached ? "current" : "upcoming";
    return { label, date: dates[index], state };
  });
}

export function OrderTimeline({ order }: { order: Order }) {
  if (order.status === "returned") {
    return null;
  }

  return (
    <section aria-labelledby="order-timeline-title">
      <VisuallyHidden>
        <h2 id="order-timeline-title">Order progress</h2>
      </VisuallyHidden>
      <Steps>
        {getSteps(order).map((step) => (
          <Step key={step.label} $state={step.state}>
            <Marker $state={step.state} aria-hidden="true" />
            <VisuallyHidden>{stateLabels[step.state]}: </VisuallyHidden>
            <strong>{step.label}</strong>
            <span>{step.date ? formatDate(step.date) : "Pending"}</span>
          </Step>
        ))}
      </Steps>
    </section>
  );
}

const Steps = styled.ol`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  margin: 0;
  padding: 0;
  list-style: none;

  ${breakpoints.md} {
    flex-direction: row;
    gap: 0;
  }
`;

const Step = styled.li<{ $state: StepState }>`
  position: relative;
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  column-gap: ${spacing.sm};
  color: ${({ $state }) => ($state === "upcoming" ? colors.textMuted : colors.text)};
  font-size: ${fontSize.sm};

  span {
    grid-column: 2;
    color: ${colors.textMuted};
  }

  ${({ $state }) =>
    $state === "current" &&
    css`
      font-weight: ${fontWeight.bold};
    `}

  ${breakpoints.md} {
    flex: 1;
    grid-template-columns: minmax(0, 1fr);
    row-gap: ${spacing.xs};
    text-align: center;
    justify-items: center;

    span {
      grid-column: 1;
    }
  }
`;

const Marker = styled.span<{ $state: StepState }>`
  grid-row: span 2;
  width: 16px;
  height: 16px;
  margin-top: ${spacing.xxs};
  border: 2px solid ${({ $state }) => ($state === "upcoming" ? colors.border : colors.success)};
  border-radius: ${radius.pill};
  background: ${({ $state }) => ($state === "done" ? colors.success : colors.surface)};

  ${breakpoints.md} {
    grid-row: auto;
  }
`;
