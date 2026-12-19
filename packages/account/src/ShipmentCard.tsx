import { useState } from "react";
import { styled } from "@yak/react";
import { colors, fontSize, spacing, truncate } from "@example/theme";
import { Button, Card } from "@example/ui";
import type { Shipment } from "./accountData";
import { LazyOrderTrackingDrawer } from "./LazyOrderTrackingDrawer";

export function ShipmentCard({ shipment }: { shipment: Shipment }) {
  const [tracking, setTracking] = useState(false);
  const latest = shipment.events.at(-1);

  return (
    <Card>
      <Details>
        <div>
          <dt>Carrier</dt>
          <dd>{shipment.carrier}</dd>
        </div>
        <div>
          <dt>Tracking number</dt>
          <TrackingNumber>{shipment.trackingNumber}</TrackingNumber>
        </div>
        {latest && (
          <div>
            <dt>Latest update</dt>
            <dd>{latest.description}</dd>
          </div>
        )}
      </Details>
      <Button variant="secondary" size="sm" onClick={() => setTracking(true)}>
        Track parcel
      </Button>
      {tracking && (
        <LazyOrderTrackingDrawer shipment={shipment} onClose={() => setTracking(false)} />
      )}
    </Card>
  );
}

const Details = styled.dl`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  margin: 0 0 ${spacing.md};

  dt {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }

  dd {
    margin: 0;
  }
`;

const TrackingNumber = styled.dd`
  ${truncate};
  font-family: monospace;
  color: ${colors.text};
  letter-spacing: 0.04em;
`;
