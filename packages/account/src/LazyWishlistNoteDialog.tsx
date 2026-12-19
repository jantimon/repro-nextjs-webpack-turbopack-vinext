import dynamic from "next/dynamic";

export const LazyWishlistNoteDialog = dynamic(() => import("./WishlistNoteDialog"), { ssr: false });
