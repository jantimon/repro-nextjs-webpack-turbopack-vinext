import dynamic from "next/dynamic";

export const LazyReturnRequestDialog = dynamic(() => import("./ReturnRequestDialog"), {
  ssr: false,
});
