import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Icon, type IconName } from "@example/ui";

const steps: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "check",
    title: "Confirmation by email",
    text: "Arrives within a few minutes. Check your spam folder if it does not.",
  },
  {
    icon: "store",
    title: "We pack your order",
    text: "Our warehouse team packs it in recycled cardboard, without plastic fillers.",
  },
  {
    icon: "truck",
    title: "On its way",
    text: "You get a tracking link as soon as the parcel leaves us.",
  },
];

export function ConfirmationNextSteps() {
  return (
    <section aria-labelledby="next-steps-title">
      <h2 id="next-steps-title">What happens next</h2>
      <List>
        {steps.map((step, index) => (
          <Step key={step.title}>
            <Icon name={step.icon} size={24} />
            <span>Step {index + 1}</span>
            <strong>{step.title}</strong>
            <p>{step.text}</p>
          </Step>
        ))}
      </List>
    </section>
  );
}

const List = styled.ol`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};
  margin: ${spacing.md} 0 0;
  padding: 0;
  list-style: none;

  ${breakpoints.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const Step = styled.li`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
  padding: ${spacing.lg};
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};

  & > svg {
    color: ${colors.primary};
  }

  & > span {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
    text-transform: uppercase;
  }

  & > strong {
    font-weight: ${fontWeight.bold};
  }

  & > p {
    margin: 0;
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }
`;
