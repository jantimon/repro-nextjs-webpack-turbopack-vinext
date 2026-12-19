import { styled } from "@yak/react";
import { colors, focusRing, radius, spacing } from "@example/theme";
import { Tooltip } from "@example/ui";
import { serviceInfo, type StoreService } from "./storeDetails";

const paths: Record<StoreService, string> = {
  rental: "M4 20 12 4l8 16H4Zm8-9v5",
  repair: "M14 6a4 4 0 0 0 5 5l-8 8a2 2 0 0 1-3-3l8-8a4 4 0 0 0-2-2Z",
  "boot-fitting": "M6 4h5v8l7 3a2 2 0 0 1 1 2v2H6V4Zm0 12h13",
};

type StoreServiceIconsProps = { services: StoreService[] };

export function StoreServiceIcons({ services }: StoreServiceIconsProps) {
  if (services.length === 0) {
    return null;
  }

  return (
    <List aria-label="Services">
      {services.map((service) => (
        <li key={service}>
          <Tooltip content={serviceInfo[service].label}>
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              role="img"
              aria-label={serviceInfo[service].label}
            >
              <path d={paths[service]} fill="none" stroke="currentColor" strokeWidth="1.75" />
            </svg>
          </Tooltip>
        </li>
      ))}
    </List>
  );
}

const List = styled.ul`
  display: flex;
  gap: ${spacing.xs};

  li > * {
    ${focusRing};
    display: inline-grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: ${radius.pill};
    background: ${colors.primarySubtle};
    color: ${colors.primary};
  }
`;
