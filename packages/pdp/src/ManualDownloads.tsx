import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { colors, fontSize, spacing, truncate } from "@example/theme";
import { TextLink } from "@example/ui";
import { getProductExtras } from "./productExtras";

type ManualDownloadsProps = { product: Product };

export function ManualDownloads({ product }: ManualDownloadsProps) {
  const { manuals } = getProductExtras(product);
  if (manuals.length === 0) {
    return null;
  }
  const documents = manuals.filter((manual) => manual.format === "PDF").length;

  return (
    <section aria-labelledby="manuals-heading">
      <h2 id="manuals-heading">Manuals and spare parts</h2>
      <List>
        {manuals.map((manual) => (
          <li key={manual.href}>
            <TextLink href={manual.href}>{manual.title}</TextLink>
            <Meta>
              {manual.format} · {manual.size}
            </Meta>
          </li>
        ))}
      </List>
      {documents > 1 && <Meta>All documents in English, German and French.</Meta>}
    </section>
  );
}

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  margin-block: ${spacing.md};

  & > li {
    display: flex;
    justify-content: space-between;
    gap: ${spacing.md};
    padding-bottom: ${spacing.sm};
    border-bottom: 1px solid ${colors.border};
  }

  & > li > a {
    ${truncate};
  }
`;

const Meta = styled.span`
  flex-shrink: 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;
