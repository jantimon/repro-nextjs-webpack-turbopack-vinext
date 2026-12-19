import { useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, colors, focusRing, fontSize, fontWeight, spacing } from "@example/theme";
import { Button } from "@example/ui";
import { LazyDirectionsDialog } from "./LazyDirectionsDialog";
import type { StoreDetails } from "./storeDetails";

type StoreContactProps = { store: StoreDetails };

export function StoreContact({ store }: StoreContactProps) {
  const [directionsOpen, setDirectionsOpen] = useState(false);

  return (
    <Wrapper aria-labelledby="store-contact-title">
      <h2 id="store-contact-title">Contact</h2>
      <address>
        Cairnline {store.name}
        <br />
        {store.street}
        <br />
        {store.postcode} {store.town}
      </address>
      <Phone href={`tel:${store.phone.replace(/\s/g, "")}`}>{store.phone}</Phone>
      <Button variant="secondary" onClick={() => setDirectionsOpen(true)}>
        Directions
      </Button>
      {directionsOpen && (
        <LazyDirectionsDialog store={store} onClose={() => setDirectionsOpen(false)} />
      )}
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: grid;
  gap: ${spacing.sm};
  justify-items: start;
  font-size: ${fontSize.sm};

  address {
    color: ${colors.textMuted};
    font-style: normal;
  }

  ${breakpoints.md} {
    grid-template-columns: 1fr auto auto;
    align-items: end;
    gap: ${spacing.lg};
  }
`;

const Phone = styled.a`
  ${focusRing};
  color: ${colors.primary};
  font-weight: ${fontWeight.medium};
`;
