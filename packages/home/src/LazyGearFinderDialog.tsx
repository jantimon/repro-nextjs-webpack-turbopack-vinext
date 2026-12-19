import dynamic from "next/dynamic";

export const LazyGearFinderDialog = dynamic(() => import("./GearFinderDialog"), { ssr: false });
