import dynamic from "next/dynamic";

export const LazyThreeSixtyViewer = dynamic(() => import("./ThreeSixtyViewer"), { ssr: false });
