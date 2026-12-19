import dynamic from "next/dynamic";

export const LazyBalanceCheckDialog = dynamic(() => import("./BalanceCheckDialog"), {
  ssr: false,
});
