import Link from "next/link";
import type { ReactNode } from "react";
import { css, styled } from "@yak/react";
import { colors, focusRing, fontSize, motion, radius, resetButton, spacing } from "@example/theme";

type ChipProps = { selected?: boolean; onClick?: () => void; href?: string; children: ReactNode };

export function Chip({ selected = false, onClick, href, children }: ChipProps) {
  if (href) {
    return (
      <Pill $selected={selected}>
        <Link href={href}>{children}</Link>
      </Pill>
    );
  }
  return (
    <Pill $selected={selected}>
      <button type="button" aria-pressed={selected} onClick={onClick}>
        {children}
      </button>
    </Pill>
  );
}

const Pill = styled.span<{ $selected: boolean }>`
  display: inline-flex;

  & > a,
  & > button {
    ${resetButton};
    ${focusRing};
    padding: ${spacing.xs} ${spacing.md};
    border: 1px solid ${colors.border};
    border-radius: ${radius.pill};
    color: ${colors.text};
    font-size: ${fontSize.sm};
    text-decoration: none;
    white-space: nowrap;
    transition: border-color ${motion.fast};
  }

  & > a:hover,
  & > button:hover {
    border-color: ${colors.borderStrong};
  }

  ${({ $selected }) =>
    $selected &&
    css`
      & > a,
      & > button {
        border-color: ${colors.primary};
        background: ${colors.primarySubtle};
        color: ${colors.primary};
      }
    `}
`;
