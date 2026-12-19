import { type MouseEvent, useState } from "react";
import { css, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  layout,
  spacing,
  zIndex,
} from "@example/theme";
import { LazyProductDetailsDrawer } from "./LazyProductDetailsDrawer";

const sections = [
  { id: "details", label: "Details" },
  { id: "specs", label: "Specifications" },
  { id: "reviews", label: "Reviews" },
  { id: "questions", label: "Questions" },
  { id: "faq", label: "FAQ" },
];

const PHONE_QUERY = "(max-width: 767px)";

type SectionNavProps = { productSlug: string; reviewCount: number };

export function SectionNav({ productSlug, reviewCount }: SectionNavProps) {
  const [activeId, setActiveId] = useState(sections[0].id);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const onSelect = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    setActiveId(sectionId);
    if (sectionId === "details" && window.matchMedia(PHONE_QUERY).matches) {
      event.preventDefault();
      setDetailsOpen(true);
    }
  };

  return (
    <Nav aria-label="On this page">
      <ul>
        {sections.map((section) => (
          <li key={section.id}>
            <Anchor
              href={`#${section.id}`}
              aria-current={section.id === activeId ? "location" : undefined}
              $active={section.id === activeId}
              onClick={(event) => onSelect(event, section.id)}
            >
              {section.label}
              {section.id === "reviews" && reviewCount > 0 && ` (${reviewCount})`}
            </Anchor>
          </li>
        ))}
      </ul>
      {detailsOpen && (
        <LazyProductDetailsDrawer productSlug={productSlug} onClose={() => setDetailsOpen(false)} />
      )}
    </Nav>
  );
}

const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: ${zIndex.sticky};
  margin-inline: -${spacing.lg};
  background: ${colors.background};
  border-bottom: 1px solid ${colors.border};

  & > ul {
    display: flex;
    gap: ${spacing.lg};
    overflow-x: auto;
    padding-inline: ${spacing.lg};
  }

  ${breakpoints.lg} {
    top: ${layout.headerHeight};
    margin-inline: 0;
  }
`;

const Anchor = styled.a<{ $active: boolean }>`
  ${focusRing};
  display: block;
  padding-block: ${spacing.md};
  border-bottom: 2px solid transparent;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  white-space: nowrap;
  text-decoration: none;

  ${({ $active }) =>
    $active &&
    css`
      border-color: ${colors.primary};
      color: ${colors.text};
      font-weight: ${fontWeight.bold};
    `}
`;
