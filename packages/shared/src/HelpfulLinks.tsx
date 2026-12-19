import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing, surface } from "@example/theme";
import { TextLink } from "@example/ui";
import { helpfulLinks } from "./sectionContent";

export function HelpfulLinks() {
  return (
    <Wrapper aria-labelledby="helpful-links-title">
      <h2 id="helpful-links-title">Quick help</h2>
      <List>
        {helpfulLinks.map((link) => (
          <li key={link.label}>
            <TextLink href={link.href}>{link.label}</TextLink>
          </li>
        ))}
      </List>
    </Wrapper>
  );
}

const Wrapper = styled.nav`
  ${surface};
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  margin-block: ${spacing.lg};
  padding: ${spacing.lg};

  & > h2 {
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }
`;

const List = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: ${spacing.sm} ${spacing.lg};
  margin: 0;
  padding: 0;
  list-style: none;

  & > li {
    padding-left: ${spacing.sm};
    border-left: 2px solid ${colors.border};
    font-size: ${fontSize.sm};
  }
`;
