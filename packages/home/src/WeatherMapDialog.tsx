import { useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Dialog, SegmentedControl } from "@example/ui";
import { weatherRegions } from "./homeContent";

type DayForecast = { day: string; high: number; low: number; summary: string };

const forecasts: Record<string, DayForecast[]> = {
  lakes: [
    { day: "Fri", high: 5, low: 1, summary: "Showers" },
    { day: "Sat", high: 4, low: 0, summary: "Rain, clearing late" },
    { day: "Sun", high: 6, low: -1, summary: "Dry, light wind" },
  ],
  alps: [
    { day: "Fri", high: -7, low: -14, summary: "Snow showers" },
    { day: "Sat", high: -9, low: -16, summary: "Storm above 2,000 m" },
    { day: "Sun", high: -4, low: -11, summary: "Sunny, cold" },
  ],
  coast: [
    { day: "Fri", high: 10, low: 5, summary: "Bright" },
    { day: "Sat", high: 9, low: 4, summary: "Bright, breezy" },
    { day: "Sun", high: 8, low: 3, summary: "Cloud from noon" },
  ],
  forest: [
    { day: "Fri", high: 2, low: -2, summary: "Morning fog" },
    { day: "Sat", high: 3, low: -1, summary: "Overcast" },
    { day: "Sun", high: 4, low: 0, summary: "Drizzle" },
  ],
};

type WeatherMapDialogProps = { onClose: () => void; initialRegionId: string };

export default function WeatherMapDialog({ onClose, initialRegionId }: WeatherMapDialogProps) {
  const [regionId, setRegionId] = useState(initialRegionId);
  const region = weatherRegions.find((item) => item.id === regionId) ?? weatherRegions[0];
  const days = forecasts[region.id] ?? [];

  return (
    <Dialog open onClose={onClose} title="Weekend weather" size="lg">
      <SegmentedControl
        label="Region"
        value={region.id}
        options={weatherRegions.map((item) => ({ value: item.id, label: item.name }))}
        onChange={setRegionId}
      />
      <MapArea
        role="img"
        aria-label={`Map of ${region.name}: ${region.forecast}`}
        $severe={region.severe}
      >
        <svg viewBox="0 0 24 24" width={72} height={72} aria-hidden>
          <path d="m3 20 6-11 4 6 3-4 5 9H3Z" />
        </svg>
        <span>{region.name}</span>
      </MapArea>
      <Days>
        {days.map((day) => (
          <li key={day.day}>
            <strong>{day.day}</strong>
            <span>{day.summary}</span>
            <span>
              {day.high}° / {day.low}°
            </span>
          </li>
        ))}
      </Days>
      <p>{region.tip}</p>
    </Dialog>
  );
}

const MapArea = styled.div<{ $severe: boolean }>`
  display: grid;
  place-items: center;
  gap: ${spacing.xs};
  aspect-ratio: 16 / 9;
  margin-block: ${spacing.lg};
  border: 2px solid ${({ $severe }) => ($severe ? colors.warning : colors.border)};
  border-radius: ${radius.md};
  background: ${({ $severe }) => ($severe ? colors.warningSubtle : colors.primarySubtle)};
  color: ${colors.primary};
  font-weight: ${fontWeight.bold};

  svg {
    fill: currentColor;
    opacity: 0.5;
  }
`;

const Days = styled.ul`
  display: grid;
  gap: ${spacing.sm};
  margin-bottom: ${spacing.md};
  list-style: none;

  li {
    display: grid;
    gap: ${spacing.xxs};
    padding: ${spacing.md};
    border: 1px solid ${colors.border};
    border-radius: ${radius.md};
    font-size: ${fontSize.sm};
  }

  ${breakpoints.sm} {
    grid-template-columns: repeat(3, 1fr);
  }
`;
