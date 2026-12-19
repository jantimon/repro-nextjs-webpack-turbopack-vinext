import dynamic from "next/dynamic";

export const LazyLoginDialog = dynamic(() => import("./LoginDialog"), { ssr: false });
