import dynamic from "next/dynamic";

export const LazyImageZoomDialog = dynamic(() => import("./ImageZoomDialog"), { ssr: false });
