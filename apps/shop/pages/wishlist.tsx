import { useState } from "react";
import {
  SignInToSync,
  WishlistEmpty,
  WishlistGrid,
  WishlistHeader,
  WishlistLists,
  WishlistSummary,
  type WishlistSort,
} from "@example/account";
import { useLocalStorage } from "@example/data";
import {
  BackToTop,
  ClubPriceBanner,
  DeliveryCountdown,
  GiftCardTeaser,
  NewsletterSignup,
  PageHeading,
  PriceMatchNote,
  PromoBanner,
  RecentlyViewed,
  StoreFinderTeaser,
} from "@example/shared";

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Wishlist" }];

export default function WishlistPage() {
  const [savedSlugs, setSavedSlugs] = useLocalStorage<string[]>("wishlist", []);
  const [sort, setSort] = useState<WishlistSort>("added");

  return (
    <>
      <PromoBanner />
      <PageHeading title="Wishlist" breadcrumbs={breadcrumbs} count={savedSlugs.length} />
      <SignInToSync />
      {savedSlugs.length === 0 ? (
        <WishlistEmpty />
      ) : (
        <>
          <WishlistLists productSlugs={savedSlugs} />
          <WishlistHeader count={savedSlugs.length} sort={sort} onSortChange={setSort} />
          <WishlistGrid
            productSlugs={savedSlugs}
            sort={sort}
            onRemove={(slug) => setSavedSlugs(savedSlugs.filter((saved) => saved !== slug))}
          />
          <WishlistSummary productSlugs={savedSlugs} />
        </>
      )}
      <RecentlyViewed />
      <StoreFinderTeaser />
      <NewsletterSignup />
      <BackToTop />
      <DeliveryCountdown />
      <PriceMatchNote />
      <ClubPriceBanner />
      <GiftCardTeaser />
    </>
  );
}
