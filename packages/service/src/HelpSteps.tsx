import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing } from "@example/theme";
import type { HelpStep } from "./helpArticles";

type HelpStepsProps = { steps: HelpStep[] };

export function HelpSteps({ steps }: HelpStepsProps) {
  return (
    <List>
      {steps.map((step, index) => (
        <Step key={step.title} $last={index === steps.length - 1}>
          <span aria-hidden="true">{index + 1}</span>
          <div>
            <strong>{step.title}</strong>
            <p>{step.text}</p>
          </div>
        </Step>
      ))}
    </List>
  );
}

const List = styled.ol`
  display: grid;
  margin-block: ${spacing.md};
`;

const Step = styled.li<{ $last: boolean }>`
  position: relative;
  display: grid;
  grid-template-columns: 32px 1fr;
  gap: ${spacing.md};
  padding-bottom: ${({ $last }) => ($last ? "0" : spacing.lg)};

  > span {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: ${colors.primary};
    color: ${colors.textInverse};
    font-weight: ${fontWeight.bold};
  }

  &::before {
    content: "";
    position: absolute;
    top: 32px;
    bottom: 0;
    left: 15px;
    display: ${({ $last }) => ($last ? "none" : "block")};
    border-left: 2px solid ${colors.border};
  }

  p {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }
`;
