import { useEffect, useState } from "react";
import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
  spacing,
} from "@example/theme";
import { OpeningHours } from "@example/shared";
import { Badge } from "@example/ui";
import { serviceInfo, type Region, type StoreDetails } from "./storeDetails";

type StoreHeroProps = { store: StoreDetails };

const regionGradients: Record<Region, [string, string]> = {
  north: [colors.primarySubtle, colors.primary],
  south: [colors.warningSubtle, colors.accent],
  east: [colors.accentSubtle, colors.primary],
  west: [colors.successSubtle, colors.success],
};

function toMinutes(time: string): number {
  const [hours = 0, minutes = 0] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function closingSoon(store: StoreDetails, now: Date): string | null {
  const slot = store.hours.find((entry) => entry.days.includes(now.getDay()));
  if (!slot) {
    return null;
  }
  const minutes = now.getHours() * 60 + now.getMinutes();
  const left = toMinutes(slot.closes) - minutes;
  return left > 0 && left <= 60 ? slot.closes : null;
}

export function StoreHero({ store }: StoreHeroProps) {
  const [closesAt, setClosesAt] = useState<string | null>(null);

  useEffect(() => {
    setClosesAt(closingSoon(store, new Date()));
  }, [store]);

  const nextEvent = store.events.find((event) => event.spotsLeft > 0);

  return (
    <Hero>
      <Photo
        role="img"
        aria-label={`Shop floor of the ${store.name} store`}
        $from={regionGradients[store.region][0]}
        $to={regionGradients[store.region][1]}
      />
      <Body>
        <div>
          {store.label && <Badge tone="accent">{store.label}</Badge>}
          {closesAt && <Badge tone="warning">Closes at {closesAt}</Badge>}
        </div>
        <Name>Cairnline {store.name}</Name>
        <p>
          {store.street}, {store.postcode} {store.town}
        </p>
        <OpeningHours hours={store.hours} />
        <dl>
          <div>
            <dt>Services</dt>
            <dd>
              {store.services.length > 0
                ? store.services.map((service) => serviceInfo[service].label).join(", ")
                : "Shop only"}
            </dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>
              {store.team.length} {store.team.length === 1 ? "advisor" : "advisors"}
            </dd>
          </div>
          {nextEvent && (
            <div>
              <dt>Next event</dt>
              <dd>
                {nextEvent.title}, {nextEvent.date}
              </dd>
            </div>
          )}
        </dl>
      </Body>
    </Hero>
  );
}

const Hero = styled.section`
  display: grid;
  gap: ${spacing.lg};
  margin-block: ${spacing.lg};
  overflow: hidden;
  border-radius: ${radius.lg};
  background: ${colors.surfaceRaised};

  ${breakpoints.md} {
    grid-template-columns: 1fr 1fr;
    gap: ${spacing.xl};
  }

  ${breakpoints.lg} {
    grid-template-columns: 3fr 2fr;
  }
`;

const Photo = styled.div<{ $from: string; $to: string }>`
  aspect-ratio: 4 / 3;
  background: linear-gradient(135deg, ${({ $from }) => $from}, ${({ $to }) => $to});

  ${breakpoints.md} {
    aspect-ratio: auto;
    min-height: 320px;
  }
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  padding: 0 ${spacing.lg} ${spacing.lg};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  > div:first-child {
    display: flex;
    flex-wrap: wrap;
    gap: ${spacing.xs};
    min-height: 22px;
  }

  dl {
    display: grid;
    gap: ${spacing.sm};
    margin-top: ${spacing.md};
    padding-top: ${spacing.md};
    border-top: 1px solid ${colors.border};
  }

  dt {
    color: ${colors.text};
    font-weight: ${fontWeight.medium};
  }

  ${breakpoints.md} {
    padding: ${spacing.xl} ${spacing.xl} ${spacing.xl} 0;
  }
`;

const Name = styled.p`
  color: ${colors.text};
  font-size: ${fontSize.xxl};
  font-weight: ${fontWeight.bold};
  line-height: ${lineHeight.tight};

  ${breakpoints.lg} {
    font-size: ${fontSize.display};
  }
`;
