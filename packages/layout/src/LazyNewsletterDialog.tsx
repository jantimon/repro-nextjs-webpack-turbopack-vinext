import dynamic from "next/dynamic";

export const LazyNewsletterDialog = dynamic(() => import("./NewsletterDialog"), { ssr: false });
