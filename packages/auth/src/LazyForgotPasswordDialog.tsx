import dynamic from "next/dynamic";

export const LazyForgotPasswordDialog = dynamic(() => import("./ForgotPasswordDialog"), {
  ssr: false,
});
