import { useState } from "react";
import { styled } from "@yak/react";
import type { Product } from "@example/data";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  motion,
  radius,
  resetButton,
  shadow,
  spacing,
} from "@example/theme";
import { Icon } from "@example/ui";
import { LazyVideoDialog } from "./LazyVideoDialog";

const chapters = [
  { time: "0:00", title: "Unboxing" },
  { time: "0:42", title: "Features in detail" },
  { time: "2:15", title: "In use on the trail" },
  { time: "3:30", title: "Packing it away" },
];

export function ProductVideoTeaser({ product }: { product: Product }) {
  const [openChapter, setOpenChapter] = useState<number | null>(null);
  const title = `${product.name} in 4 minutes`;

  return (
    <Teaser aria-labelledby="video-title">
      <Player
        type="button"
        aria-haspopup="dialog"
        aria-label={`Play video about the ${product.name}`}
        onClick={() => setOpenChapter(0)}
      >
        <span>
          <Icon name="chevronRight" size={32} />
        </span>
      </Player>
      <div>
        <h2 id="video-title">{title}</h2>
        <p>Our staff test the {product.subcategory.toLowerCase()} on a weekend in the hills.</p>
        <ol>
          {chapters.map((item, index) => (
            <li key={item.time}>
              <button type="button" aria-haspopup="dialog" onClick={() => setOpenChapter(index)}>
                <time>{item.time}</time> {item.title}
              </button>
            </li>
          ))}
        </ol>
      </div>
      {openChapter !== null && (
        <LazyVideoDialog
          title={title}
          startChapter={openChapter}
          onClose={() => setOpenChapter(null)}
        />
      )}
    </Teaser>
  );
}

const Teaser = styled.section`
  display: grid;
  gap: ${spacing.lg};
  margin-block: ${spacing.xxxl};

  & h2 {
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }

  & p {
    margin-block: ${spacing.xs} ${spacing.md};
    color: ${colors.textMuted};
  }

  & ol button {
    ${resetButton};
    ${focusRing};
    padding-block: ${spacing.xs};
    font-size: ${fontSize.sm};
  }

  & ol button:hover {
    color: ${colors.primary};
  }

  & time {
    margin-right: ${spacing.sm};
    color: ${colors.textMuted};
    font-variant-numeric: tabular-nums;
  }

  ${breakpoints.md} {
    grid-template-columns: 3fr 2fr;
    align-items: center;
    gap: ${spacing.xxl};
  }
`;

const Player = styled.button`
  ${resetButton};
  ${focusRing};
  display: grid;
  place-items: center;
  aspect-ratio: 16 / 9;
  border-radius: ${radius.lg};
  background: ${colors.text};

  & > span {
    display: grid;
    place-items: center;
    width: 72px;
    height: 72px;
    border-radius: ${radius.pill};
    background: ${colors.surface};
    color: ${colors.text};
    box-shadow: ${shadow.md};
    transition: transform ${motion.normal};
  }

  &:hover > span {
    transform: scale(1.08);
  }

  ${breakpoints.reducedMotion} {
    & > span {
      transition: none;
    }
  }
`;
