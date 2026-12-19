import dynamic from "next/dynamic";

export const LazyCompareDrawer = dynamic(() => import("./CompareDrawer"), { ssr: false });
