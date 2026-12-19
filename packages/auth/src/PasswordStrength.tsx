import { styled } from "@yak/react";
import { colors, fontSize, radius, spacing } from "@example/theme";
import { getPasswordScore, passwordScoreLabels, type PasswordScore } from "./authContent";

type PasswordStrengthProps = { password: string };

const scoreColors: Record<PasswordScore, string> = {
  0: colors.border,
  1: colors.danger,
  2: colors.warning,
  3: colors.primary,
  4: colors.success,
};

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const score = getPasswordScore(password);

  return (
    <Wrapper>
      <Bar
        role="meter"
        aria-label="Password strength"
        aria-valuemin={0}
        aria-valuemax={4}
        aria-valuenow={score}
        aria-valuetext={passwordScoreLabels[score]}
        $score={score}
      />
      <Label $score={score}>{passwordScoreLabels[score]}</Label>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: grid;
  gap: ${spacing.xs};
`;

const Bar = styled.div<{ $score: PasswordScore }>`
  height: 6px;
  border-radius: ${radius.pill};
  background: linear-gradient(
    to right,
    ${({ $score }) => scoreColors[$score]} ${({ $score }) => $score * 25}%,
    ${colors.border} ${({ $score }) => $score * 25}%
  );
`;

const Label = styled.p<{ $score: PasswordScore }>`
  margin: 0;
  color: ${({ $score }) => ($score === 0 ? colors.textMuted : scoreColors[$score])};
  font-size: ${fontSize.xs};
`;
