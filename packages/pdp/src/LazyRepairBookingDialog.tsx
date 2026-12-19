import dynamic from "next/dynamic";

export const LazyRepairBookingDialog = dynamic(() => import("./RepairBookingDialog"), {
  ssr: false,
});
