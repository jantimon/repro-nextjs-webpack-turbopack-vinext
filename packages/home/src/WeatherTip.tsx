import { useId, useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { weatherRegions } from "./homeContent";
import { LazyWeatherMapDialog } from "./LazyWeatherMapDialog";

export function WeatherTip() {
  const [regionId, setRegionId] = useState(weatherRegions[0].id);
  const [mapOpen, setMapOpen] = useState(false);
  const selectId = useId();
  const region = weatherRegions.find((item) => item.id === regionId) ?? weatherRegions[0];

  return (
    <Widget aria-labelledby={`${selectId}-title`}>
      <h2 id={`${selectId}-title`}>What to pack this weekend</h2>
      <label htmlFor={selectId}>Region</label>
      <select id={selectId} value={regionId} onChange={(event) => setRegionId(event.target.value)}>
        {weatherRegions.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>
      <Tip aria-live="polite" $severe={region.severe}>
        <strong>{region.forecast}</strong>
        {region.severe && " · Weather warning"}
        <br />
        {region.tip}
      </Tip>
      <button type="button" onClick={() => setMapOpen(true)}>
        Show map
      </button>
      {mapOpen && (
        <LazyWeatherMapDialog initialRegionId={region.id} onClose={() => setMapOpen(false)} />
      )}
    </Widget>
  );
}

const Widget = styled.section`
  display: grid;
  gap: ${spacing.sm};
  max-width: 28rem;
  padding: ${spacing.lg};
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};
  background: ${colors.surface};

  h2 {
    font-size: ${fontSize.lg};
  }

  label {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
    font-weight: ${fontWeight.bold};
    text-transform: uppercase;
  }

  button {
    justify-self: start;
    padding: 0;
    border: 0;
    background: none;
    color: ${colors.primary};
    font: inherit;
    font-size: ${fontSize.sm};
    text-decoration: underline;
    cursor: pointer;
  }

  select {
    padding: ${spacing.sm};
    border: 1px solid ${colors.borderStrong};
    border-radius: ${radius.sm};
    background: ${colors.background};
    font: inherit;
  }
`;

const Tip = styled.p<{ $severe: boolean }>`
  padding: ${spacing.md};
  border-radius: ${radius.sm};
  background: ${colors.successSubtle};
  font-size: ${fontSize.sm};

  ${({ $severe }) =>
    $severe &&
    css`
      background: ${colors.warningSubtle};
      color: ${colors.warning};
    `}
`;
