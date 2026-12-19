import dynamic from "next/dynamic";

export type { AppliedCode } from "./voucherData";

export const LazyVoucherDialog = dynamic(() => import("./VoucherDialog"), { ssr: false });
