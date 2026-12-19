import Link from "next/link";
import { useState } from "react";
import { css, styled } from "@yak/react";
import { useLocalStorage, type Product } from "@example/data";
import {
  AvailabilityLabel,
  ClubPrice,
  DeliveryBadge,
  MaterialTag,
  Price,
  PriceBadge,
  ProductImage,
  QuickAddButton,
  Rating,
  VariantSummary,
} from "@example/product";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  lineClamp2,
  radius,
  spacing,
} from "@example/theme";
import { Icon, IconButton } from "@example/ui";
import { LazyWishlistNoteDialog } from "./LazyWishlistNoteDialog";
import { PriceDropBadge } from "./PriceDropBadge";
import { getSavedDetails } from "./wishlistData";

type WishlistItemProps = { product: Product; onRemove: () => void };

export function WishlistItem({ product, onRemove }: WishlistItemProps) {
  const details = getSavedDetails(product);
  const [note, setNote] = useLocalStorage(`wishlist-note-${product.slug}`, details.note ?? "");
  const [editingNote, setEditingNote] = useState(false);
  const soldOut = product.stock === 0;

  return (
    <Row $soldOut={soldOut}>
      <Media href={`/product/${product.slug}`} aria-label={product.name}>
        <ProductImage category={product.category} name={product.name} />
      </Media>
      <Details>
        <p>{product.brand}</p>
        <Name href={`/product/${product.slug}`}>{product.name}</Name>
        <Rating value={product.rating} count={product.reviewCount} />
        <VariantSummary color={details.color} size={details.size} />
        <div>
          <MaterialTag material={details.material} />
          {!soldOut && <DeliveryBadge deliveryDays={product.deliveryDays} />}
        </div>
        <AvailabilityLabel stock={product.stock} deliveryDays={product.deliveryDays} />
        {note !== "" && <blockquote>“{note}”</blockquote>}
      </Details>
      <Buy>
        <PriceBadge price={product.price} previousPrice={product.previousPrice} />
        <Price price={product.price} previousPrice={product.previousPrice} size="lg" />
        <ClubPrice price={product.price} />
        <PriceDropBadge savedPrice={details.savedPrice} price={product.price} />
        {!soldOut && <QuickAddButton productSlug={product.slug} color={details.color} />}
        <div>
          <IconButton
            size="sm"
            icon={<Icon name="info" size={18} />}
            label={note === "" ? "Add a note" : "Edit note"}
            onClick={() => setEditingNote(true)}
          />
          <IconButton
            size="sm"
            icon={<Icon name="trash" size={18} />}
            label={`Remove ${product.name} from wishlist`}
            onClick={onRemove}
          />
        </div>
      </Buy>
      {editingNote && (
        <LazyWishlistNoteDialog
          productName={product.name}
          note={note}
          onSave={(nextNote) => {
            setNote(nextNote);
            setEditingNote(false);
          }}
          onClose={() => setEditingNote(false)}
        />
      )}
    </Row>
  );
}

const Row = styled.article<{ $soldOut: boolean }>`
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  gap: ${spacing.md};
  padding: ${spacing.md};
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};
  background: ${colors.surface};

  ${breakpoints.md} {
    grid-template-columns: 140px minmax(0, 1fr) auto;
    gap: ${spacing.lg};
    padding: ${spacing.lg};
  }

  ${({ $soldOut }) =>
    $soldOut &&
    css`
      border-style: dashed;
      background: ${colors.surfaceRaised};
    `}
`;

const Media = styled(Link)`
  ${focusRing};
  display: block;
  border-radius: ${radius.sm};
  overflow: hidden;
`;

const Details = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
  min-width: 0;

  > p:first-child {
    margin: 0;
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
    text-transform: uppercase;
  }

  > div {
    display: flex;
    flex-wrap: wrap;
    gap: ${spacing.xs};
  }

  blockquote {
    margin: 0;
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
    font-style: italic;
  }
`;

const Name = styled(Link)`
  ${focusRing};
  ${lineClamp2};
  color: ${colors.text};
  font-weight: ${fontWeight.bold};

  &:hover {
    text-decoration: underline;
  }
`;

const Buy = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.xs};
  grid-column: 1 / -1;

  ${breakpoints.md} {
    grid-column: auto;
    align-items: flex-end;
    min-width: 160px;
  }

  > div:last-child {
    display: flex;
    gap: ${spacing.xs};
    margin-top: auto;
  }
`;
