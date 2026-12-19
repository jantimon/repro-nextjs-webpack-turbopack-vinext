import { useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Dialog } from "@example/ui";
import type { VideoChapter } from "./helpArticles";
import { VideoChapterList } from "./VideoChapterList";

type VideoGuideDialogProps = {
  title: string;
  chapters: VideoChapter[];
  onClose: () => void;
};

export default function VideoGuideDialog({ title, chapters, onClose }: VideoGuideDialogProps) {
  const [position, setPosition] = useState(0);
  const current = chapters.findLast((chapter) => chapter.seconds <= position);

  return (
    <Dialog open onClose={onClose} title={title} size="lg">
      <Layout>
        <Player role="img" aria-label={`Video: ${title}`}>
          <p>{current ? current.title : "Press play to start"}</p>
        </Player>
        <Side>
          <h3>Chapters</h3>
          <VideoChapterList chapters={chapters} currentSeconds={position} onSelect={setPosition} />
          <p>Subtitles are available in English, German and French.</p>
        </Side>
      </Layout>
    </Dialog>
  );
}

const Layout = styled.div`
  display: grid;
  gap: ${spacing.lg};

  ${breakpoints.lg} {
    grid-template-columns: 2fr 1fr;
  }
`;

const Player = styled.div`
  position: relative;
  display: flex;
  align-items: flex-end;
  aspect-ratio: 16 / 9;
  border-radius: ${radius.md};
  background: linear-gradient(135deg, ${colors.text}, ${colors.primary});
  overflow: hidden;

  p {
    width: 100%;
    padding: ${spacing.md};
    background: ${colors.overlay};
    color: ${colors.textInverse};
    font-size: ${fontSize.sm};
  }
`;

const Side = styled.div`
  display: grid;
  align-content: start;
  gap: ${spacing.sm};

  h3 {
    font-weight: ${fontWeight.bold};
  }

  p {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }
`;
