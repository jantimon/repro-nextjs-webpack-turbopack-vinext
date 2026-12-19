import { useEffect, useMemo, useState } from "react";
import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  radius,
  spacing,
  surface,
} from "@example/theme";
import { Dialog, LinkButton, TextField } from "@example/ui";
import { stores, type OpeningSlot, type Store } from "./helpContent";
import { OpeningHours } from "./OpeningHours";
import { StoreDistance } from "./StoreDistance";

type StoreFinderDialogProps = { onClose: () => void };

const townDistances: Record<string, Record<string, number>> = {
  brindlewick: { brindlewick: 0.8, harbour: 41.5 },
  eastmere: { brindlewick: 40.2, harbour: 1.4 },
  "fernlea bridge": { brindlewick: 12.6, harbour: 29.3 },
  "quarnby moor": { brindlewick: 23.9, harbour: 18.1 },
};

function todaysHours(hours: OpeningSlot[], day: number): string {
  const slot = hours.find((entry) => entry.days.includes(day));
  return slot ? `${slot.opens}–${slot.closes}` : "Closed";
}

export default function StoreFinderDialog({ onClose }: StoreFinderDialogProps) {
  const [town, setTown] = useState("");
  const [today, setToday] = useState<number | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    setToday(new Date().getDay());
  }, []);

  const query = town.trim().toLowerCase();
  const distances = townDistances[query];

  const results = useMemo(() => {
    const withDistance = stores.map((store) => ({ store, km: distances?.[store.id] }));
    if (distances) {
      return withDistance.sort((first, second) => (first.km ?? 0) - (second.km ?? 0));
    }
    if (!query) {
      return withDistance;
    }
    return withDistance.filter(
      ({ store }) =>
        store.city.toLowerCase().includes(query) || store.name.toLowerCase().includes(query),
    );
  }, [distances, query]);

  return (
    <Dialog open onClose={onClose} title="Find a store" size="md">
      <TextField
        label="Town or postcode"
        placeholder="e.g. Eastmere"
        autoComplete="address-level2"
        value={town}
        onChange={(event) => setTown(event.target.value)}
        hint={distances ? "Sorted by distance from your town." : undefined}
      />
      {results.length === 0 ? (
        <Empty role="status">
          No store matches “{town}”. Try a nearby town, or order online with free delivery from €50.
        </Empty>
      ) : (
        <Results aria-label="Stores">
          {results.map(({ store, km }) => (
            <StoreRow
              key={store.id}
              store={store}
              km={km}
              hoursToday={today === null ? undefined : todaysHours(store.hours, today)}
              expanded={expandedId === store.id}
              onToggle={() => setExpandedId(expandedId === store.id ? null : store.id)}
            />
          ))}
        </Results>
      )}
    </Dialog>
  );
}

type StoreRowProps = {
  store: Store;
  km?: number;
  hoursToday?: string;
  expanded: boolean;
  onToggle: () => void;
};

function StoreRow({ store, km, hoursToday, expanded, onToggle }: StoreRowProps) {
  return (
    <Item>
      <Head>
        <div>
          <strong>{store.name}</strong>
          <address>
            {store.street}, {store.city}
          </address>
        </div>
        {km !== undefined && <StoreDistance km={km} />}
      </Head>
      {hoursToday && <p>Today {hoursToday}</p>}
      <button type="button" aria-expanded={expanded} onClick={onToggle}>
        {expanded ? "Hide opening hours" : "All opening hours"}
      </button>
      {expanded && <OpeningHours hours={store.hours} />}
      <LinkButton href={`/stores/${store.id}`} variant="secondary">
        Store details
      </LinkButton>
    </Item>
  );
}

const Results = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  margin: ${spacing.lg} 0 0;
  padding: 0;
  list-style: none;
`;

const Item = styled.li`
  ${surface};
  display: grid;
  gap: ${spacing.sm};
  padding: ${spacing.md};
  font-size: ${fontSize.sm};

  & > button {
    justify-self: start;
    padding: 0;
    border: 0;
    background: none;
    color: ${colors.primary};
    font: inherit;
    text-decoration: underline;
    cursor: pointer;
  }

  & > a,
  & > p {
    justify-self: start;
  }

  & > p {
    margin: 0;
    padding: ${spacing.xxs} ${spacing.sm};
    border-radius: ${radius.pill};
    background: ${colors.primarySubtle};
    color: ${colors.primary};
    font-weight: ${fontWeight.medium};
  }

  ${breakpoints.md} {
    padding: ${spacing.lg};
  }
`;

const Head = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${spacing.sm};

  & strong {
    display: block;
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  & address {
    color: ${colors.textMuted};
    font-style: normal;
  }
`;

const Empty = styled.p`
  margin: ${spacing.lg} 0 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;
