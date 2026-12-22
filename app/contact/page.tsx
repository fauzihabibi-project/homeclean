import { InfoPage } from "../site-pages";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Hubungi dan Booking Cleaning", description: "Hubungi HomeClean untuk cek area layanan, estimasi harga, dan jadwal cleaning rumah atau apartemen di Jabodetabek.", alternates: { canonical: "/contact" } };
export default function Page() { return <InfoPage kind="contact" />; }
