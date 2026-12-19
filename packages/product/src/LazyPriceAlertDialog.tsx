import dynamic from "next/dynamic";

export const LazyPriceAlertDialog = dynamic(() => import("./PriceAlertDialog"), { ssr: false });
