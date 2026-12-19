import dynamic from "next/dynamic";

export const LazyStoreFinderDialog = dynamic(() => import("./StoreFinderDialog"), { ssr: false });
