import dynamic from "next/dynamic";

export const LazySpecsCompareDrawer = dynamic(() => import("./SpecsCompareDrawer"), { ssr: false });
