import dynamic from "next/dynamic";

export const LazyGiftCardPreviewDialog = dynamic(() => import("./GiftCardPreviewDialog"), {
  ssr: false,
});
