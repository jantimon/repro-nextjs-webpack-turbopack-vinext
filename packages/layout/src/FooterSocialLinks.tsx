import { styled } from "@yak/react";
import { breakpoints, colors, focusRing, motion, radius, spacing } from "@example/theme";

const channels = [
  {
    label: "Photos from our community",
    href: "https://social.example.com/cairnline",
    path: "M4 8h3l2-3h6l2 3h3v11H4Zm8 9a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  },
  {
    label: "Gear videos and how-tos",
    href: "https://video.example.com/cairnline",
    path: "M3 6h18v12H3Zm7 3v6l5-3Z",
  },
  {
    label: "Trail club forum",
    href: "https://forum.example.com/cairnline",
    path: "M4 5h16v10H9l-5 4Z",
  },
  {
    label: "Cairnline podcast",
    href: "https://podcast.example.com/cairnline",
    path: "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM6 11a6 6 0 0 0 12 0M12 17v4",
  },
];

export function FooterSocialLinks() {
  return (
    <Row aria-label="Follow Cairnline">
      {channels.map((channel) => (
        <li key={channel.href}>
          <Channel href={channel.href} aria-label={channel.label} rel="noopener" target="_blank">
            <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden>
              <path d={channel.path} />
            </svg>
          </Channel>
        </li>
      ))}
    </Row>
  );
}

const Row = styled.ul`
  display: flex;
  gap: ${spacing.sm};
`;

const Channel = styled.a`
  ${focusRing};
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  color: ${colors.textMuted};
  transition:
    color ${motion.fast},
    border-color ${motion.fast};

  svg {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.75;
    stroke-linejoin: round;
  }

  ${breakpoints.hover} {
    &:hover {
      border-color: ${colors.primary};
      color: ${colors.primary};
    }
  }
`;
