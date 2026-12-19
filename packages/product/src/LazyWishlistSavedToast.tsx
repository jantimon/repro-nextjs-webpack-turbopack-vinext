import dynamic from "next/dynamic";

export const LazyWishlistSavedToast = dynamic(() => import("./WishlistSavedToast"), { ssr: false });
