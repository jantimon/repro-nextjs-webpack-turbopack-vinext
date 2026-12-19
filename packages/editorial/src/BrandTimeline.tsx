import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";

type BrandTimelineProps = { entries: { year: number; text: string }[] };

export function BrandTimeline({ entries }: BrandTimelineProps) {
  const latestYear = Math.max(...entries.map((entry) => entry.year));

  return (
    <Line>
      {entries.map((entry) => (
        <Entry key={entry.year} $latest={entry.year === latestYear}>
          <time dateTime={String(entry.year)}>{entry.year}</time>
          <span>{entry.text}</span>
        </Entry>
      ))}
    </Line>
  );
}

const Line = styled.ol`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  margin: 0;
  padding: 0 0 0 ${spacing.lg};
  border-left: 2px solid ${colors.border};
  list-style: none;
`;

const Entry = styled.li<{ $latest: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;

  &::before {
    content: "";
    position: absolute;
    top: 6px;
    left: calc(-${spacing.lg} - 7px);
    width: 12px;
    height: 12px;
    border-radius: ${radius.pill};
    background: ${({ $latest }) => ($latest ? colors.primary : colors.borderStrong)};
  }

  & > time {
    color: ${({ $latest }) => ($latest ? colors.primary : colors.textMuted)};
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.bold};
  }
`;
