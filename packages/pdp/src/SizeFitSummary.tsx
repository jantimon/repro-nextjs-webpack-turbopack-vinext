import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing } from "@example/theme";
import { ProgressBar } from "@example/ui";
import { type FitShares, getFitShares } from "./productExtras";

type SizeFitSummaryProps = { productSlug: string };

type FitKey = keyof FitShares;

const fitLabels: Record<FitKey, string> = {
  small: "Runs small",
  trueToSize: "True to size",
  large: "Runs large",
};

const fitOrder: FitKey[] = ["small", "trueToSize", "large"];

function getAdvice(fit: FitShares): string {
  if (fit.small > 0.2 && fit.small > fit.large) {
    return "Between two sizes? Most customers took the larger one.";
  }
  if (fit.large > 0.2) {
    return "Between two sizes? Most customers took the smaller one.";
  }
  return "Most customers ordered their usual size.";
}

export function SizeFitSummary({ productSlug }: SizeFitSummaryProps) {
  const fit = getFitShares(productSlug);
  if (!fit) {
    return null;
  }
  const leading = fitOrder.reduce((best, key) => (fit[key] > fit[best] ? key : best));

  return (
    <section aria-labelledby="fit-heading">
      <h2 id="fit-heading">How it fits</h2>
      <Rows>
        {fitOrder.map((key) => (
          <Row key={key} $leading={key === leading}>
            <dt>{fitLabels[key]}</dt>
            <dd>
              <ProgressBar
                value={fit[key]}
                label={`${fitLabels[key]}: ${Math.round(fit[key] * 100)} %`}
                tone={key === leading ? "success" : "primary"}
              />
              <span>{Math.round(fit[key] * 100)} %</span>
            </dd>
          </Row>
        ))}
      </Rows>
      <p>{getAdvice(fit)}</p>
    </section>
  );
}

const Rows = styled.dl`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  margin-block: ${spacing.md};
  font-size: ${fontSize.sm};

  & + p {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }
`;

const Row = styled.div<{ $leading: boolean }>`
  display: grid;
  grid-template-columns: 110px 1fr;
  align-items: center;
  gap: ${spacing.md};
  font-weight: ${({ $leading }) => ($leading ? fontWeight.bold : fontWeight.regular)};

  & > dd {
    display: grid;
    grid-template-columns: 1fr 44px;
    align-items: center;
    gap: ${spacing.sm};
  }

  & > dd > span {
    color: ${({ $leading }) => ($leading ? colors.text : colors.textMuted)};
    text-align: right;
  }
`;
