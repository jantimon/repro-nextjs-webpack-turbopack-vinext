import { styled } from "@yak/react";
import { SeasonTag } from "@example/product";
import { breakpoints, colors, fontSize, radius, spacing } from "@example/theme";

type UsageTagsProps = { activities: string[]; season?: string };

export function UsageTags({ activities, season }: UsageTagsProps) {
  if (activities.length === 0 && !season) {
    return null;
  }
  return (
    <Tags aria-label="Made for">
      {season && (
        <li>
          <SeasonTag season={season} />
        </li>
      )}
      {activities.map((activity) => (
        <li key={activity}>{activity}</li>
      ))}
    </Tags>
  );
}

const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.xs};

  & > li {
    padding: ${spacing.xxs} ${spacing.sm};
    border: 1px solid ${colors.border};
    border-radius: ${radius.pill};
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }

  ${breakpoints.md} {
    gap: ${spacing.sm};
  }
`;
