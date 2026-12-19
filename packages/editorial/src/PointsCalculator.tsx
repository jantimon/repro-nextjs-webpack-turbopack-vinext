import { useState } from "react";
import { css, styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Slider } from "@example/ui";
import { getClubLevel, pointsPerVoucher } from "./editorialContent";

const maxSpend = 3000;

export function PointsCalculator() {
  const [spend, setSpend] = useState(600);
  const level = getClubLevel(spend * 100);
  const points = Math.floor(spend * level.pointsPerEuro);
  const vouchers = Math.floor(points / pointsPerVoucher);

  return (
    <Box aria-labelledby="points-calculator-title">
      <h2 id="points-calculator-title">What would you earn?</h2>
      <p>Move the slider to your yearly spend on outdoor gear.</p>
      <Slider
        min={0}
        max={maxSpend}
        step={50}
        value={[0, spend]}
        onChange={([, high]) => setSpend(high)}
        format={(value) => formatPrice(value * 100)}
      />
      <Result aria-live="polite" $noVoucher={vouchers === 0}>
        <div>
          <dt>Level</dt>
          <dd>{level.name}</dd>
        </div>
        <div>
          <dt>Points a year</dt>
          <dd>{points.toLocaleString("en-GB")}</dd>
        </div>
        <div>
          <dt>Vouchers</dt>
          <dd>{vouchers === 0 ? "Not yet" : `${vouchers} × ${formatPrice(1000)}`}</dd>
        </div>
      </Result>
    </Box>
  );
}

const Box = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  max-width: 640px;
  margin-block: ${spacing.xl};
  padding: ${spacing.xl};
  border-radius: ${radius.lg};
  background: ${colors.surfaceRaised};

  & > h2 {
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }

  & > p {
    color: ${colors.textMuted};
  }
`;

const Result = styled.dl<{ $noVoucher: boolean }>`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${spacing.md};
  margin: ${spacing.sm} 0 0;

  & dt {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }

  & dd {
    margin: 0;
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }

  & > div:last-child dd {
    color: ${colors.success};
  }

  ${({ $noVoucher }) =>
    $noVoucher &&
    css`
      & > div:last-child dd {
        color: ${colors.textMuted};
        font-weight: ${fontWeight.regular};
      }
    `}
`;
