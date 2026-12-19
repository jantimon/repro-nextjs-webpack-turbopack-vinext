import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { breakpoints, spacing } from "@example/theme";
import { GalleryThumb } from "./GalleryThumb";

type GalleryThumbnailsProps = {
  product: Product;
  views: string[];
  selectedIndex: number;
  onSelect: (index: number) => void;
};

export function GalleryThumbnails({
  product,
  views,
  selectedIndex,
  onSelect,
}: GalleryThumbnailsProps) {
  return (
    <Strip aria-label="Choose an image">
      {views.map((view, index) => (
        <li key={view}>
          <GalleryThumb
            category={product.category}
            label={`${view} view`}
            selected={index === selectedIndex}
            onSelect={() => onSelect(index)}
          />
        </li>
      ))}
    </Strip>
  );
}

const Strip = styled.ul`
  display: flex;
  gap: ${spacing.sm};
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding-bottom: ${spacing.xs};

  & > li {
    flex: 0 0 64px;
    scroll-snap-align: start;
  }

  ${breakpoints.lg} {
    flex-direction: column;
    overflow: visible;

    & > li {
      flex-basis: auto;
      width: 72px;
    }
  }
`;
