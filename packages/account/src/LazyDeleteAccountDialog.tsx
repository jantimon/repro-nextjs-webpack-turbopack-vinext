import dynamic from "next/dynamic";

export const LazyDeleteAccountDialog = dynamic(() => import("./DeleteAccountDialog"), {
  ssr: false,
});
