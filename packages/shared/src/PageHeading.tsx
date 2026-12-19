import { styled } from "@yak/react";
import { pluralize } from "@example/data";
import { breakpoints, colors, fontSize, spacing } from "@example/theme";
import { Breadcrumbs, Heading, VisuallyHidden } from "@example/ui";

type PageHeadingProps = {
  title: string;
  breadcrumbs?: { label: string; href?: string }[];
  subtitle?: string;
  count?: number;
  hideTitle?: boolean;
};

export function PageHeading({
  title,
  breadcrumbs = [],
  subtitle,
  count,
  hideTitle = false,
}: PageHeadingProps) {
  const heading = (
    <Heading level={1} size="xl">
      {title}
    </Heading>
  );

  return (
    <Wrapper>
      {breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
      {hideTitle ? <VisuallyHidden>{heading}</VisuallyHidden> : heading}
      {(subtitle || count !== undefined) && (
        <Meta>
          {subtitle}
          {subtitle && count !== undefined && " · "}
          {count !== undefined && pluralize(count, "product", "products")}
        </Meta>
      )}
    </Wrapper>
  );
}

const Wrapper = styled.header`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  padding-block: ${spacing.lg};

  ${breakpoints.md} {
    padding-block: ${spacing.xl};
  }
`;

const Meta = styled.p`
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  ${breakpoints.md} {
    font-size: ${fontSize.md};
  }
`;
