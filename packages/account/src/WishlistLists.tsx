import { useState } from "react";
import { css, styled } from "@yak/react";
import { pluralize } from "@example/data";
import { focusRing, fontSize, spacing } from "@example/theme";
import { Tabs } from "@example/ui";
import { LazyMoveToListDialog } from "./LazyMoveToListDialog";
import { tripLists } from "./wishlistData";

type WishlistListsProps = { productSlugs: string[] };

export function WishlistLists({ productSlugs }: WishlistListsProps) {
  const [moving, setMoving] = useState<{ listId?: string; count: number } | null>(null);

  const lists = [
    {
      id: "all",
      name: "All saved",
      description: "Everything you saved with the heart.",
      productSlugs,
    },
    ...tripLists,
  ];

  const tabs = lists.map((list) => ({
    id: list.id,
    label: `${list.name} (${list.productSlugs.length})`,
    content: (
      <Panel $empty={list.productSlugs.length === 0}>
        <p>{list.description}</p>
        <button
          type="button"
          disabled={list.productSlugs.length === 0}
          onClick={() => setMoving({ listId: list.id, count: list.productSlugs.length })}
        >
          Move {pluralize(list.productSlugs.length, "item", "items")} to another list
        </button>
      </Panel>
    ),
  }));

  return (
    <section aria-label="Your lists">
      <Tabs tabs={tabs} defaultTabId="all" />
      {moving && (
        <LazyMoveToListDialog
          itemCount={moving.count}
          currentListId={moving.listId}
          onClose={() => setMoving(null)}
        />
      )}
    </section>
  );
}

const Panel = styled.div<{ $empty: boolean }>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm};
  padding-block: ${spacing.md};
  font-size: ${fontSize.sm};

  p {
    margin: 0;
  }

  button {
    ${focusRing};
    border: 0;
    background: none;
    font: inherit;
    text-decoration: underline;
    cursor: pointer;
  }

  ${({ $empty }) =>
    $empty &&
    css`
      button {
        cursor: not-allowed;
        opacity: 0.5;
      }
    `}
`;
