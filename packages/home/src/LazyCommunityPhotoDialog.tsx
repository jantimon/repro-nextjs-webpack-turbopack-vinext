import dynamic from "next/dynamic";

export const LazyCommunityPhotoDialog = dynamic(() => import("./CommunityPhotoDialog"), {
  ssr: false,
});
