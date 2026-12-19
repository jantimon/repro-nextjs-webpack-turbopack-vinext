import { styled } from "@yak/react";
import { breakpoints, spacing, truncate } from "@example/theme";
import { LinkButton } from "@example/ui";

type CtaLink = { label: string; href: string };

type HeroCtaProps = {
  primary: CtaLink;
  secondary?: CtaLink;
};

export function HeroCta({ primary, secondary }: HeroCtaProps) {
  return (
    <Actions>
      <LinkButton href={primary.href}>{primary.label}</LinkButton>
      {secondary && (
        <LinkButton href={secondary.href} variant="secondary">
          {secondary.label}
        </LinkButton>
      )}
      <small>Free returns within 30 days</small>
    </Actions>
  );
}

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.sm};
  margin-top: ${spacing.sm};

  & > a {
    flex: 1 1 100%;
  }

  small {
    ${truncate};
    flex-basis: 100%;
    opacity: 0.8;
  }

  ${breakpoints.sm} {
    gap: ${spacing.md};

    & > a {
      flex: 0 0 auto;
    }
  }
`;
