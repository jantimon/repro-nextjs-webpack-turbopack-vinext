import dynamic from "next/dynamic";

export const LazyReturnPolicyDialog = dynamic(() => import("./ReturnPolicyDialog"), { ssr: false });
