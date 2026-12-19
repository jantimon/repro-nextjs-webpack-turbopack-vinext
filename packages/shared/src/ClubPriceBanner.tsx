import { useState } from "react";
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
import { TextLink } from "@example/ui";

const CLUB_DISCOUNT = 5;

export function ClubPriceBanner() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Banner $expanded={expanded} aria-label="Club prices">
      <p>
        <strong>Club members save {CLUB_DISCOUNT} %</strong> on every full-price item.{" "}
        <TextLink href="/account/sign-in">Sign in</TextLink> or{" "}
        <TextLink href="/club">join for free</TextLink>.
      </p>
      <Toggle type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? "Less" : "How it works"}
      </Toggle>
      {expanded && (
        <p>
          The club price shows under the normal price. It is applied at checkout as soon as you are
          signed in, and it cannot be combined with sale prices.
        </p>
      )}
    </Banner>
  );
}

const Banner = styled.section<{ $expanded: boolean }>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm} ${spacing.md};
  margin-block: ${spacing.md};
  padding: ${spacing.md} ${spacing.lg};
  border-radius: ${radius.md};
  background: ${colors.primarySubtle};
  font-size: ${fontSize.sm};

  & strong {
    color: ${colors.primary};
    font-weight: ${fontWeight.bold};
  }

  ${({ $expanded }) =>
    $expanded &&
    css`
      border: 1px solid ${colors.primary};

      & > p:last-child {
        flex-basis: 100%;
        color: ${colors.textMuted};
      }
    `}
`;

const Toggle = styled.button`
  ${resetButton};
  ${focusRing};
  color: ${colors.primary};
  font-weight: ${fontWeight.medium};
  text-decoration: underline;
  text-underline-offset: 3px;
`;
