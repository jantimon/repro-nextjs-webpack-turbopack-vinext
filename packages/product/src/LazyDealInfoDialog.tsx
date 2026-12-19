import dynamic from "next/dynamic";

export const LazyDealInfoDialog = dynamic(() => import("./DealInfoDialog"), { ssr: false });
