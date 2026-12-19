import { useState } from "react";
import { css, styled } from "@yak/react";
import { useLocalStorage } from "@example/data";
import { motion } from "@example/theme";
import { Card, Icon, IconButton } from "@example/ui";
import { LazyWishlistSavedToast } from "./LazyWishlistSavedToast";

type WishlistButtonProps = { productSlug: string };

export function WishlistButton({ productSlug }: WishlistButtonProps) {
  const [savedSlugs, setSavedSlugs] = useLocalStorage<string[]>("wishlist", []);
  const saved = savedSlugs.includes(productSlug);
  const [toastOpen, setToastOpen] = useState(false);

  const remove = () => setSavedSlugs(savedSlugs.filter((slug) => slug !== productSlug));

  const toggle = () => {
    if (saved) {
      remove();
      setToastOpen(false);
      return;
    }
    setSavedSlugs([...savedSlugs, productSlug]);
    setToastOpen(true);
  };

  return (
    <Wrapper $saved={saved}>
      <IconButton
        icon={<Icon name="heart" size={18} />}
        label={saved ? "Remove from wishlist" : "Add to wishlist"}
        pressed={saved}
        size="sm"
        onClick={toggle}
      />
      {toastOpen && (
        <LazyWishlistSavedToast
          savedCount={savedSlugs.length}
          onUndo={remove}
          onClose={() => setToastOpen(false)}
        />
      )}
    </Wrapper>
  );
}

const Wrapper = styled.span<{ $saved: boolean }>`
  display: inline-flex;
  transition: opacity ${motion.fast};

  ${({ $saved }) =>
    !$saved &&
    css`
      opacity: 0.7;
    `}

  ${Card}:hover &,
  &:focus-within {
    opacity: 1;
  }
`;
