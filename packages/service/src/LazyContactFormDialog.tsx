import dynamic from "next/dynamic";

export const LazyContactFormDialog = dynamic(() => import("./ContactFormDialog"), { ssr: false });
