import dynamic from "next/dynamic";

export const LazyPickupStoreDialog = dynamic(() => import("./PickupStoreDialog"), { ssr: false });
