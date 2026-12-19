import dynamic from "next/dynamic";

export const LazyEventSignupDialog = dynamic(() => import("./EventSignupDialog"), { ssr: false });
