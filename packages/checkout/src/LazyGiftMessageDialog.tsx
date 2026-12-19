import dynamic from "next/dynamic";

export const LazyGiftMessageDialog = dynamic(() => import("./GiftMessageDialog"), { ssr: false });
