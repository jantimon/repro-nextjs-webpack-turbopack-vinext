import dynamic from "next/dynamic";

export const LazyMiniCart = dynamic(() => import("./MiniCart"), { ssr: false });
