import dynamic from "next/dynamic";

export const LazyStoreMapDialog = dynamic(() => import("./StoreMapDialog"), { ssr: false });
