import { styled } from "@yak/react";
import { colors, focusRing, fontSize, fontWeight, motion, radius, spacing } from "@example/theme";

const stores = [
  { platform: "Phones", caption: "Download for", href: "https://apps.example.com/cairnline/phone" },
  {
    platform: "Tablets",
    caption: "Get it for",
    href: "https://apps.example.com/cairnline/tablet",
  },
];

export function AppStoreBadges() {
  return (
    <ul aria-label="Download the app">
      {stores.map((store) => (
        <li key={store.platform}>
          <StoreLink href={store.href} target="_blank" rel="noopener noreferrer">
            <span>{store.caption}</span>
            {store.platform}
          </StoreLink>
        </li>
      ))}
    </ul>
  );
}

const StoreLink = styled.a`
  ${focusRing};
  display: inline-flex;
  flex-direction: column;
  min-width: 132px;
  padding: ${spacing.xs} ${spacing.md};
  border-radius: ${radius.md};
  background: ${colors.text};
  color: ${colors.textInverse};
  font-size: ${fontSize.md};
  font-weight: ${fontWeight.bold};
  text-decoration: none;
  transition: background-color ${motion.fast};

  & > span {
    font-size: ${fontSize.xs};
    font-weight: ${fontWeight.regular};
  }

  &:hover {
    background: ${colors.primary};
  }
`;
