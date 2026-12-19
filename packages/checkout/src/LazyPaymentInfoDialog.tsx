import dynamic from "next/dynamic";

export const LazyPaymentInfoDialog = dynamic(() => import("./PaymentInfoDialog"), { ssr: false });
