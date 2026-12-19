import { useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, radius, shadow, spacing } from "@example/theme";
import { LazyStoreMapDialog } from "./LazyStoreMapDialog";
import { stores } from "./storeDetails";

export function StoreMapTeaser() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <section aria-labelledby="store-map-title">
      <h2 id="store-map-title">Find us on the map</h2>
      <MapButton
        type="button"
        aria-label={`Open the map with all ${stores.length} stores`}
        onClick={() => setSelectedId(stores[0]?.id ?? null)}
      >
        {stores.map((store) => (
          <Dot
            key={store.id}
            $x={store.map.x}
            $y={store.map.y}
            $flagship={store.label === "Flagship"}
          />
        ))}
        <span>Open map</span>
      </MapButton>
      {selectedId && (
        <LazyStoreMapDialog initialStoreId={selectedId} onClose={() => setSelectedId(null)} />
      )}
    </section>
  );
}

const MapButton = styled.button`
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  margin-top: ${spacing.md};
  border: 1px solid ${colors.border};
  border-radius: ${radius.lg};
  background: linear-gradient(
    160deg,
    ${colors.successSubtle} 0%,
    ${colors.primarySubtle} 70%,
    ${colors.accentSubtle} 100%
  );
  cursor: pointer;
  overflow: hidden;

  span {
    position: absolute;
    right: ${spacing.md};
    bottom: ${spacing.md};
    padding: ${spacing.xs} ${spacing.md};
    border-radius: ${radius.pill};
    background: ${colors.surface};
    box-shadow: ${shadow.sm};
    color: ${colors.text};
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.medium};
  }

  ${breakpoints.md} {
    aspect-ratio: 21 / 9;
  }
`;

const Dot = styled.i<{ $x: number; $y: number; $flagship: boolean }>`
  position: absolute;
  left: ${({ $x }) => `${$x}%`};
  top: ${({ $y }) => `${$y}%`};
  width: ${({ $flagship }) => ($flagship ? "18px" : "12px")};
  aspect-ratio: 1;
  border: 2px solid ${colors.surface};
  border-radius: 50%;
  background: ${colors.primary};
  transform: translate(-50%, -50%);
`;
