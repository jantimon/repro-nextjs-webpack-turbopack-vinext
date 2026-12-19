import dynamic from "next/dynamic";

export const LazyWriteReviewDialog = dynamic(() => import("./WriteReviewDialog"), { ssr: false });
