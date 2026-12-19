import { css, styled } from "@yak/react";
import { colors, fontSize, radius, resetButton, spacing } from "@example/theme";
import type { VideoChapter } from "./helpArticles";

type VideoChapterListProps = {
  chapters: VideoChapter[];
  currentSeconds: number;
  onSelect: (seconds: number) => void;
};

function formatTime(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export function VideoChapterList({ chapters, currentSeconds, onSelect }: VideoChapterListProps) {
  const currentIndex = chapters.findLastIndex((chapter) => chapter.seconds <= currentSeconds);

  return (
    <ol aria-label="Chapters">
      {chapters.map((chapter, index) => (
        <li key={chapter.seconds}>
          <ChapterButton
            type="button"
            $current={index === currentIndex}
            aria-current={index === currentIndex ? "step" : undefined}
            onClick={() => onSelect(chapter.seconds)}
          >
            <Time>{formatTime(chapter.seconds)}</Time>
            {chapter.title}
          </ChapterButton>
        </li>
      ))}
    </ol>
  );
}

const ChapterButton = styled.button<{ $current: boolean }>`
  ${resetButton};
  display: flex;
  gap: ${spacing.md};
  width: 100%;
  padding: ${spacing.sm} ${spacing.md};
  border-radius: ${radius.sm};
  text-align: left;

  &:hover {
    background: ${colors.surfaceRaised};
  }

  ${({ $current }) =>
    $current &&
    css`
      background: ${colors.primarySubtle};
      color: ${colors.primary};
    `}
`;

const Time = styled.span`
  min-width: 4ch;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  font-variant-numeric: tabular-nums;
`;
