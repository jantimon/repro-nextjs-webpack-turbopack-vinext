import dynamic from "next/dynamic";

export const LazyDeliveryInfoDialog = dynamic(() => import("./DeliveryInfoDialog"), { ssr: false });
