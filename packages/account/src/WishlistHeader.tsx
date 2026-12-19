import { useEffect, useState } from "react";
import { styled } from "@yak/react";
import { pluralize } from "@example/data";
import { breakpoints, fontSize, fontWeight, spacing, truncate } from "@example/theme";
import { Icon, IconButton, Select } from "@example/ui";
import { LazyShareDialog } from "@example/shared";
import { wishlistSortOptions, type WishlistSort } from "./wishlistData";

export type { WishlistSort };

type WishlistHeaderProps = {
  count: number;
  sort: WishlistSort;
  onSortChange: (sort: WishlistSort) => void;
  listName?: string;
};

function isWishlistSort(value: string): value is WishlistSort {
  return wishlistSortOptions.some((option) => option.value === value);
}

export function WishlistHeader({
  count,
  sort,
  onSortChange,
  listName = "Saved items",
}: WishlistHeaderProps) {
  const [shareOpen, setShareOpen] = useState(false);
  const [shareUrl, setShareUrl] = useState("");

  useEffect(() => {
    setShareUrl(window.location.href);
  }, []);

  return (
    <Wrapper>
      <Title>
        <h2>{listName}</h2>
        <span>{pluralize(count, "item", "items")}</span>
      </Title>
      <Tools>
        <Select
          label="Sort by"
          hideLabel
          value={sort}
          options={wishlistSortOptions}
          onChange={(value) => {
            if (isWishlistSort(value)) {
              onSortChange(value);
            }
          }}
        />
        <IconButton
          icon={<Icon name="share" />}
          label="Share this list"
          disabled={count === 0}
          onClick={() => setShareOpen(true)}
        />
      </Tools>
      {shareOpen && (
        <LazyShareDialog
          url={shareUrl}
          title={`My Cairnline list: ${listName}`}
          onClose={() => setShareOpen(false)}
        />
      )}
    </Wrapper>
  );
}

const Wrapper = styled.header`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  padding-block: ${spacing.lg};

  ${breakpoints.md} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

const Title = styled.div`
  display: flex;
  align-items: baseline;
  gap: ${spacing.sm};
  min-width: 0;

  h2 {
    ${truncate};
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }

  span {
    flex-shrink: 0;
    font-size: ${fontSize.sm};
  }
`;

const Tools = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
`;
