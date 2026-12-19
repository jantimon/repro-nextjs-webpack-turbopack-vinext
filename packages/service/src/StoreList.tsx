import { useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, spacing, visuallyHidden } from "@example/theme";
import { TextField } from "@example/ui";
import { stores, type Region } from "./storeDetails";
import { StoreListItem } from "./StoreListItem";
import { StoreRegionTabs } from "./StoreRegionTabs";

function countByRegion(): Record<Region, number> {
  const counts: Record<Region, number> = { north: 0, south: 0, east: 0, west: 0 };
  for (const store of stores) {
    counts[store.region] += 1;
  }
  return counts;
}

export function StoreList() {
  const [region, setRegion] = useState<Region | "all">("all");
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();

  const visible = stores
    .filter((store) => region === "all" || store.region === region)
    .filter(
      (store) =>
        search === "" ||
        store.town.toLowerCase().includes(search) ||
        store.postcode.toLowerCase().startsWith(search),
    )
    .sort((first, second) => first.distanceKm - second.distanceKm);

  return (
    <section aria-labelledby="store-list-title">
      <h2 id="store-list-title">All stores</h2>
      <TextField
        label="Town or postcode"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="e.g. Fellside"
      />
      <StoreRegionTabs value={region} counts={countByRegion()} onChange={setRegion} />
      <Status aria-live="polite">
        {visible.length} of {stores.length} stores, nearest first
      </Status>
      {visible.length === 0 ? (
        <p>No store matches “{query}”. Try a nearby town or another region.</p>
      ) : (
        <List>
          {visible.map((store) => (
            <li key={store.id}>
              <StoreListItem store={store} />
            </li>
          ))}
        </List>
      )}
    </section>
  );
}

const Status = styled.p`
  ${visuallyHidden};
`;

const List = styled.ul`
  display: grid;
  gap: ${spacing.md};
  margin-top: ${spacing.lg};

  ${breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${breakpoints.lg} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;
