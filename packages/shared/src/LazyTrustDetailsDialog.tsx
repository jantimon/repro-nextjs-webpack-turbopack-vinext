import dynamic from "next/dynamic";

export const LazyTrustDetailsDialog = dynamic(() => import("./TrustDetailsDialog"), { ssr: false });
