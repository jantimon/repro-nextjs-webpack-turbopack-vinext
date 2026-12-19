import dynamic from "next/dynamic";

export const LazyLoyaltyInfoDialog = dynamic(() => import("./LoyaltyInfoDialog"), { ssr: false });
