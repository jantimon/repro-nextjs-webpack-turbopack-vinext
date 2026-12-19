import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { css, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  resetButton,
  spacing,
} from "@example/theme";

type TabsProps = {
  tabs: { id: string; label: string; content: ReactNode }[];
  defaultTabId?: string;
};

export function Tabs({ tabs, defaultTabId }: TabsProps) {
  const [activeId, setActiveId] = useState(defaultTabId ?? tabs[0]?.id);
  const listRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const offsets: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };
    const offset = offsets[event.key];
    if (!offset || !activeTab) {
      return;
    }
    event.preventDefault();
    const currentIndex = tabs.indexOf(activeTab);
    const nextIndex = (currentIndex + offset + tabs.length) % tabs.length;
    setActiveId(tabs[nextIndex]?.id);
    listRef.current?.querySelectorAll("button")[nextIndex]?.focus();
  };

  return (
    <div>
      <List role="tablist" ref={listRef} onKeyDown={onKeyDown}>
        {tabs.map((tab) => {
          const selected = tab.id === activeTab?.id;
          return (
            <Tab
              key={tab.id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(tab.id)}
              $selected={selected}
            >
              {tab.label}
            </Tab>
          );
        })}
      </List>
      {activeTab && (
        <Panel
          role="tabpanel"
          id={`${baseId}-panel-${activeTab.id}`}
          aria-labelledby={`${baseId}-tab-${activeTab.id}`}
        >
          {activeTab.content}
        </Panel>
      )}
    </div>
  );
}

const List = styled.div`
  display: flex;
  gap: ${spacing.lg};
  overflow-x: auto;
  border-bottom: 1px solid ${colors.border};
  scrollbar-width: none;

  ${breakpoints.md} {
    gap: ${spacing.xl};
  }
`;

const Tab = styled.button<{ $selected: boolean }>`
  ${resetButton};
  ${focusRing};
  padding-block: ${spacing.md};
  border-bottom: 2px solid transparent;
  color: ${({ $selected }) => ($selected ? colors.text : colors.textMuted)};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.medium};
  white-space: nowrap;

  &:hover {
    color: ${colors.text};
  }

  ${({ $selected }) =>
    $selected &&
    css`
      border-bottom-color: ${colors.primary};
      font-weight: ${fontWeight.bold};
    `}

  ${breakpoints.md} {
    font-size: ${fontSize.md};
  }
`;

const Panel = styled.div`
  padding-top: ${spacing.lg};

  ${breakpoints.md} {
    padding-top: ${spacing.xl};
  }
`;
