import Link from "next/link";
import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  motion,
  spacing,
} from "@example/theme";
import { OpeningHours } from "@example/shared";
import { Card } from "@example/ui";
import type { StoreDetails } from "./storeDetails";
import { StoreServiceIcons } from "./StoreServiceIcons";

type StoreListItemProps = {
  store: StoreDetails;
  active?: boolean;
  onSelect?: (storeId: string) => void;
};

export function StoreListItem({ store, active = false, onSelect }: StoreListItemProps) {
  const distance =
    store.distanceKm < 10 ? store.distanceKm.toFixed(1) : Math.round(store.distanceKm).toString();

  return (
    <Card $interactive aria-current={active ? "true" : undefined}>
      <Header>
        <Name>
          {onSelect ? (
            <button type="button" onClick={() => onSelect(store.id)}>
              {store.name}
            </button>
          ) : (
            store.name
          )}
        </Name>
        <span>{distance} km</span>
      </Header>
      <address>
        {store.street}, {store.postcode} {store.town}
      </address>
      <OpeningHours hours={store.hours} />
      <Footer>
        <StoreServiceIcons services={store.services} />
        <Link href={`/stores/${store.id}`}>Store details</Link>
      </Footer>
    </Card>
  );
}

const Header = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${spacing.sm};
  margin-bottom: ${spacing.xs};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  transition: transform ${motion.normal};

  ${Card}:hover & {
    transform: translateY(-2px);
  }
`;

const Name = styled.h3`
  color: ${colors.text};
  font-size: ${fontSize.lg};
  font-weight: ${fontWeight.bold};

  button {
    ${focusRing};
    border: 0;
    padding: 0;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
`;

const Footer = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm};
  margin-top: ${spacing.md};

  a {
    ${focusRing};
    color: ${colors.primary};
    font-weight: ${fontWeight.medium};
  }

  ${breakpoints.md} {
    margin-top: ${spacing.lg};
  }
`;
