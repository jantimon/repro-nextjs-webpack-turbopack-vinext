import { useState } from "react";
import { css, styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Badge } from "@example/ui";
import { LazyEventSignupDialog } from "./LazyEventSignupDialog";
import type { StoreDetails, StoreEvent } from "./storeDetails";

type StoreEventsProps = { store: StoreDetails };

const kindLabels: Record<StoreEvent["kind"], string> = {
  workshop: "Workshop",
  talk: "Talk",
  meetup: "Meetup",
};

export function StoreEvents({ store }: StoreEventsProps) {
  const [signupFor, setSignupFor] = useState<StoreEvent | null>(null);

  return (
    <section aria-labelledby="store-events-title">
      <h2 id="store-events-title">Workshops and talks</h2>
      {store.events.length === 0 ? (
        <p>No events planned at the moment. New dates are announced in our newsletter.</p>
      ) : (
        <List>
          {store.events.map((event) => {
            const full = event.spotsLeft === 0;
            return (
              <Item key={event.id} $full={full}>
                <Badge tone={event.kind === "workshop" ? "accent" : "neutral"}>
                  {kindLabels[event.kind]}
                </Badge>
                <h3>{event.title}</h3>
                <time>{event.date}</time>
                <p>{event.description}</p>
                <Footer>
                  <span>
                    {event.priceCents === 0 ? "Free" : formatPrice(event.priceCents)}
                    {!full && event.spotsLeft <= 5 && ` · ${event.spotsLeft} places left`}
                  </span>
                  {full ? (
                    <Badge tone="warning">Fully booked</Badge>
                  ) : (
                    <button type="button" onClick={() => setSignupFor(event)}>
                      Sign up
                    </button>
                  )}
                </Footer>
              </Item>
            );
          })}
        </List>
      )}
      {signupFor && (
        <LazyEventSignupDialog
          event={signupFor}
          storeName={store.name}
          onClose={() => setSignupFor(null)}
        />
      )}
    </section>
  );
}

const List = styled.ul`
  display: grid;
  gap: ${spacing.md};
  margin-top: ${spacing.md};

  ${breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${breakpoints.lg} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const Item = styled.li<{ $full: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.xs};
  padding: ${spacing.lg};
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};

  h3 {
    font-weight: ${fontWeight.bold};
  }

  time,
  p {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  ${({ $full }) =>
    $full &&
    css`
      background: ${colors.surfaceRaised};
      border-style: dashed;
    `}
`;

const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  align-self: stretch;
  margin-top: auto;
  padding-top: ${spacing.sm};
  font-size: ${fontSize.sm};

  button {
    border: 0;
    padding: 0;
    background: none;
    color: ${colors.primary};
    font: inherit;
    font-weight: ${fontWeight.medium};
    cursor: pointer;
  }
`;
