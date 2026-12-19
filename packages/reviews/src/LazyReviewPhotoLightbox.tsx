import dynamic from "next/dynamic";

export const LazyReviewPhotoLightbox = dynamic(() => import("./ReviewPhotoLightbox"), {
  ssr: false,
});
