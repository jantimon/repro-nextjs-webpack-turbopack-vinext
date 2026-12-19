import { styled } from "@yak/react";
import { colors, fontSize, spacing } from "@example/theme";
import { Drawer } from "@example/ui";
import type { Shipment } from "./accountData";
import { TrackingEvent } from "./TrackingEvent";

type OrderTrackingDrawerProps = {
  onClose: () => void;
  shipment: Shipment;
};

export default function OrderTrackingDrawer({ onClose, shipment }: OrderTrackingDrawerProps) {
  const events = [...shipment.events].reverse();
  const delivered = events.some((event) => event.kind === "delivered");
  const delayed = !delivered && events[0]?.kind === "problem";

  return (
    <Drawer open onClose={onClose} title="Track parcel">
      <Summary>
        {shipment.carrier} · {shipment.trackingNumber}
        <br />
        {delivered
          ? "Your parcel has been delivered."
          : delayed
            ? "Your parcel is delayed. The carrier will try again on the next working day."
            : "Your parcel is on its way."}
      </Summary>
      {events.length === 0 ? (
        <Summary>No tracking events yet. They usually appear a few hours after dispatch.</Summary>
      ) : (
        <Events aria-label="Tracking events, newest first">
          {events.map((event, index) => (
            <TrackingEvent key={event.id} event={event} latest={index === 0} />
          ))}
        </Events>
      )}
      <Summary>
        Times are shown in UTC. Questions about the delivery? The carrier can help with the tracking
        number above.
      </Summary>
    </Drawer>
  );
}

const Summary = styled.p`
  margin: 0 0 ${spacing.lg};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;

const Events = styled.ol`
  display: flex;
  flex-direction: column;
  margin: 0 0 ${spacing.lg};
  padding: 0 0 0 ${spacing.sm};
  border-left: 2px solid ${colors.border};
  list-style: none;
`;
