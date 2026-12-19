import { type ReactNode, useId, useState } from "react";
import { styled } from "@yak/react";
import {
  colors,
  focusRing,
  fontSize,
  fontWeight,
  motion,
  resetButton,
  spacing,
} from "@example/theme";
import { Badge, Icon } from "@example/ui";
import { FilterCheckboxList } from "./FilterCheckboxList";
import type { FilterOption } from "./filters";
import { LazyFilterHelpDialog } from "./LazyFilterHelpDialog";

type FilterGroupProps = {
  title: string;
  activeCount?: number;
  defaultOpen?: boolean;
} & (
  | { options: FilterOption[]; selected: string[]; onChange: (selected: string[]) => void }
  | { children: ReactNode }
);

export function FilterGroup({
  title,
  activeCount = 0,
  defaultOpen = true,
  ...content
}: FilterGroupProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [helpOpen, setHelpOpen] = useState(false);
  const panelId = useId();

  if ("options" in content && content.options.length === 0) {
    return null;
  }

  return (
    <Group>
      <Header>
        <Toggle
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(!open)}
        >
          {title}
          {activeCount > 0 && <Badge tone="accent">{activeCount}</Badge>}
          <Icon name="chevronDown" size={18} />
        </Toggle>
        <HelpButton
          type="button"
          aria-label={`What does ${title} mean?`}
          onClick={() => setHelpOpen(true)}
        >
          <Icon name="info" size={16} />
        </HelpButton>
      </Header>
      {helpOpen && <LazyFilterHelpDialog filterTitle={title} onClose={() => setHelpOpen(false)} />}
      <div id={panelId} hidden={!open}>
        {"options" in content ? (
          <FilterCheckboxList
            options={content.options}
            selected={content.selected}
            onChange={content.onChange}
          />
        ) : (
          content.children
        )}
      </div>
    </Group>
  );
}

const Group = styled.div`
  padding-block: ${spacing.md};
  border-bottom: 1px solid ${colors.border};

  & > div:last-child {
    padding-top: ${spacing.sm};
  }
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.xs};
`;

const Toggle = styled.button`
  ${resetButton};
  ${focusRing};
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  width: 100%;
  font-size: ${fontSize.md};
  font-weight: ${fontWeight.bold};
  text-align: left;

  & > svg {
    margin-left: auto;
    color: ${colors.textMuted};
    transition: transform ${motion.fast};
  }

  &[aria-expanded="true"] > svg {
    transform: rotate(180deg);
  }
`;

const HelpButton = styled.button`
  ${resetButton};
  ${focusRing};
  display: inline-grid;
  color: ${colors.textMuted};

  &:hover {
    color: ${colors.primary};
  }
`;
