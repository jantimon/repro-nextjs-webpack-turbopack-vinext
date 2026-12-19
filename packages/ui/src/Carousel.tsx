import { Children, useRef, useState, type ReactNode } from "react";
import { styled } from "@yak/react";
import { breakpoints, spacing, surface } from "@example/theme";
import { Icon } from "./Icon";
import { IconButton } from "./IconButton";
import { ScrollArea } from "./ScrollArea";
import { VisuallyHidden } from "./VisuallyHidden";

type CarouselProps = { label: string; children: ReactNode; itemWidth?: string };

export function Carousel({ label, children, itemWidth = "220px" }: CarouselProps) {
  const items = Children.toArray(children);
  const listRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const goTo = (nextIndex: number) => {
    const clamped = Math.min(Math.max(nextIndex, 0), items.length - 1);
    listRef.current?.children[clamped]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
    setIndex(clamped);
  };

  return (
    <Wrapper aria-roledescription="carousel" aria-label={label}>
      <ScrollArea>
        <Track ref={listRef} $itemWidth={itemWidth}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex} aria-label={`${itemIndex + 1} of ${items.length}`}>
              {item}
            </li>
          ))}
        </Track>
      </ScrollArea>
      <Controls>
        <IconButton
          label="Previous"
          icon={<Icon name="chevronLeft" />}
          disabled={index === 0}
          onClick={() => goTo(index - 1)}
        />
        <IconButton
          label="Next"
          icon={<Icon name="chevronRight" />}
          disabled={index >= items.length - 1}
          onClick={() => goTo(index + 1)}
        />
      </Controls>
      <VisuallyHidden>
        <span aria-live="polite">
          Item {index + 1} of {items.length}
        </span>
      </VisuallyHidden>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  position: relative;
`;

const Track = styled.ul<{ $itemWidth: string }>`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: ${({ $itemWidth }) => $itemWidth};
  gap: ${spacing.md};
  margin: 0;
  padding: 0;
  list-style: none;

  & > li {
    scroll-snap-align: start;
  }

  ${breakpoints.md} {
    gap: ${spacing.lg};
  }
`;

const Controls = styled.div`
  display: none;

  ${breakpoints.md} {
    position: absolute;
    inset: 30% -${spacing.md} auto;
    display: flex;
    justify-content: space-between;
    pointer-events: none;
  }

  & > button {
    ${surface};
    border-radius: 50%;
    pointer-events: auto;
  }

  & > button:disabled {
    visibility: hidden;
  }
`;
