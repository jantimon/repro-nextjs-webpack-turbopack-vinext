import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing, surface } from "@example/theme";
import type { StoreDetails } from "./storeDetails";

type StoreGettingThereProps = { store: StoreDetails };

export function StoreGettingThere({ store }: StoreGettingThereProps) {
  return (
    <section aria-labelledby="store-getting-there-title">
      <h2 id="store-getting-there-title">Getting there</h2>
      <Panel>
        <div>
          <Label>Public transport</Label>
          <ul>
            {store.transit.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <div>
          <Label>Parking</Label>
          <p>{store.parking}</p>
        </div>
      </Panel>
    </section>
  );
}

const Panel = styled.div`
  ${surface};
  display: grid;
  gap: ${spacing.lg};
  margin-top: ${spacing.md};
  padding: ${spacing.lg};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  li + li {
    margin-top: ${spacing.xs};
  }
`;

const Label = styled.h3`
  margin-bottom: ${spacing.xs};
  color: ${colors.text};
  font-weight: ${fontWeight.bold};
`;
