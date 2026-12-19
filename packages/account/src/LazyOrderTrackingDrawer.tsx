import dynamic from "next/dynamic";

export const LazyOrderTrackingDrawer = dynamic(() => import("./OrderTrackingDrawer"), {
  ssr: false,
});
