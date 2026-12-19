import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Icon } from "@example/ui";
import { getProsCons } from "./productExtras";

type ReviewHighlightsProps = { productSlug: string };

export function ReviewHighlights({ productSlug }: ReviewHighlightsProps) {
  const prosCons = getProsCons(productSlug);
  if (!prosCons || (prosCons.pros.length === 0 && prosCons.cons.length === 0)) {
    return null;
  }
  return (
    <section aria-labelledby="review-highlights-heading">
      <h2 id="review-highlights-heading">What reviewers say</h2>
      <Columns>
        <Column $tone="pro">
          <h3>Liked</h3>
          <ul>
            {prosCons.pros.map((pro) => (
              <li key={pro}>
                <Icon name="plus" size={16} />
                {pro}
              </li>
            ))}
          </ul>
        </Column>
        {prosCons.cons.length > 0 && (
          <Column $tone="con">
            <h3>Could be better</h3>
            <ul>
              {prosCons.cons.map((con) => (
                <li key={con}>
                  <Icon name="minus" size={16} />
                  {con}
                </li>
              ))}
            </ul>
          </Column>
        )}
      </Columns>
    </section>
  );
}

const Columns = styled.div`
  display: grid;
  gap: ${spacing.md};
  margin-top: ${spacing.md};

  ${breakpoints.md} {
    grid-template-columns: 1fr 1fr;
    gap: ${spacing.lg};
  }
`;

const Column = styled.div<{ $tone: "pro" | "con" }>`
  padding: ${spacing.md};
  border-radius: ${radius.md};
  background: ${({ $tone }) => ($tone === "pro" ? colors.successSubtle : colors.surfaceRaised)};
  font-size: ${fontSize.sm};

  & > h3 {
    margin-bottom: ${spacing.sm};
    font-weight: ${fontWeight.bold};
  }

  & li {
    display: flex;
    align-items: center;
    gap: ${spacing.xs};
    padding-block: ${spacing.xxs};
  }

  & svg {
    color: ${({ $tone }) => ($tone === "pro" ? colors.success : colors.textMuted)};
  }
`;
