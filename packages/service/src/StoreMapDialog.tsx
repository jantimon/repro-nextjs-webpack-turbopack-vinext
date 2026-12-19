import { useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Dialog } from "@example/ui";
import { MapPin } from "./MapPin";
import { regions, stores, type Region } from "./storeDetails";
import { StoreListItem } from "./StoreListItem";

type StoreMapDialogProps = { initialStoreId?: string; onClose: () => void };

export default function StoreMapDialog({ initialStoreId, onClose }: StoreMapDialogProps) {
  const [activeId, setActiveId] = useState(initialStoreId ?? stores[0]?.id ?? "");
  const [region, setRegion] = useState<Region | "all">("all");

  const visible = stores.filter((store) => region === "all" || store.region === region);
  const active = stores.find((store) => store.id === activeId);

  const selectRegion = (next: Region | "all") => {
    setRegion(next);
    const first = stores.find((store) => next === "all" || store.region === next);
    if (first) {
      setActiveId(first.id);
    }
  };

  return (
    <Dialog open onClose={onClose} title="Our stores on the map" size="lg">
      <Layout>
        <div>
          <Map role="group" aria-label="Map of all stores">
            {visible.map((store) => (
              <MapPin
                key={store.id}
                name={store.name}
                x={store.map.x}
                y={store.map.y}
                active={store.id === activeId}
                onSelect={() => setActiveId(store.id)}
              />
            ))}
          </Map>
          <Legend aria-label="Filter by region">
            {[{ value: "all" as const, label: "All regions" }, ...regions].map((option) => (
              <RegionButton
                key={option.value}
                type="button"
                $selected={option.value === region}
                aria-pressed={option.value === region}
                onClick={() => selectRegion(option.value)}
              >
                {option.label}
              </RegionButton>
            ))}
          </Legend>
          {active && (
            <p aria-live="polite">
              Selected: Cairnline {active.name}, {active.distanceKm.toFixed(1)} km away
            </p>
          )}
        </div>
        <ul aria-label="Stores">
          {visible.map((store) => (
            <li key={store.id}>
              <StoreListItem store={store} active={store.id === activeId} onSelect={setActiveId} />
            </li>
          ))}
        </ul>
      </Layout>
    </Dialog>
  );
}

const Layout = styled.div`
  display: grid;
  gap: ${spacing.lg};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  ul {
    display: grid;
    gap: ${spacing.sm};
  }

  ${breakpoints.lg} {
    grid-template-columns: 3fr 2fr;
    align-items: start;

    ul {
      max-height: 560px;
      overflow-y: auto;
      padding-right: ${spacing.xs};
    }
  }
`;

const Map = styled.div`
  position: relative;
  aspect-ratio: 4 / 3;
  border: 1px solid ${colors.border};
  border-radius: ${radius.lg};
  background:
    radial-gradient(circle at 30% 20%, ${colors.successSubtle} 0 18%, transparent 19%),
    radial-gradient(circle at 75% 60%, ${colors.primarySubtle} 0 24%, transparent 25%),
    linear-gradient(170deg, ${colors.surfaceRaised}, ${colors.accentSubtle});
  overflow: hidden;

  ${breakpoints.md} {
    aspect-ratio: 16 / 10;
  }
`;

const Legend = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.xs};
  margin-block: ${spacing.md};
`;

const RegionButton = styled.button<{ $selected: boolean }>`
  padding: ${spacing.xs} ${spacing.md};
  border: 1px solid ${({ $selected }) => ($selected ? colors.primary : colors.border)};
  border-radius: ${radius.pill};
  background: ${({ $selected }) => ($selected ? colors.primarySubtle : colors.surface)};
  color: ${({ $selected }) => ($selected ? colors.primary : colors.text)};
  font: inherit;
  font-weight: ${fontWeight.medium};
  cursor: pointer;
`;
