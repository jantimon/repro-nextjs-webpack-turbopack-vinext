import dynamic from "next/dynamic";

export const LazyChangePasswordDialog = dynamic(() => import("./ChangePasswordDialog"), {
  ssr: false,
});
