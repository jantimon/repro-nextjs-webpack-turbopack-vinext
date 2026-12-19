import type { ReactNode } from "react";
import { styled } from "@yak/react";
import { colors, focusRing, fontSize, fontWeight, motion, spacing } from "@example/theme";
import { Icon } from "./Icon";

type AccordionProps = {
  items: { id: string; title: ReactNode; content: ReactNode }[];
  defaultOpenId?: string;
};

export function Accordion({ items, defaultOpenId }: AccordionProps) {
  return (
    <List>
      {items.map((item) => (
        <li key={item.id}>
          <details open={item.id === defaultOpenId}>
            <Summary>
              <span>{item.title}</span>
              <Icon name="chevronDown" size={18} />
            </Summary>
            <Panel>{item.content}</Panel>
          </details>
        </li>
      ))}
    </List>
  );
}

const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid ${colors.border};

  & > li {
    border-bottom: 1px solid ${colors.border};
  }
`;

const Summary = styled.summary`
  ${focusRing};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.md};
  padding-block: ${spacing.md};
  font-weight: ${fontWeight.medium};
  list-style: none;
  cursor: pointer;

  &::-webkit-details-marker {
    display: none;
  }

  & > svg {
    color: ${colors.textMuted};
    transition: transform ${motion.normal};
  }

  details[open] > & > svg {
    transform: rotate(180deg);
  }
`;

const Panel = styled.div`
  padding-bottom: ${spacing.lg};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;
