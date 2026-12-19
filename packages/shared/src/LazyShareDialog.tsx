import dynamic from "next/dynamic";

export const LazyShareDialog = dynamic(() => import("./ShareDialog"), { ssr: false });
