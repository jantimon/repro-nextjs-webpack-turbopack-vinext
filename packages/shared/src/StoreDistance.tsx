import { styled } from "@yak/react";
import { colors, fontSize, spacing } from "@example/theme";
import { Icon } from "@example/ui";

type StoreDistanceProps = { km: number };

const WALKING_LIMIT_KM = 2.5;
const WALKING_KMH = 4.5;
const DRIVING_KMH = 40;

export function StoreDistance({ km }: StoreDistanceProps) {
  const walking = km <= WALKING_LIMIT_KM;
  const minutes = Math.max(1, Math.round((km / (walking ? WALKING_KMH : DRIVING_KMH)) * 60));
  const distance = km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`;

  return (
    <Distance $walking={walking}>
      <Icon name={walking ? "user" : "truck"} size={16} />
      <span>{distance}</span>
      <span aria-label={`about ${minutes} minutes ${walking ? "on foot" : "by car"}`}>
        · {minutes} min
      </span>
    </Distance>
  );
}

const Distance = styled.span<{ $walking: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  font-variant-numeric: tabular-nums;

  & > svg {
    color: ${({ $walking }) => ($walking ? colors.success : colors.primary)};
  }
`;
