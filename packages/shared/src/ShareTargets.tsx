import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing, truncate } from "@example/theme";
import { Icon, IconButton } from "@example/ui";

type ShareTargetsProps = { url: string; title: string };

function targetsFor(url: string, title: string) {
  const text = encodeURIComponent(`${title} ${url}`);
  return [
    {
      id: "email",
      icon: "mail" as const,
      label: "Share by email",
      href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`,
    },
    {
      id: "message",
      icon: "chat" as const,
      label: "Share by text message",
      href: `sms:?&body=${text}`,
    },
    { id: "more", icon: "more" as const, label: "More apps", href: null },
  ];
}

export function ShareTargets({ url, title }: ShareTargetsProps) {
  return (
    <Group aria-labelledby="share-targets-title">
      <Title id="share-targets-title">Or send it directly</Title>
      {targetsFor(url, title).map((target) => (
        <IconButton
          key={target.id}
          label={target.label}
          icon={<Icon name={target.icon} />}
          onClick={() => {
            if (target.href) {
              window.location.href = target.href;
            } else if (navigator.share) {
              void navigator.share({ title, url }).catch(() => undefined);
            }
          }}
        />
      ))}
    </Group>
  );
}

const Group = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.sm};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  & svg {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.75;
    stroke-linejoin: round;
  }

  & > button {
    border: 1px solid ${colors.border};
    color: ${colors.primary};
  }
`;

const Title = styled.h3`
  ${truncate};
  flex-basis: 100%;
  margin: 0 0 ${spacing.xs};
  color: ${colors.text};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.medium};
`;
