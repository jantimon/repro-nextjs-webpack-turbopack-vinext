import dynamic from "next/dynamic";

export const LazyPhotoLightbox = dynamic(() => import("./PhotoLightbox"), { ssr: false });
