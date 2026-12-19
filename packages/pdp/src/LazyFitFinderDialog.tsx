import dynamic from "next/dynamic";

export const LazyFitFinderDialog = dynamic(() => import("./FitFinderDialog"), { ssr: false });
