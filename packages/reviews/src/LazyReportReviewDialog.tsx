import dynamic from "next/dynamic";

export const LazyReportReviewDialog = dynamic(() => import("./ReportReviewDialog"), { ssr: false });
