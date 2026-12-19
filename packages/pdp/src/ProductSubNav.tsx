import Link from "next/link";
import { css, styled } from "@yak/react";
import { breakpoints, colors, focusRing, fontSize, fontWeight, spacing } from "@example/theme";

type SubPage = "overview" | "specs" | "reviews" | "questions" | "accessories";

type ProductSubNavProps = { productSlug: string; current: SubPage };

const subPages: { id: SubPage; label: string; path: string }[] = [
  { id: "overview", label: "Overview", path: "" },
  { id: "specs", label: "Specifications", path: "/specs" },
  { id: "reviews", label: "Reviews", path: "/reviews" },
  { id: "questions", label: "Questions", path: "/questions" },
  { id: "accessories", label: "Accessories", path: "/accessories" },
];

export function ProductSubNav({ productSlug, current }: ProductSubNavProps) {
  return (
    <Nav aria-label="Product pages">
      {subPages.map((page) => (
        <Tab
          key={page.id}
          href={`/product/${productSlug}${page.path}`}
          aria-current={page.id === current ? "page" : undefined}
          $current={page.id === current}
        >
          {page.label}
        </Tab>
      ))}
    </Nav>
  );
}

const Nav = styled.nav`
  display: flex;
  gap: ${spacing.lg};
  overflow-x: auto;
  margin-block: ${spacing.lg};
  border-bottom: 1px solid ${colors.border};

  ${breakpoints.md} {
    gap: ${spacing.xl};
  }
`;

const Tab = styled(Link)<{ $current: boolean }>`
  ${focusRing};
  padding-block: ${spacing.sm};
  border-bottom: 2px solid transparent;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  white-space: nowrap;
  text-decoration: none;

  ${({ $current }) =>
    $current &&
    css`
      border-color: ${colors.primary};
      color: ${colors.text};
      font-weight: ${fontWeight.bold};
    `}
`;
