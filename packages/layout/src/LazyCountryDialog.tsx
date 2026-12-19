import dynamic from "next/dynamic";

export const LazyCountryDialog = dynamic(() => import("./CountryDialog"), { ssr: false });
