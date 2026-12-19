import dynamic from "next/dynamic";

export const LazyQuickViewDialog = dynamic(() => import("./QuickViewDialog"), { ssr: false });
