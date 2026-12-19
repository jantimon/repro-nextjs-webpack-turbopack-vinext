import dynamic from "next/dynamic";

export const LazyChecklistDrawer = dynamic(() => import("./ChecklistDrawer"), { ssr: false });
