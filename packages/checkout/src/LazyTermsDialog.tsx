import dynamic from "next/dynamic";

export const LazyTermsDialog = dynamic(() => import("./TermsDialog"), { ssr: false });
