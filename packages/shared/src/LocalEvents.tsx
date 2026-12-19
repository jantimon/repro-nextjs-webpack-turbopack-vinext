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
import { Badge, TextLink } from "@example/ui";
import { localEvents } from "./sectionContent";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

export function LocalEvents() {
  return (
    <Wrapper aria-labelledby="local-events-title">
      <header>
        <h2 id="local-events-title">Events near you</h2>
        <TextLink href="/stores" withArrow>
          All stores
        </TextLink>
      </header>
      <ul>
        {localEvents.map((event) => (
          <Event key={event.id}>
            <time dateTime={`${event.date}T${event.time}`}>
              {dateFormat.format(new Date(event.date))}
              <span>{event.time}</span>
            </time>
            <div>
              <Badge tone={event.free ? "success" : "neutral"}>
                {event.free ? `Free ${event.kind.toLowerCase()}` : event.kind}
              </Badge>
              <h3>{event.title}</h3>
              <p>Cairnline {event.store}</p>
            </div>
          </Event>
        ))}
      </ul>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  padding-block: ${spacing.xl};

  & > header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
  }

  & h2 {
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }

  & > ul {
    display: grid;
    gap: ${spacing.md};
    margin: 0;
    padding: 0;
    list-style: none;
  }

  ${breakpoints.md} {
    & > ul {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
`;

const Event = styled.li`
  display: flex;
  gap: ${spacing.md};
  padding: ${spacing.md};
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};

  & > time {
    display: flex;
    flex-direction: column;
    min-width: 64px;
    color: ${colors.primary};
    font-weight: ${fontWeight.bold};
    line-height: ${lineHeight.tight};
  }

  & > time > span,
  & p {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.regular};
  }

  & h3 {
    margin-block: ${spacing.xs};
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }
`;
