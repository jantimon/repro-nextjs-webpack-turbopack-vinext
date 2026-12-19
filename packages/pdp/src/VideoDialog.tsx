import { useEffect, useState } from "react";
import { keyframes, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  radius,
  resetButton,
  shadow,
  spacing,
} from "@example/theme";
import { Dialog, Icon, Tabs } from "@example/ui";
import { formatVideoTime, videoChapters, videoTranscript } from "./productMedia";
import { VideoChapters } from "./VideoChapters";

type VideoDialogProps = { onClose: () => void; title: string; startChapter?: number };

const VIDEO_LENGTH = 270;

export default function VideoDialog({ onClose, title, startChapter = 0 }: VideoDialogProps) {
  const [position, setPosition] = useState(videoChapters[startChapter]?.start ?? 0);
  const [playing, setPlaying] = useState(true);
  const chapterIndex = videoChapters.reduce(
    (found, chapter, index) => (chapter.start <= position ? index : found),
    0,
  );

  useEffect(() => {
    if (!playing) {
      return;
    }
    const timer = window.setInterval(() => {
      setPosition((current) => Math.min(current + 1, VIDEO_LENGTH));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (position >= VIDEO_LENGTH) {
      setPlaying(false);
    }
  }, [position]);

  function jumpTo(index: number) {
    setPosition(videoChapters[index]?.start ?? 0);
    setPlaying(true);
  }

  return (
    <Dialog open onClose={onClose} title={title} size="lg">
      <Screen>
        <PlayButton
          type="button"
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => setPlaying(!playing)}
        >
          <Icon name={playing ? "minus" : "chevronRight"} size={32} />
        </PlayButton>
        <Progress
          aria-hidden="true"
          $percent={(position / VIDEO_LENGTH) * 100}
          $playing={playing}
        />
        <time>
          {formatVideoTime(position)} / {formatVideoTime(VIDEO_LENGTH)}
        </time>
      </Screen>
      <Tabs
        tabs={[
          {
            id: "chapters",
            label: "Chapters",
            content: (
              <VideoChapters
                chapters={videoChapters}
                currentIndex={chapterIndex}
                onSelect={jumpTo}
              />
            ),
          },
          {
            id: "transcript",
            label: "Transcript",
            content: (
              <Transcript>
                {videoTranscript.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </Transcript>
            ),
          },
        ]}
      />
    </Dialog>
  );
}

const pulse = keyframes`
  from {
    opacity: 1;
  }
  to {
    opacity: 0.4;
  }
`;

const Screen = styled.div`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 16 / 9;
  margin-bottom: ${spacing.lg};
  border-radius: ${radius.md};
  background: ${colors.text};
  color: ${colors.textInverse};

  & > time {
    position: absolute;
    right: ${spacing.md};
    bottom: ${spacing.md};
    font-size: ${fontSize.xs};
    font-variant-numeric: tabular-nums;
  }

  ${breakpoints.md} {
    margin-bottom: ${spacing.xl};
  }
`;

const PlayButton = styled.button`
  ${resetButton};
  ${focusRing};
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  box-shadow: ${shadow.md};
`;

const Progress = styled.span<{ $percent: number; $playing: boolean }>`
  position: absolute;
  bottom: 0;
  left: 0;
  width: ${({ $percent }) => `${$percent}%`};
  height: 4px;
  background: ${colors.primary};
  animation: ${pulse} 1s ease-in-out infinite alternate;
  animation-play-state: ${({ $playing }) => ($playing ? "running" : "paused")};

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;

const Transcript = styled.div`
  display: grid;
  gap: ${spacing.md};
  max-height: 240px;
  overflow-y: auto;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;
