import dynamic from "next/dynamic";

export const LazyCareGuideDialog = dynamic(() => import("./CareGuideDialog"), { ssr: false });
