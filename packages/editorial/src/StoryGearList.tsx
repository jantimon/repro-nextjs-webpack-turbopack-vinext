import Link from "next/link";
import { styled } from "@yak/react";
import { formatPrice, getProduct } from "@example/data";
import { colors, focusRing, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { MaterialTag, Price, ProductImage } from "@example/product";
import { getStoryContent } from "./editorialContent";

type StoryGearListProps = { storyId: string };

export function StoryGearList({ storyId }: StoryGearListProps) {
  const gear = (getStoryContent(storyId)?.gear ?? []).flatMap((entry) => {
    const product = getProduct(entry.productSlug);
    return product ? [{ ...entry, product }] : [];
  });

  if (gear.length === 0) {
    return null;
  }
  const total = gear.reduce((sum, entry) => sum + entry.product.price, 0);

  return (
    <section aria-labelledby="story-gear-title">
      <h2 id="story-gear-title">What we carried</h2>
      <List>
        {gear.map(({ product, material, note }) => (
          <Item key={product.id}>
            <ProductImage category={product.category} name={product.name} />
            <div>
              <Link href={`/product/${product.slug}`}>
                {product.brand} {product.name}
              </Link>
              <p>{note}</p>
              <MaterialTag material={material} />
            </div>
            <Price price={product.price} previousPrice={product.previousPrice} />
          </Item>
        ))}
      </List>
      <p>
        {gear.length} items, {formatPrice(total)} together.
      </p>
    </section>
  );
}

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  margin: ${spacing.lg} 0;
  padding: 0;
  list-style: none;
`;

const Item = styled.li`
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr) auto;
  align-items: center;
  gap: ${spacing.md};
  padding: ${spacing.sm};
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};

  & a {
    ${focusRing};
    color: ${colors.text};
    font-weight: ${fontWeight.bold};
    text-decoration: none;
  }

  & a:hover {
    text-decoration: underline;
  }

  & p {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }
`;
