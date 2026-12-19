import dynamic from "next/dynamic";

export const LazyDirectionsDialog = dynamic(() => import("./DirectionsDialog"), { ssr: false });
