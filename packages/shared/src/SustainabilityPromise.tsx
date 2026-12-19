import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
  spacing,
} from "@example/theme";
import { Grid } from "@example/ui";
import { ImpactStat } from "./ImpactStat";
import { impactFigures } from "./sectionContent";

const promises = ["Repair", "Recycle", "Rent"];

export function SustainabilityPromise() {
  return (
    <Wrapper aria-labelledby="sustainability-promise-title">
      <Intro>
        <p>{promises.join(" · ")}</p>
        <h2 id="sustainability-promise-title">Gear that lasts longer than one season</h2>
        <span>
          The most sustainable jacket is the one you already own. We help you keep it going, and we
          take it back when it is done.
        </span>
      </Intro>
      <Grid $columns={3} $gap="xl">
        {impactFigures.map((figure) => (
          <ImpactStat
            key={figure.label}
            value={figure.value}
            label={figure.label}
            text={figure.text}
            tone={figure.tone}
          />
        ))}
      </Grid>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xl};
  margin-block: ${spacing.xl};
  padding: ${spacing.xl} ${spacing.lg};
  border-radius: ${radius.lg};
  background: ${colors.successSubtle};

  ${breakpoints.md} {
    margin-block: ${spacing.xxxl};
    padding: ${spacing.xxl};
  }
`;

const Intro = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  max-width: 640px;

  & > p {
    color: ${colors.success};
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.bold};
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  & > h2 {
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
    line-height: ${lineHeight.tight};
  }

  & > span {
    color: ${colors.textMuted};
    line-height: ${lineHeight.normal};
  }

  ${breakpoints.md} {
    & > h2 {
      font-size: ${fontSize.xxl};
    }
  }
`;
