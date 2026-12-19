import dynamic from "next/dynamic";

export const LazyNotifyMeDialog = dynamic(() => import("./NotifyMeDialog"), { ssr: false });
