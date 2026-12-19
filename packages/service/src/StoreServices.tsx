import { useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, spacing, surface } from "@example/theme";
import { Button } from "@example/ui";
import { LazyAppointmentDialog } from "./LazyAppointmentDialog";
import { serviceInfo, type StoreDetails, type StoreService } from "./storeDetails";
import { StoreServiceIcons } from "./StoreServiceIcons";

type StoreServicesProps = { store: StoreDetails };

const bookable: StoreService[] = ["boot-fitting", "repair"];

export function StoreServices({ store }: StoreServicesProps) {
  const [booking, setBooking] = useState<StoreService | null>(null);

  if (store.services.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="store-services-title">
      <h2 id="store-services-title">Services in this store</h2>
      <List>
        {store.services.map((service) => (
          <Item key={service}>
            <StoreServiceIcons services={[service]} />
            <div>
              <h3>{serviceInfo[service].label}</h3>
              <p>{serviceInfo[service].description}</p>
              <Meta>
                {serviceInfo[service].duration} · {serviceInfo[service].price}
              </Meta>
            </div>
            {bookable.includes(service) && (
              <Button size="sm" variant="secondary" onClick={() => setBooking(service)}>
                Book
              </Button>
            )}
          </Item>
        ))}
      </List>
      {booking && (
        <LazyAppointmentDialog
          store={store}
          initialService={booking}
          onClose={() => setBooking(null)}
        />
      )}
    </section>
  );
}

const List = styled.ul`
  display: grid;
  gap: ${spacing.md};
  margin-top: ${spacing.md};

  ${breakpoints.lg} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const Item = styled.li`
  ${surface};
  display: grid;
  grid-template-columns: auto 1fr;
  gap: ${spacing.sm} ${spacing.md};
  padding: ${spacing.lg};

  h3 {
    font-weight: ${fontWeight.bold};
  }

  p {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  button {
    grid-column: 2;
    justify-self: start;
  }
`;

const Meta = styled.span`
  display: block;
  margin-top: ${spacing.xs};
  color: ${colors.text};
  font-size: ${fontSize.xs};
`;
