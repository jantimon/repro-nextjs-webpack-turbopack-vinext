import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, spacing, truncate } from "@example/theme";
import { TextLink } from "./TextLink";

type BreadcrumbsProps = { items: { label: string; href?: string }[] };

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb">
      <Trail>
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <Crumb key={item.label}>
              {item.href && !last ? (
                <TextLink href={item.href}>{item.label}</TextLink>
              ) : (
                <span aria-current={last ? "page" : undefined}>{item.label}</span>
              )}
            </Crumb>
          );
        })}
      </Trail>
    </nav>
  );
}

const Trail = styled.ol`
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: ${spacing.xs};
  margin: 0;
  padding: 0;
  overflow: hidden;
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  list-style: none;

  ${breakpoints.md} {
    flex-wrap: wrap;
    font-size: ${fontSize.sm};
  }
`;

const Crumb = styled.li`
  display: flex;
  align-items: center;
  gap: ${spacing.xs};
  min-width: 0;

  & + &::before {
    content: "/";
    color: ${colors.border};
  }

  & > span {
    ${truncate};
    color: ${colors.text};
  }
`;
