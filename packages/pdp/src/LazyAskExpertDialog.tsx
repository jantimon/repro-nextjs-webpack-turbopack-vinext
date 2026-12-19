import dynamic from "next/dynamic";

export const LazyAskExpertDialog = dynamic(() => import("./AskExpertDialog"), { ssr: false });
