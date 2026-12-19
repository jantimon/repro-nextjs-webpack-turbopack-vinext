import { useState } from "react";
import { css, styled } from "@yak/react";
import { useLocalStorage } from "@example/data";
import {
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  resetButton,
  spacing,
} from "@example/theme";
import { Checkbox, ProgressBar } from "@example/ui";
import { getGuideContent } from "./editorialContent";
import { LazyChecklistDrawer } from "./LazyChecklistDrawer";

type GuideChecklistProps = { guideSlug: string; title: string };

export function GuideChecklist({ guideSlug, title }: GuideChecklistProps) {
  const items = getGuideContent(guideSlug)?.checklist ?? [];
  const [checked, setChecked] = useLocalStorage<string[]>(`checklist:${guideSlug}`, []);
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (items.length === 0) {
    return null;
  }

  const doneCount = items.filter((item) => checked.includes(item.id)).length;
  const complete = doneCount === items.length;

  function toggle(id: string) {
    setChecked(checked.includes(id) ? checked.filter((entry) => entry !== id) : [...checked, id]);
  }

  return (
    <Panel aria-labelledby="guide-checklist-title" $complete={complete}>
      <h2 id="guide-checklist-title">Packing checklist</h2>
      <p>{complete ? "All packed. Have a good trip!" : `${doneCount} of ${items.length} packed`}</p>
      <ProgressBar
        value={doneCount / items.length}
        label="Checklist progress"
        tone={complete ? "success" : "primary"}
      />
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <Checkbox
              label={item.label}
              checked={checked.includes(item.id)}
              onChange={() => toggle(item.id)}
            />
          </li>
        ))}
      </ul>
      <PrintButton type="button" onClick={() => setDrawerOpen(true)}>
        Print list
      </PrintButton>
      {drawerOpen && (
        <LazyChecklistDrawer
          title={title}
          items={items}
          checked={checked}
          onToggle={toggle}
          onClose={() => setDrawerOpen(false)}
        />
      )}
    </Panel>
  );
}

const Panel = styled.section<{ $complete: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  max-width: 72ch;
  padding: ${spacing.lg};
  border: 1px solid ${colors.border};
  border-radius: ${radius.lg};
  background: ${colors.surface};

  & > h2 {
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }

  & > p {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  ${({ $complete }) =>
    $complete &&
    css`
      border-color: ${colors.success};
      background: ${colors.successSubtle};
    `}
`;

const PrintButton = styled.button`
  ${resetButton};
  ${focusRing};
  align-self: flex-start;
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};
  text-decoration: underline;
`;
