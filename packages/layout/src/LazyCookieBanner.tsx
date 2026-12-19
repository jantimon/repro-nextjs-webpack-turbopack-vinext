import dynamic from "next/dynamic";

export type { CookieConsent } from "./chatContent";

export const LazyCookieBanner = dynamic(() => import("./CookieBanner"), { ssr: false });
