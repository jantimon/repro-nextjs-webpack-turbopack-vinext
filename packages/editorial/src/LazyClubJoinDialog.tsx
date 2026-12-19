import dynamic from "next/dynamic";

export const LazyClubJoinDialog = dynamic(() => import("./ClubJoinDialog"), { ssr: false });
