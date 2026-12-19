import { css, styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { formatDate, formatTime, type TrackingUpdate } from "./accountData";

type Kind = TrackingUpdate["kind"];

const kindColors: Record<Kind, string> = {
  info: colors.textMuted,
  transit: colors.primary,
  delivered: colors.success,
  problem: colors.warning,
};

type TrackingEventProps = {
  event: TrackingUpdate;
  latest: boolean;
};

export function TrackingEvent({ event, latest }: TrackingEventProps) {
  return (
    <Item $latest={latest}>
      <Dot $kind={event.kind} aria-hidden="true" />
      <time dateTime={event.time}>
        {formatDate(event.time)}, {formatTime(event.time)}
      </time>
      <strong>{event.description}</strong>
      <span>{event.place}</span>
    </Item>
  );
}

const Item = styled.li<{ $latest: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: ${spacing.xxs};
  padding: ${spacing.sm} 0 ${spacing.md} ${spacing.md};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  strong {
    color: ${colors.text};
    font-weight: ${fontWeight.medium};
  }

  ${({ $latest }) =>
    $latest &&
    css`
      strong {
        font-weight: ${fontWeight.bold};
      }
    `}
`;

const Dot = styled.span<{ $kind: Kind }>`
  position: absolute;
  top: ${spacing.md};
  left: -15px;
  width: 10px;
  height: 10px;
  border-radius: ${radius.pill};
  background: ${({ $kind }) => kindColors[$kind]};
`;
