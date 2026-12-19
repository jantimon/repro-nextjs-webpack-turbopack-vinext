import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
  spacing,
} from "@example/theme";
import { TextLink } from "@example/ui";
import { RepairStep } from "./RepairStep";
import { repairPricesFrom, repairSteps } from "./sectionContent";

export function RepairServiceTeaser() {
  return (
    <Wrapper aria-labelledby="repair-service-title">
      <div>
        <h2 id="repair-service-title">Repair instead of replace</h2>
        <p>
          Our workshop fixes tents, packs, jackets and boots, whichever shop you bought them from.
        </p>
        <Prices>
          {repairPricesFrom.map((entry) => (
            <div key={entry.item}>
              <dt>{entry.item}</dt>
              <dd>from {formatPrice(entry.price)}</dd>
            </div>
          ))}
        </Prices>
        <TextLink href="/help/repairs" withArrow>
          How repairs work
        </TextLink>
      </div>
      <ol>
        {repairSteps.map((step, index) => (
          <RepairStep
            key={step.title}
            number={index + 1}
            icon={step.icon}
            title={step.title}
            text={step.text}
            current={index === 0}
          />
        ))}
      </ol>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: grid;
  gap: ${spacing.xl};
  padding-block: ${spacing.xl};
  border-top: 1px solid ${colors.border};

  & > div {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: ${spacing.md};
  }

  & h2 {
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }

  & > div > p {
    color: ${colors.textMuted};
    line-height: ${lineHeight.normal};
  }

  & > ol {
    display: flex;
    flex-direction: column;
    gap: ${spacing.lg};
    margin: 0;
    padding: 0;
    list-style: none;
  }

  ${breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding-block: ${spacing.xxl};
  }
`;

const Prices = styled.dl`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};

  & > div {
    padding: ${spacing.xs} ${spacing.md};
    border-radius: ${radius.md};
    background: ${colors.surfaceRaised};
    font-size: ${fontSize.sm};
  }

  & dd {
    color: ${colors.primary};
    font-weight: ${fontWeight.bold};
  }
`;
