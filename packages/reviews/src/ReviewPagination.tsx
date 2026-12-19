import { css, styled } from "@yak/react";
import {
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  resetButton,
  spacing,
} from "@example/theme";

type ReviewPaginationProps = { page: number; pageCount: number; onChange: (page: number) => void };

export function ReviewPagination({ page, pageCount, onChange }: ReviewPaginationProps) {
  if (pageCount < 2) {
    return null;
  }

  return (
    <nav aria-label="Review pages">
      <Pages>
        {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
          <li key={number}>
            <PageButton
              type="button"
              aria-label={`Page ${number} of ${pageCount}`}
              aria-current={number === page ? "page" : undefined}
              $current={number === page}
              onClick={() => {
                onChange(number);
                window.scrollTo({ top: 0 });
              }}
            >
              {number}
            </PageButton>
          </li>
        ))}
      </Pages>
    </nav>
  );
}

const Pages = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${spacing.xs};
  margin-block: ${spacing.xl};
`;

const PageButton = styled.button<{ $current: boolean }>`
  ${resetButton};
  ${focusRing};
  min-width: 40px;
  height: 40px;
  padding-inline: ${spacing.sm};
  border: 1px solid ${colors.border};
  border-radius: ${radius.sm};
  font-size: ${fontSize.sm};

  &:hover {
    border-color: ${colors.borderStrong};
  }

  ${({ $current }) =>
    $current &&
    css`
      border-color: ${colors.text};
      background: ${colors.text};
      color: ${colors.textInverse};
      font-weight: ${fontWeight.bold};
    `}
`;
