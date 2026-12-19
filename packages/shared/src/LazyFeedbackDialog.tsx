import dynamic from "next/dynamic";

export const LazyFeedbackDialog = dynamic(() => import("./FeedbackDialog"), { ssr: false });
