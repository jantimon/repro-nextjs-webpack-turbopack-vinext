import dynamic from "next/dynamic";

export const LazyProductDetailsDrawer = dynamic(() => import("./ProductDetailsDrawer"), {
  ssr: false,
});
