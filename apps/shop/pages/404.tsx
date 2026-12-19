import { NotFoundHero, NotFoundLinks } from "@example/campaigns";
import { PopularCategories } from "@example/product";
import { HelpfulLinks, RecentlyViewed } from "@example/shared";

export default function NotFoundPage() {
  return (
    <>
      <NotFoundHero />
      <NotFoundLinks />
      <PopularCategories title="Or start with a category" />
      <RecentlyViewed />
      <HelpfulLinks />
    </>
  );
}
