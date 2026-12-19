import dynamic from "next/dynamic";

export const LazyVideoGuideDialog = dynamic(() => import("./VideoGuideDialog"), { ssr: false });
