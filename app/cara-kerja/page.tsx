import { InfoPage } from "../site-pages";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Cara Booking Layanan Cleaning", description: "Pilih layanan cleaning, tentukan jadwal, dan nikmati ruang bersih bersama HomeClean Premium.", alternates: { canonical: "/cara-kerja" } };
export default function Page() { return <InfoPage kind="cara-kerja" />; }
