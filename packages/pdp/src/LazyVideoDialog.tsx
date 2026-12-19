import dynamic from "next/dynamic";

export const LazyVideoDialog = dynamic(() => import("./VideoDialog"), { ssr: false });
