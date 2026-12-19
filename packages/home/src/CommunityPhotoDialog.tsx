import Link from "next/link";
import { styled } from "@yak/react";
import { getProduct, type Product } from "@example/data";
import { Price, ProductImage } from "@example/product";
import { breakpoints, colors, fontSize, lineHeight, radius, spacing } from "@example/theme";
import { Avatar, Dialog } from "@example/ui";
import type { CustomerPhoto } from "./homeContent";

const tripDetails: Record<string, { story: string; productSlugs: string[] }> = {
  c1: {
    story:
      "Three days along the ridge with one water source a day. The fog only lifted on the last morning.",
    productSlugs: ["sorrel-peak-trek-55", "tarnwick-ridge-1-tent"],
  },
  c2: {
    story: "Gusts all night off the lake. Two guylines extra and the tent did not move.",
    productSlugs: ["tarnwick-ridge-2-tent", "ollvan-air-lite-pad"],
  },
  c3: {
    story: "Finally sent the route I had been working on since spring.",
    productSlugs: ["sorrel-peak-dynamic-rope-60", "sorrel-peak-vertex-harness"],
  },
  c4: {
    story:
      "The kids carried their own snacks and water for the first time and were very proud of it.",
    productSlugs: ["ollvan-scout-14-kids", "hollin-basecamp-6-tent"],
  },
  c5: {
    story:
      "Huts were full, so we cooked outside every evening. The stove boils half a litre in three minutes.",
    productSlugs: ["brackfell-pocket-stove", "brackfell-titan-pot-900"],
  },
  c6: {
    story: "Wet roots and mud the whole way, and no slips.",
    productSlugs: ["ollvan-dash-trail-runner", "ollvan-trail-bottle-750"],
  },
};

type CommunityPhotoDialogProps = { onClose: () => void; photo: CustomerPhoto };

export default function CommunityPhotoDialog({ onClose, photo }: CommunityPhotoDialogProps) {
  const details = tripDetails[photo.id];
  const tagged = (details?.productSlugs ?? [])
    .map((slug) => getProduct(slug))
    .filter((product): product is Product => product !== undefined);

  return (
    <Dialog open onClose={onClose} title={photo.place} size="lg">
      <Layout>
        <Photo role="img" aria-label={`${photo.place}, photo by ${photo.author}`}>
          <svg viewBox="0 0 24 24" width={64} height={64} aria-hidden>
            <path d="m3 20 6-11 4 6 3-4 5 9H3Z" />
          </svg>
        </Photo>
        <div>
          <Author>
            <Avatar name={photo.author} size="sm" />
            <span>{photo.author}</span>
          </Author>
          <p>{photo.caption}</p>
          {details && <p>{details.story}</p>}
          {tagged.length > 0 && (
            <>
              <h3>Gear in this photo</h3>
              <ul>
                {tagged.map((product) => (
                  <li key={product.slug}>
                    <ProductImage category={product.category} name={product.name} />
                    <Link href={`/product/${product.slug}`} onClick={onClose}>
                      {product.name}
                    </Link>
                    <Price price={product.price} previousPrice={product.previousPrice} />
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </Layout>
    </Dialog>
  );
}

const Layout = styled.div`
  display: grid;
  gap: ${spacing.lg};

  & > div {
    display: grid;
    align-content: start;
    gap: ${spacing.sm};
    line-height: ${lineHeight.normal};
  }

  h3 {
    margin-top: ${spacing.md};
    font-size: ${fontSize.md};
  }

  li {
    display: grid;
    grid-template-columns: 56px minmax(0, 1fr) auto;
    align-items: center;
    gap: ${spacing.md};
    padding-block: ${spacing.sm};
    border-top: 1px solid ${colors.border};
    font-size: ${fontSize.sm};
  }

  ${breakpoints.md} {
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  }
`;

const Photo = styled.div`
  display: grid;
  place-items: center;
  aspect-ratio: 4 / 3;
  border-radius: ${radius.md};
  background: ${colors.surfaceRaised};
  color: ${colors.textMuted};

  svg {
    fill: currentColor;
  }
`;

const Author = styled.p`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;
