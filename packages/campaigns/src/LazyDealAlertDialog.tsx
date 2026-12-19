import dynamic from "next/dynamic";

export const LazyDealAlertDialog = dynamic(() => import("./DealAlertDialog"), { ssr: false });
