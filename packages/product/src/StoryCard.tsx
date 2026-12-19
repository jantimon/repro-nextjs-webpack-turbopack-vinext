import Link from "next/link";
import { styled } from "@yak/react";
import { pluralize, type Story } from "@example/data";
import { colors, fontSize, fontWeight, lineClamp2, spacing } from "@example/theme";
import { Card } from "@example/ui";

type StoryCardProps = { story: Story };

export function StoryCard({ story }: StoryCardProps) {
  const productCount = story.productSlugs.length;

  return (
    <Card $interactive>
      <Tag>{story.tag}</Tag>
      <Title href={`/stories/${story.id}`}>{story.title}</Title>
      <Meta>
        <span>By {story.author}</span>
        <span aria-hidden="true">·</span>
        <span>{story.dateLabel}</span>
        {productCount > 0 && (
          <>
            <span aria-hidden="true">·</span>
            <span>{pluralize(productCount, "product", "products")} featured</span>
          </>
        )}
      </Meta>
    </Card>
  );
}

const Tag = styled.span`
  align-self: flex-start;
  margin-bottom: ${spacing.sm};
  color: ${colors.accent};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
  letter-spacing: 0.04em;
  text-transform: uppercase;
`;

const Title = styled(Link)`
  ${lineClamp2};
  color: ${colors.text};
  font-size: ${fontSize.lg};
  font-weight: ${fontWeight.bold};

  ${Card}:hover & {
    text-decoration: underline;
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
  }
`;

const Meta = styled.p`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.xs};
  margin-top: ${spacing.sm};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;
