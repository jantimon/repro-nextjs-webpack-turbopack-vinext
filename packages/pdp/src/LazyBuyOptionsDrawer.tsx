import dynamic from "next/dynamic";

export const LazyBuyOptionsDrawer = dynamic(() => import("./BuyOptionsDrawer"), { ssr: false });
