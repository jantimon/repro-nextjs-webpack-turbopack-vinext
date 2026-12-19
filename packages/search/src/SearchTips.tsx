import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, lineHeight, spacing, surface } from "@example/theme";
import { Icon } from "@example/ui";
import { searchTips } from "./searchContent";

export function SearchTips() {
  return (
    <Box aria-labelledby="search-tips-title">
      <h2 id="search-tips-title">Tips for your search</h2>
      <Tips>
        {searchTips.map((tip) => (
          <li key={tip}>
            <Icon name="check" size={16} />
            {tip}
          </li>
        ))}
      </Tips>
    </Box>
  );
}

const Box = styled.section`
  ${surface};
  padding: ${spacing.lg};

  & h2 {
    margin-bottom: ${spacing.sm};
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }
`;

const Tips = styled.ul`
  display: grid;
  gap: ${spacing.sm};
  font-size: ${fontSize.sm};
  line-height: ${lineHeight.normal};

  & li {
    display: flex;
    gap: ${spacing.sm};
  }

  & svg {
    margin-top: 3px;
    color: ${colors.success};
  }
`;
