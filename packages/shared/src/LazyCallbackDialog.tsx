import dynamic from "next/dynamic";

export const LazyCallbackDialog = dynamic(() => import("./CallbackDialog"), { ssr: false });
