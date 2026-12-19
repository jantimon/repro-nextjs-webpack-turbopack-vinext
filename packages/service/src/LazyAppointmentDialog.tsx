import dynamic from "next/dynamic";

export const LazyAppointmentDialog = dynamic(() => import("./AppointmentDialog"), { ssr: false });
