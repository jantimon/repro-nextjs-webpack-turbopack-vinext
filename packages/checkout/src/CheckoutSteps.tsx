import Link from "next/link";
import { css, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  motion,
  radius,
  spacing,
} from "@example/theme";
import { type CheckoutStepId, checkoutSteps } from "./checkoutData";

type StepState = "done" | "current" | "upcoming";

type CheckoutStepsProps = { current: CheckoutStepId };

export function CheckoutSteps({ current }: CheckoutStepsProps) {
  const currentIndex = checkoutSteps.findIndex((step) => step.id === current);

  return (
    <nav aria-label="Checkout steps">
      <List>
        {checkoutSteps.map((step, index) => {
          const state: StepState =
            index < currentIndex ? "done" : index === currentIndex ? "current" : "upcoming";
          const marker = <Marker $state={state}>{state === "done" ? "✓" : index + 1}</Marker>;
          return (
            <Step
              key={step.id}
              $state={state}
              aria-current={state === "current" ? "step" : undefined}
            >
              {state === "done" ? (
                <Link href={step.href}>
                  {marker}
                  <span>{step.label}</span>
                </Link>
              ) : (
                <span>
                  {marker}
                  <span>{step.label}</span>
                </span>
              )}
            </Step>
          );
        })}
      </List>
    </nav>
  );
}

const markerColors: Record<StepState, { background: string; text: string }> = {
  done: { background: colors.success, text: colors.textInverse },
  current: { background: colors.primary, text: colors.textInverse },
  upcoming: { background: colors.surfaceRaised, text: colors.textMuted },
};

const List = styled.ol`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${spacing.xs};
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Step = styled.li<{ $state: StepState }>`
  padding-top: ${spacing.sm};
  border-top: 3px solid
    ${({ $state }) => ($state === "upcoming" ? colors.border : markerColors[$state].background)};
  color: ${({ $state }) => ($state === "upcoming" ? colors.textMuted : colors.text)};
  font-size: ${fontSize.xs};

  & > a,
  & > span {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: ${spacing.xs};
    color: inherit;
    text-decoration: none;
  }

  & > a {
    ${focusRing};
    border-radius: ${radius.sm};
  }

  & > a:hover > span:last-child {
    text-decoration: underline;
  }

  ${({ $state }) =>
    $state === "current" &&
    css`
      font-weight: ${fontWeight.bold};
    `}

  ${breakpoints.md} {
    font-size: ${fontSize.sm};

    & > a,
    & > span {
      flex-direction: row;
      align-items: center;
    }
  }
`;

const Marker = styled.span<{ $state: StepState }>`
  display: inline-grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: ${radius.pill};
  background: ${({ $state }) => markerColors[$state].background};
  color: ${({ $state }) => markerColors[$state].text};
  font-size: ${fontSize.xs};
  transition: background-color ${motion.normal};
`;
