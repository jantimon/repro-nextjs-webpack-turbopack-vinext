import { useState } from "react";
import { styled } from "@yak/react";
import { colors, focusRing, fontSize, lineHeight, resetButton, spacing } from "@example/theme";
import { Icon } from "@example/ui";
import { LazyFitFinderDialog } from "./LazyFitFinderDialog";

type FitNoteProps = { text: string; sizes?: string[] };

export function FitNote({ text, sizes }: FitNoteProps) {
  const [finderOpen, setFinderOpen] = useState(false);
  return (
    <>
      <Note>
        <Icon name="info" size={16} />
        <span>
          {text}{" "}
          <button type="button" aria-haspopup="dialog" onClick={() => setFinderOpen(true)}>
            Find my size
          </button>
        </span>
      </Note>
      {finderOpen && <LazyFitFinderDialog sizes={sizes} onClose={() => setFinderOpen(false)} />}
    </>
  );
}

const Note = styled.p`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.xs};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  line-height: ${lineHeight.normal};

  & button {
    ${resetButton};
    ${focusRing};
    color: ${colors.primary};
    text-decoration: underline;
  }
`;
