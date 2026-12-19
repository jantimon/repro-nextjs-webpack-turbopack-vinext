import Link from "next/link";
import { useId, useState } from "react";
import { css, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  motion,
  resetButton,
  spacing,
} from "@example/theme";
import { Icon } from "@example/ui";

type FooterLinkColumnProps = {
  title: string;
  links: { label: string; href: string }[];
};

export function FooterLinkColumn({ title, links }: FooterLinkColumnProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();

  return (
    <nav aria-label={title}>
      <h2>
        <Toggle
          type="button"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((current) => !current)}
          $open={open}
        >
          {title}
          <Icon name="chevronDown" size={16} />
        </Toggle>
      </h2>
      <Links id={listId} $open={open}>
        {links.map((link) => (
          <li key={link.href}>
            <FooterLink href={link.href}>{link.label}</FooterLink>
          </li>
        ))}
      </Links>
    </nav>
  );
}

const Toggle = styled.button<{ $open: boolean }>`
  ${resetButton};
  ${focusRing};
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: ${spacing.md} 0;
  border-bottom: 1px solid ${colors.border};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};

  svg {
    transition: transform ${motion.fast};
    transform: rotate(${({ $open }) => ($open ? "180deg" : "0deg")});
  }

  ${breakpoints.md} {
    padding: 0 0 ${spacing.sm};
    border-bottom: 0;
    pointer-events: none;

    svg {
      display: none;
    }
  }
`;

const Links = styled.ul<{ $open: boolean }>`
  display: none;
  flex-direction: column;
  gap: ${spacing.xs};
  padding-block: ${spacing.sm};

  ${({ $open }) =>
    $open &&
    css`
      display: flex;
    `}

  ${breakpoints.md} {
    display: flex;
    padding-block: 0;
  }
`;

const FooterLink = styled(Link)`
  ${focusRing};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  &:hover {
    color: ${colors.text};
  }
`;
