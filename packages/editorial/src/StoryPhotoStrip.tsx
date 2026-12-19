import { useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, focusRing, fontSize, radius, resetButton, spacing } from "@example/theme";
import { ScrollArea } from "@example/ui";
import { getStoryContent } from "./editorialContent";
import { LazyPhotoLightbox } from "./LazyPhotoLightbox";

type StoryPhotoStripProps = { storyId: string };

export function StoryPhotoStrip({ storyId }: StoryPhotoStripProps) {
  const photos = getStoryContent(storyId)?.photos ?? [];
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (photos.length === 0) {
    return null;
  }

  return (
    <section aria-label="Photos from the trip">
      <ScrollArea label="Photos from the trip">
        <Strip>
          {photos.map((photo, index) => (
            <li key={photo.id}>
              <button type="button" onClick={() => setOpenIndex(index)}>
                <span>{photo.caption}</span>
              </button>
            </li>
          ))}
        </Strip>
      </ScrollArea>
      {openIndex !== null && (
        <LazyPhotoLightbox
          photos={photos}
          startIndex={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  );
}

const Strip = styled.ul`
  display: flex;
  gap: ${spacing.sm};
  margin: 0;
  padding: 0;
  list-style: none;

  & > li {
    flex: 0 0 200px;
    scroll-snap-align: start;
  }

  & button {
    ${resetButton};
    ${focusRing};
    display: flex;
    align-items: flex-end;
    width: 100%;
    aspect-ratio: 4 / 3;
    padding: ${spacing.sm};
    border: 1px solid;
    border-radius: ${radius.md};
    font-size: ${fontSize.xs};
    text-align: left;
  }

  ${breakpoints.md} {
    gap: ${spacing.md};

    & > li {
      flex-basis: 280px;
    }
  }
`;
