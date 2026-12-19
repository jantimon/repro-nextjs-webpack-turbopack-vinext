import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";

type Score = "A" | "B" | "C" | "D" | "E";

const scores: Score[] = ["A", "B", "C", "D", "E"];

const scoreColors: Record<Score, string> = {
  A: colors.success,
  B: colors.success,
  C: colors.rating,
  D: colors.warning,
  E: colors.danger,
};

type EcoScoreProps = { score: Score };

export function EcoScore({ score }: EcoScoreProps) {
  return (
    <Wrapper>
      <span>Eco score</span>
      <ol aria-label={`Eco score ${score} on a scale from A to E`}>
        {scores.map((item) => (
          <Step
            key={item}
            $score={item}
            $active={item === score}
            aria-current={item === score ? "true" : undefined}
          >
            {item}
          </Step>
        ))}
      </ol>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.sm};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};

  & > ol {
    display: flex;
    gap: ${spacing.xxs};
    margin: 0;
    padding: 0;
    list-style: none;
  }
`;

const Step = styled.li<{ $score: Score; $active: boolean }>`
  display: grid;
  place-items: center;
  width: ${({ $active }) => ($active ? "28px" : "20px")};
  height: ${({ $active }) => ($active ? "28px" : "20px")};
  border-radius: ${radius.sm};
  background: ${({ $score }) => scoreColors[$score]};
  color: ${colors.textInverse};
  font-size: ${({ $active }) => ($active ? fontSize.sm : fontSize.xs)};
  font-weight: ${fontWeight.bold};
  opacity: ${({ $active }) => ($active ? 1 : 0.45)};
`;
