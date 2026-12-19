import dynamic from "next/dynamic";

export const LazySaveSearchDialog = dynamic(() => import("./SaveSearchDialog"), { ssr: false });
