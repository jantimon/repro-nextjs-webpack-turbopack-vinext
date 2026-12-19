import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, lineHeight, spacing } from "@example/theme";

type Tone = "primary" | "success" | "accent";

type ImpactStatProps = {
  value: string;
  label: string;
  text: string;
  tone?: Tone;
};

const toneColors: Record<Tone, string> = {
  primary: colors.primary,
  success: colors.success,
  accent: colors.accent,
};

export function ImpactStat({ value, label, text, tone = "primary" }: ImpactStatProps) {
  return (
    <Wrapper>
      <Figure $tone={tone}>
        {value}
        <span>{label}</span>
      </Figure>
      <p>{text}</p>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  line-height: ${lineHeight.normal};
`;

const Figure = styled.p<{ $tone: Tone }>`
  display: flex;
  flex-direction: column;
  color: ${({ $tone }) => toneColors[$tone]};
  font-size: ${fontSize.display};
  font-weight: ${fontWeight.bold};
  line-height: ${lineHeight.tight};
  font-variant-numeric: tabular-nums;

  & > span {
    color: ${colors.text};
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.medium};
  }
`;
