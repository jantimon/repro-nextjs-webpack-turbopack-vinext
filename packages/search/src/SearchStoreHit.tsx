import { useEffect, useState } from "react";
import { css, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  radius,
  spacing,
  surface,
} from "@example/theme";
import { Icon, LinkButton } from "@example/ui";
import { findStore } from "./searchContent";

type SearchStoreHitProps = { query: string };

export function SearchStoreHit({ query }: SearchStoreHitProps) {
  const store = findStore(query);
  const [todayIndex, setTodayIndex] = useState<number | null>(null);

  useEffect(() => {
    // getDay() starts on Sunday, the opening hours start on Monday.
    setTodayIndex((new Date().getDay() + 6) % 7);
  }, []);

  if (!store) {
    return null;
  }

  return (
    <Panel aria-labelledby={`store-${store.id}`}>
      <div>
        <h2 id={`store-${store.id}`}>
          <Icon name="store" /> {store.name}
        </h2>
        <address>
          {store.address}
          <br />
          <a href={`tel:${store.phone.replace(/\s/g, "")}`}>{store.phone}</a>
        </address>
        <LinkButton href={`/stores#${store.id}`} variant="secondary">
          Store details and directions
        </LinkButton>
      </div>
      <dl>
        {store.hours.map((entry, index) => (
          <Day key={entry.day} $today={index === todayIndex}>
            <dt>{entry.day}</dt>
            <dd>{"closed" in entry ? "Closed" : `${entry.opens} – ${entry.closes}`}</dd>
          </Day>
        ))}
      </dl>
    </Panel>
  );
}

const Panel = styled.section`
  ${surface};
  display: grid;
  gap: ${spacing.lg};
  padding: ${spacing.lg};

  & h2 {
    display: flex;
    align-items: center;
    gap: ${spacing.sm};
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }

  & address {
    margin-block: ${spacing.sm} ${spacing.lg};
    color: ${colors.textMuted};
    font-style: normal;
  }

  & dl {
    display: grid;
    gap: ${spacing.xxs};
    font-size: ${fontSize.sm};
  }

  ${breakpoints.md} {
    grid-template-columns: 1fr 280px;
    padding: ${spacing.xl};
  }
`;

const Day = styled.div<{ $today: boolean }>`
  display: flex;
  justify-content: space-between;
  padding: ${spacing.xxs} ${spacing.sm};

  ${({ $today }) =>
    $today &&
    css`
      border-radius: ${radius.sm};
      background: ${colors.primarySubtle};
      color: ${colors.primary};
      font-weight: ${fontWeight.bold};
    `}
`;
