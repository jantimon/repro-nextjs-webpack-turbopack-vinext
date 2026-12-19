import dynamic from "next/dynamic";

export const LazyMaterialInfoDialog = dynamic(() => import("./MaterialInfoDialog"), { ssr: false });
