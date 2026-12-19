import { useRouter } from "next/router";
import { styled } from "@yak/react";
import { guides, pluralize } from "@example/data";
import { breakpoints, spacing } from "@example/theme";
import { Grid } from "@example/ui";
import { GuideTeaser } from "@example/product";

type GuideGridProps = { excludeSlug?: string };

export function GuideGrid({ excludeSlug }: GuideGridProps) {
  const router = useRouter();
  const activity = typeof router.query.activity === "string" ? router.query.activity : undefined;
  const visible = guides.filter(
    (guide) => guide.slug !== excludeSlug && (!activity || guide.category === activity),
  );

  return (
    <Section aria-labelledby="guide-grid-title">
      <h2 id="guide-grid-title">
        {activity ? pluralize(visible.length, "guide", "guides") : "All guides"}
      </h2>
      <Grid $columns={4}>
        {visible.map((guide) => (
          <GuideTeaser key={guide.id} guide={guide} />
        ))}
      </Grid>
    </Section>
  );
}

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  padding-block: ${spacing.xl};

  ${breakpoints.md} {
    padding-block: ${spacing.xxl};
  }
`;
