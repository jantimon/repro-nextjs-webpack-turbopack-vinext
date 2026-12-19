import dynamic from "next/dynamic";

export const LazyCancelOrderDialog = dynamic(() => import("./CancelOrderDialog"), { ssr: false });
