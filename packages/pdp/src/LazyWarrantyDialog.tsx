import dynamic from "next/dynamic";

export const LazyWarrantyDialog = dynamic(() => import("./WarrantyDialog"), { ssr: false });
