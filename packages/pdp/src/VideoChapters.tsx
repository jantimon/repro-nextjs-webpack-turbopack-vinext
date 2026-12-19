import { css, styled } from "@yak/react";
import {
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  resetButton,
  spacing,
} from "@example/theme";
import { formatVideoTime, type VideoChapter } from "./productMedia";

type VideoChaptersProps = {
  chapters: VideoChapter[];
  currentIndex: number;
  onSelect: (index: number) => void;
};

export function VideoChapters({ chapters, currentIndex, onSelect }: VideoChaptersProps) {
  return (
    <ol aria-label="Chapters">
      {chapters.map((chapter, index) => (
        <li key={chapter.start}>
          <Chapter
            type="button"
            aria-current={index === currentIndex ? "step" : undefined}
            $current={index === currentIndex}
            onClick={() => onSelect(index)}
          >
            <Time dateTime={`PT${chapter.start}S`} $current={index === currentIndex}>
              {formatVideoTime(chapter.start)}
            </Time>
            <span>
              <strong>{chapter.title}</strong>
              {chapter.summary}
            </span>
          </Chapter>
        </li>
      ))}
    </ol>
  );
}

const Chapter = styled.button<{ $current: boolean }>`
  ${resetButton};
  ${focusRing};
  display: flex;
  gap: ${spacing.md};
  width: 100%;
  padding: ${spacing.sm} ${spacing.md};
  border-radius: ${radius.sm};
  text-align: left;
  font-size: ${fontSize.sm};

  & strong {
    display: block;
    font-weight: ${fontWeight.medium};
  }

  &:hover {
    background: ${colors.surfaceRaised};
  }

  ${({ $current }) =>
    $current &&
    css`
      background: ${colors.primarySubtle};

      &:hover {
        background: ${colors.primarySubtle};
      }
    `}
`;

const Time = styled.time<{ $current: boolean }>`
  flex-shrink: 0;
  color: ${({ $current }) => ($current ? colors.primary : colors.textMuted)};
  font-variant-numeric: tabular-nums;
`;
