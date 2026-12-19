import dynamic from "next/dynamic";

export const LazyAddressFormDialog = dynamic(() => import("./AddressFormDialog"), { ssr: false });
