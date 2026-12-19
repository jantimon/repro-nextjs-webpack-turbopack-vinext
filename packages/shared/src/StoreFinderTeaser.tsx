import { useState } from "react";
import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  spacing,
  surface,
} from "@example/theme";
import { LinkButton } from "@example/ui";
import { stores } from "./helpContent";
import { LazyStoreFinderDialog } from "./LazyStoreFinderDialog";
import { OpeningHours } from "./OpeningHours";

export function StoreFinderTeaser() {
  const [finderOpen, setFinderOpen] = useState(false);
  const store = stores[0];
  if (!store) {
    return null;
  }

  return (
    <Panel aria-labelledby="store-finder-title">
      <div>
        <h2 id="store-finder-title">Visit a store</h2>
        <strong>{store.name}</strong>
        <address>
          {store.street}
          <br />
          {store.city}
        </address>
        <ul aria-label="Services in this store">
          {store.services.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
      </div>
      <OpeningHours hours={store.hours} />
      <div>
        <LinkButton href={`/stores/${store.id}`}>Store details</LinkButton>
        {stores.length > 1 && (
          <SwitchButton type="button" onClick={() => setFinderOpen(true)}>
            Find another store
          </SwitchButton>
        )}
      </div>
      {finderOpen && <LazyStoreFinderDialog onClose={() => setFinderOpen(false)} />}
    </Panel>
  );
}

const Panel = styled.section`
  ${surface};
  display: grid;
  gap: ${spacing.lg};
  padding: ${spacing.lg};
  font-size: ${fontSize.sm};

  strong {
    display: block;
    margin-block: ${spacing.sm} ${spacing.xs};
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: ${spacing.xs};
    margin-top: ${spacing.md};
  }

  li {
    padding: ${spacing.xxs} ${spacing.sm};
    border-radius: ${radius.pill};
    background: ${colors.primarySubtle};
    color: ${colors.primary};
  }

  ${breakpoints.md} {
    grid-template-columns: 2fr 1fr 1fr;
    align-items: start;
    padding: ${spacing.xl};
  }
`;

const SwitchButton = styled.button`
  ${focusRing};
  display: block;
  margin-top: ${spacing.sm};
  border: 0;
  padding: 0;
  background: none;
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  text-decoration: underline;
  cursor: pointer;
`;
