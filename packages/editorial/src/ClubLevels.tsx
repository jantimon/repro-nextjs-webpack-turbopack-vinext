import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";
import { Badge, Card } from "@example/ui";
import { ClubBenefitList } from "./ClubBenefitList";
import { clubLevels } from "./editorialContent";

export function ClubLevels() {
  return (
    <Section id="club-levels" aria-labelledby="club-levels-title">
      <h2 id="club-levels-title">Three levels, one card</h2>
      <Levels>
        {clubLevels.map((level, index) => {
          const previous = clubLevels[index - 1];
          const featured = level.id === "summit";
          return (
            <li key={level.id}>
              <Card>
                <Top $featured={featured}>
                  <h3>{level.name}</h3>
                  {featured && <Badge tone="accent">Most members</Badge>}
                </Top>
                <p>
                  {level.threshold === 0
                    ? "From your first order"
                    : `From ${formatPrice(level.threshold)} a year`}
                </p>
                <ClubBenefitList
                  benefits={level.benefits}
                  newBenefits={previous ? level.benefits.slice(1) : []}
                />
              </Card>
            </li>
          );
        })}
      </Levels>
    </Section>
  );
}

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  padding-block: ${spacing.xl};
  scroll-margin-top: ${spacing.xxxl};

  ${breakpoints.md} {
    padding-block: ${spacing.xxl};
  }
`;

const Levels = styled.ol`
  display: grid;
  gap: ${spacing.md};
  margin: 0;
  padding: 0;
  list-style: none;

  & p {
    margin-block: ${spacing.md};
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  ${breakpoints.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${spacing.lg};
  }
`;

const Top = styled.div<{ $featured: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm};
  padding-bottom: ${spacing.sm};
  border-bottom: 3px solid ${({ $featured }) => ($featured ? colors.accent : colors.border)};

  & > h3 {
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }
`;
