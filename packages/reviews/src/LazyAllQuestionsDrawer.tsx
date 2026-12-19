import dynamic from "next/dynamic";

export const LazyAllQuestionsDrawer = dynamic(() => import("./AllQuestionsDrawer"), { ssr: false });
