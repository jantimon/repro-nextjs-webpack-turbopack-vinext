import { css, styled } from "@yak/react";
import { colors, radius, shadow, spacing, surface } from "@example/theme";
import { Icon, IconButton } from "@example/ui";

type ZoomControlsProps = {
  zoom: number;
  min: number;
  max: number;
  onChange: (zoom: number) => void;
};

const STEP = 0.5;

export function ZoomControls({ zoom, min, max, onChange }: ZoomControlsProps) {
  const zoomed = zoom > min;
  return (
    <Bar role="group" aria-label="Zoom" $zoomed={zoomed}>
      <IconButton
        icon={<Icon name="minus" />}
        label="Zoom out"
        size="sm"
        disabled={zoom <= min}
        onClick={() => onChange(Math.max(min, zoom - STEP))}
      />
      <output aria-live="polite">{Math.round(zoom * 100)} %</output>
      <IconButton
        icon={<Icon name="plus" />}
        label="Zoom in"
        size="sm"
        disabled={zoom >= max}
        onClick={() => onChange(Math.min(max, zoom + STEP))}
      />
      <IconButton
        icon={<Icon name="close" />}
        label="Reset zoom"
        size="sm"
        disabled={!zoomed}
        onClick={() => onChange(min)}
      />
    </Bar>
  );
}

const Bar = styled.div<{ $zoomed: boolean }>`
  ${surface};
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  padding: ${spacing.xs};
  border-radius: ${radius.pill};
  box-shadow: ${shadow.md};

  & > output {
    min-width: 48px;
    color: ${colors.textMuted};
    text-align: center;
    font-variant-numeric: tabular-nums;
  }

  ${({ $zoomed }) =>
    $zoomed &&
    css`
      & > output {
        color: ${colors.primary};
      }
    `}
`;
