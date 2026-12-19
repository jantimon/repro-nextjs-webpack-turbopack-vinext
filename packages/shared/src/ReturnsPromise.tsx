import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Icon, type IconName } from "@example/ui";

const RETURN_DAYS = 30;

const points: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "check",
    title: `${RETURN_DAYS}-day returns`,
    text: "Unused items in their original packaging, no reason needed.",
  },
  {
    icon: "store",
    title: "Free in store",
    text: "Bring returns to any Cairnline store. By post we send a free label.",
  },
  {
    icon: "truck",
    title: "Refund in 5 days",
    text: "Money back to your original payment method once we receive the item.",
  },
];

export function ReturnsPromise() {
  return (
    <Wrapper aria-label="Returns">
      {points.map((point) => (
        <Point key={point.title}>
          <Icon name={point.icon} size={22} />
          <div>
            <strong>{point.title}</strong>
            <p>{point.text}</p>
          </div>
        </Point>
      ))}
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: grid;
  gap: ${spacing.md};
  padding: ${spacing.lg};
  border-radius: ${radius.md};
  background: ${colors.surfaceRaised};

  ${breakpoints.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${spacing.xl};
  }
`;

const Point = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.sm};
  font-size: ${fontSize.sm};

  & > svg {
    color: ${colors.success};
  }

  & strong {
    font-weight: ${fontWeight.bold};
  }

  & p {
    color: ${colors.textMuted};
  }
`;
