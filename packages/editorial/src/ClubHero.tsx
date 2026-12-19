import { useState } from "react";
import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  lineHeight,
  motion,
  pagePadding,
  radius,
  spacing,
} from "@example/theme";
import { LinkButton } from "@example/ui";
import { clubLevels } from "./editorialContent";
import { LazyClubJoinDialog } from "./LazyClubJoinDialog";

export function ClubHero() {
  const [joinOpen, setJoinOpen] = useState(false);
  const [joined, setJoined] = useState(false);
  const topRate = Math.max(...clubLevels.map((level) => level.pointsPerEuro));

  return (
    <Hero aria-labelledby="club-hero-title">
      <h2 id="club-hero-title">Collect points on every trip you plan</h2>
      <p>
        Join the Cairnline Club for free. Earn up to {topRate} points per euro, get member prices
        and a voucher on your birthday.
      </p>
      <div>
        {joined ? (
          <strong role="status">Welcome to the club! Check your inbox to confirm.</strong>
        ) : (
          <JoinButton type="button" onClick={() => setJoinOpen(true)}>
            Join for free
          </JoinButton>
        )}
        <LinkButton href="#club-levels" variant="secondary">
          See the levels
        </LinkButton>
      </div>
      {joinOpen && (
        <LazyClubJoinDialog
          onClose={() => setJoinOpen(false)}
          onJoined={() => {
            setJoined(true);
            setJoinOpen(false);
          }}
        />
      )}
    </Hero>
  );
}

const Hero = styled.section`
  ${pagePadding};
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  padding-block: ${spacing.xxl};
  background: ${colors.primary};
  color: ${colors.textInverse};

  & > h2 {
    max-width: 22ch;
    font-size: ${fontSize.xxl};
    font-weight: ${fontWeight.bold};
    line-height: ${lineHeight.tight};
  }

  & > p {
    max-width: 52ch;
    font-size: ${fontSize.lg};
  }

  & > div {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: ${spacing.md};
    margin-top: ${spacing.sm};
  }

  ${breakpoints.md} {
    padding-block: ${spacing.xxxl};

    & > h2 {
      font-size: ${fontSize.display};
    }
  }
`;

const JoinButton = styled.button`
  ${focusRing};
  padding: ${spacing.sm} ${spacing.xl};
  border: 0;
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.primary};
  font-size: ${fontSize.md};
  font-weight: ${fontWeight.bold};
  cursor: pointer;
  transition: background-color ${motion.fast};

  &:hover {
    background: ${colors.primarySubtle};
  }
`;
