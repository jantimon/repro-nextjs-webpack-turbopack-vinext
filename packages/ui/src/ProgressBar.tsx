import { styled } from "@yak/react";
import { colors, radius } from "@example/theme";

type Tone = "primary" | "success" | "rating";

type ProgressBarProps = { value: number; label: string; tone?: Tone };

const toneColors: Record<Tone, string> = {
  primary: colors.primary,
  success: colors.success,
  rating: colors.rating,
};

export function ProgressBar({ value, label, tone = "primary" }: ProgressBarProps) {
  const share = Math.min(Math.max(value, 0), 1);
  const percent = Math.round(share * 100);
  return (
    <Track
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
    >
      <Fill $percent={percent} $tone={tone} />
    </Track>
  );
}

const Track = styled.div`
  width: 100%;
  height: 8px;
  overflow: hidden;
  border-radius: ${radius.pill};
  background: ${colors.surfaceRaised};
`;

const Fill = styled.div<{ $percent: number; $tone: Tone }>`
  width: ${({ $percent }) => `${$percent}%`};
  height: 100%;
  border-radius: inherit;
  background: ${({ $tone }) => toneColors[$tone]};
`;
