import dynamic from "next/dynamic";

export const LazyRecentlyViewedDrawer = dynamic(() => import("./RecentlyViewedDrawer"), {
  ssr: false,
});
