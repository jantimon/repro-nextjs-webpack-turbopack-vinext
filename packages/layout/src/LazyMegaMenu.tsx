import dynamic from "next/dynamic";

export const LazyMegaMenu = dynamic(() => import("./MegaMenu"), { ssr: false });
