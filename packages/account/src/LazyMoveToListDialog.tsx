import dynamic from "next/dynamic";

export const LazyMoveToListDialog = dynamic(() => import("./MoveToListDialog"), { ssr: false });
