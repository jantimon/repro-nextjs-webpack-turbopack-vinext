import { useRouter } from "next/router";
import { styled } from "@yak/react";
import { categories, guides } from "@example/data";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  pagePadding,
  spacing,
} from "@example/theme";
import { Chip } from "@example/ui";

export function GuideHubHero() {
  const router = useRouter();
  const activity = typeof router.query.activity === "string" ? router.query.activity : undefined;
  const activities = categories.filter((category) =>
    guides.some((guide) => guide.category === category.id),
  );

  return (
    <Hero aria-labelledby="guide-hub-title">
      <h2 id="guide-hub-title">Know-how for your next trip</h2>
      <p>
        Our buyers and store teams test the gear and write down what they learn. Pick an activity to
        see the guides for it.
      </p>
      <Filters aria-label="Filter guides by activity">
        <li>
          <Chip href="/guides" selected={activity === undefined}>
            All guides
          </Chip>
        </li>
        {activities.map((category) => (
          <li key={category.id}>
            <Chip href={`/guides?activity=${category.id}`} selected={activity === category.id}>
              {category.name}
            </Chip>
          </li>
        ))}
      </Filters>
    </Hero>
  );
}

const Hero = styled.section`
  ${pagePadding};
  padding-block: ${spacing.xl};
  background: ${colors.primarySubtle};
  color: ${colors.text};

  & > h2 {
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
    line-height: ${lineHeight.tight};
  }

  & > p {
    max-width: 60ch;
    margin-top: ${spacing.sm};
    color: ${colors.textMuted};
    line-height: ${lineHeight.normal};
  }

  ${breakpoints.md} {
    padding-block: ${spacing.xxxl};

    & > h2 {
      font-size: ${fontSize.display};
    }
  }
`;

const Filters = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
  margin-top: ${spacing.lg};
  padding: 0;
  list-style: none;

  ${breakpoints.md} {
    margin-top: ${spacing.xl};
  }
`;
