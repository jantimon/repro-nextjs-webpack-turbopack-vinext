import dynamic from "next/dynamic";

export const LazyAccountMenu = dynamic(() => import("./AccountMenu"), { ssr: false });
