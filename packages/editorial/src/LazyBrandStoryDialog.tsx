import dynamic from "next/dynamic";

export const LazyBrandStoryDialog = dynamic(() => import("./BrandStoryDialog"), { ssr: false });
