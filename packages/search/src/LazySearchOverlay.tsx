import dynamic from "next/dynamic";

export const LazySearchOverlay = dynamic(() => import("./SearchOverlay"), { ssr: false });
