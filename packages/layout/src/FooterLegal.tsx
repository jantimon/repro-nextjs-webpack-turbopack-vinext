import Link from "next/link";
import { useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, colors, focusRing, fontSize, resetButton, spacing } from "@example/theme";
import { LazyCountryDialog } from "./LazyCountryDialog";

const legalLinks = [
  { label: "Imprint", href: "/legal/imprint" },
  { label: "Privacy", href: "/legal/privacy" },
  { label: "Terms of sale", href: "/legal/terms" },
  { label: "Cookie settings", href: "/legal/cookies" },
];

export function FooterLegal() {
  const [countryOpen, setCountryOpen] = useState(false);

  return (
    <Bar>
      <p>© 2026 Cairnline Outdoor. Prices include VAT.</p>
      <CountryButton type="button" aria-haspopup="dialog" onClick={() => setCountryOpen(true)}>
        Velmora · English
      </CountryButton>
      <ul>
        {legalLinks.map((link) => (
          <li key={link.href}>
            <LegalLink href={link.href}>{link.label}</LegalLink>
          </li>
        ))}
      </ul>
      {countryOpen && <LazyCountryDialog onClose={() => setCountryOpen(false)} />}
    </Bar>
  );
}

const Bar = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: ${spacing.md};
  }

  ${breakpoints.md} {
    flex-direction: row;
    justify-content: space-between;
  }
`;

const LegalLink = styled(Link)`
  ${focusRing};
  color: inherit;

  &:hover {
    color: ${colors.text};
    text-decoration: underline;
  }
`;

const CountryButton = styled.button`
  ${resetButton};
  ${focusRing};
  text-decoration: underline;

  &:hover {
    color: ${colors.text};
  }
`;
