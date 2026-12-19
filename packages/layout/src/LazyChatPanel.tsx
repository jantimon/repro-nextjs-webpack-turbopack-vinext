import dynamic from "next/dynamic";

export const LazyChatPanel = dynamic(() => import("./ChatPanel"), { ssr: false });
