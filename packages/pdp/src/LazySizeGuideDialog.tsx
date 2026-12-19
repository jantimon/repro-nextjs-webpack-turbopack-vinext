import dynamic from "next/dynamic";

export const LazySizeGuideDialog = dynamic(() => import("./SizeGuideDialog"), { ssr: false });
