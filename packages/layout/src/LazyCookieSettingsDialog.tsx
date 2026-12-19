import dynamic from "next/dynamic";

export const LazyCookieSettingsDialog = dynamic(() => import("./CookieSettingsDialog"), {
  ssr: false,
});
