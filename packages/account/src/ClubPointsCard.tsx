import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, spacing, surface } from "@example/theme";
import { LinkButton, ProgressBar } from "@example/ui";
import { customer } from "./accountData";

export function ClubPointsCard() {
  const { clubPoints, clubLevel, nextClubLevel } = customer;
  const pointsToGo = Math.max(nextClubLevel.points - clubPoints, 0);

  return (
    <Wrapper aria-labelledby="club-points-title">
      <h2 id="club-points-title">Cairnline Club</h2>
      <Balance>
        <strong>{clubPoints.toLocaleString("en-GB")}</strong> points · {clubLevel} level
      </Balance>
      <ProgressBar
        value={clubPoints / nextClubLevel.points}
        label={`Progress to ${nextClubLevel.name} level`}
        tone="success"
      />
      <Balance>
        {pointsToGo > 0
          ? `${pointsToGo} points to ${nextClubLevel.name}: free repairs and early sale access.`
          : `You have reached ${nextClubLevel.name}.`}
      </Balance>
      <LinkButton href="/club" variant="secondary">
        See your benefits
      </LinkButton>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  ${surface};
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.sm};
  padding: ${spacing.lg};

  ${breakpoints.md} {
    padding: ${spacing.xl};
  }
`;

const Balance = styled.p`
  margin: 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  strong {
    color: ${colors.text};
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }
`;
