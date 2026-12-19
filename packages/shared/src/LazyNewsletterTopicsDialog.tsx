import dynamic from "next/dynamic";

export const LazyNewsletterTopicsDialog = dynamic(() => import("./NewsletterTopicsDialog"), {
  ssr: false,
});
