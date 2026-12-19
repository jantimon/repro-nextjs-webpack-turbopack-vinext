import dynamic from "next/dynamic";

export const LazyBundleDrawer = dynamic(() => import("./BundleDrawer"), { ssr: false });
