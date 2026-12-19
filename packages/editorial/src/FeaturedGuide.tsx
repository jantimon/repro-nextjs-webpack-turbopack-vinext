import Link from "next/link";
import { styled } from "@yak/react";
import { getCategory, type Guide } from "@example/data";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  motion,
  radius,
  spacing,
} from "@example/theme";
import { Badge, Card } from "@example/ui";

type FeaturedGuideProps = { guide: Guide };

export function FeaturedGuide({ guide }: FeaturedGuideProps) {
  const category = getCategory(guide.category);

  return (
    <section aria-label="Featured guide">
      <Card $interactive>
        <Layout>
          <Visual role="img" aria-label={`${category?.name ?? "Outdoor"} guide`}>
            <span>{category?.name}</span>
          </Visual>
          <Text>
            <Badge tone="accent">Editor&apos;s pick</Badge>
            <h2>
              <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
            </h2>
            <p>{guide.summary}</p>
            <small>{guide.readingMinutes} min read</small>
          </Text>
        </Layout>
      </Card>
    </section>
  );
}

const Layout = styled.div`
  display: grid;
  gap: ${spacing.lg};

  ${breakpoints.md} {
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
    align-items: center;
    gap: ${spacing.xl};
  }
`;

const Visual = styled.div`
  display: flex;
  align-items: flex-end;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  padding: ${spacing.md};
  border-radius: ${radius.md};
  background: ${colors.accentSubtle};
  color: ${colors.accent};
  font-weight: ${fontWeight.bold};
  transition: transform ${motion.slow};

  ${breakpoints.hover} {
    ${Card}:hover & {
      transform: scale(1.02);
    }
  }
`;

const Text = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.sm};

  & > h2 {
    font-size: ${fontSize.xl};
    line-height: ${lineHeight.tight};
  }

  & > h2 > a {
    color: ${colors.text};
    text-decoration: none;
  }

  & > h2 > a::after {
    content: "";
    position: absolute;
    inset: 0;
  }

  & > p {
    color: ${colors.textMuted};
  }

  & > small {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  ${breakpoints.lg} {
    & > h2 {
      font-size: ${fontSize.xxl};
    }
  }
`;
