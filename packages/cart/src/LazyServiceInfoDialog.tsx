import dynamic from "next/dynamic";

export const LazyServiceInfoDialog = dynamic(() => import("./ServiceInfoDialog"), { ssr: false });
