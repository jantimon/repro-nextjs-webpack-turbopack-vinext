import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
  spacing,
  surface,
} from "@example/theme";
import { LinkButton } from "@example/ui";

const tips = [
  "Measure your foot in the evening, when it is largest",
  "Between two sizes? Take the larger one for layering",
  "Free size exchange within 30 days",
];

export function SizeHelpTeaser() {
  return (
    <Wrapper aria-labelledby="size-help-title">
      <div>
        <h2 id="size-help-title">Not sure about the size?</h2>
        <Tips>
          {tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </Tips>
      </div>
      <LinkButton href="/guides" variant="secondary">
        Open the size guide
      </LinkButton>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  ${surface};
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.md};
  margin-block: ${spacing.lg};
  padding: ${spacing.lg};
  border-radius: ${radius.lg};

  & h2 {
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: ${spacing.xl};
  }
`;

const Tips = styled.ul`
  margin: ${spacing.sm} 0 0;
  padding-left: ${spacing.lg};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  line-height: ${lineHeight.normal};

  & > li::marker {
    color: ${colors.success};
  }
`;
