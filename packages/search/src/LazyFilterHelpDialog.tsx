import dynamic from "next/dynamic";

export const LazyFilterHelpDialog = dynamic(() => import("./FilterHelpDialog"), { ssr: false });
