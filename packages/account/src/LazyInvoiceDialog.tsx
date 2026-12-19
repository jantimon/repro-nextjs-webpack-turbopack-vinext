import dynamic from "next/dynamic";

export const LazyInvoiceDialog = dynamic(() => import("./InvoiceDialog"), { ssr: false });
