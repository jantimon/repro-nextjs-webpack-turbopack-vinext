import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing, truncate } from "@example/theme";
import { Divider } from "@example/ui";
import { MegaMenuLink } from "./MegaMenuLink";
import type { NavColumn } from "./navigation";

export function MegaMenuColumn({ column }: { column: NavColumn }) {
  const headingId = `mega-menu-${column.title.toLowerCase().replace(/\W+/g, "-")}`;

  return (
    <div>
      <Title id={headingId}>{column.title}</Title>
      <Divider />
      <Links aria-labelledby={headingId}>
        {column.links.map((link) => (
          <li key={link.href}>
            <MegaMenuLink link={link} />
          </li>
        ))}
      </Links>
    </div>
  );
}

const Title = styled.h3`
  ${truncate};
  margin-bottom: ${spacing.xs};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
  letter-spacing: 0.04em;
  text-transform: uppercase;
`;

const Links = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xxs};
  margin-top: ${spacing.sm};
`;
