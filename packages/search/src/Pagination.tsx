import { css, styled } from "@yak/react";
import { pluralize } from "@example/data";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  spacing,
} from "@example/theme";
import { Button } from "@example/ui";

type PaginationProps = {
  firstPage: number;
  lastPage: number;
  pageCount: number;
  remaining: number;
  onSelect: (page: number) => void;
  onLoadMore: () => void;
};

/** Page numbers around the current page, with the first and last always shown. */
function visiblePages(current: number, pageCount: number): (number | "gap")[] {
  const pages: (number | "gap")[] = [];
  for (let page = 1; page <= pageCount; page++) {
    if (page === 1 || page === pageCount || Math.abs(page - current) <= 1) {
      pages.push(page);
    } else if (pages[pages.length - 1] !== "gap") {
      pages.push("gap");
    }
  }
  return pages;
}

export function Pagination({
  firstPage,
  lastPage,
  pageCount,
  remaining,
  onSelect,
  onLoadMore,
}: PaginationProps) {
  if (pageCount <= 1) {
    return null;
  }
  return (
    <Nav aria-label="Pages">
      {remaining > 0 && (
        <Button variant="secondary" onClick={onLoadMore}>
          Load {pluralize(remaining, "more product", "more products")}
        </Button>
      )}
      <ol>
        {visiblePages(lastPage, pageCount).map((page, index) =>
          page === "gap" ? (
            <li key={`gap-${index}`} aria-hidden>
              …
            </li>
          ) : (
            <li key={page}>
              <PageButton
                type="button"
                $current={page >= firstPage && page <= lastPage}
                aria-current={page === lastPage ? "page" : undefined}
                onClick={() => onSelect(page)}
              >
                {page}
              </PageButton>
            </li>
          ),
        )}
      </ol>
    </Nav>
  );
}

const Nav = styled.nav`
  display: grid;
  justify-items: center;
  gap: ${spacing.lg};
  padding-block: ${spacing.xl};

  & ol {
    display: flex;
    align-items: center;
    gap: ${spacing.xs};
    color: ${colors.textMuted};
  }

  ${breakpoints.md} {
    gap: ${spacing.xl};
  }
`;

const PageButton = styled.button<{ $current: boolean }>`
  ${focusRing};
  min-width: 40px;
  height: 40px;
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};
  background: ${colors.surface};
  color: ${colors.text};
  font-size: ${fontSize.sm};
  cursor: pointer;

  ${({ $current }) =>
    $current &&
    css`
      border-color: ${colors.primary};
      background: ${colors.primary};
      color: ${colors.textInverse};
      font-weight: ${fontWeight.bold};
    `}

  ${breakpoints.md} {
    min-width: 44px;
    height: 44px;
  }
`;
