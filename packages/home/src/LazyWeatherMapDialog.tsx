import dynamic from "next/dynamic";

export const LazyWeatherMapDialog = dynamic(() => import("./WeatherMapDialog"), { ssr: false });
