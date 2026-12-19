import { styled } from "@yak/react";
import { colors, fontSize, spacing, surface } from "@example/theme";
import { TextLink } from "@example/ui";
import { popularPages } from "./campaignContent";

export function NotFoundLinks() {
  return (
    <nav aria-labelledby="not-found-links-title">
      <h2 id="not-found-links-title">Popular pages</h2>
      <List>
        {popularPages.map((page) => (
          <Item key={page.href}>
            <TextLink href={page.href} withArrow>
              {page.label}
            </TextLink>
            <p>{page.description}</p>
          </Item>
        ))}
      </List>
    </nav>
  );
}

const List = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: ${spacing.md};
  margin-top: ${spacing.md};
  list-style: none;
`;

const Item = styled.li`
  ${surface};
  display: grid;
  gap: ${spacing.xs};
  padding: ${spacing.md} ${spacing.lg};

  p {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }
`;
