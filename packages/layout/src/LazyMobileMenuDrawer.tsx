import dynamic from "next/dynamic";

export const LazyMobileMenuDrawer = dynamic(() => import("./MobileMenuDrawer"), { ssr: false });
