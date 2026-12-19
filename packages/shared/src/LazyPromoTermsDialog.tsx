import dynamic from "next/dynamic";

export const LazyPromoTermsDialog = dynamic(() => import("./PromoTermsDialog"), { ssr: false });
