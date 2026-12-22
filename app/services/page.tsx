import { ServicesPage } from "../site-pages";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jasa Cleaning Rumah, Apartemen & Kantor",
  description: "Pilih layanan general cleaning, deep cleaning, hydro vacuum, toilet service, dan wet cleaning HomeClean di Jabodetabek.",
  alternates: { canonical: "/services" },
};

export default function Page() { return <ServicesPage />; }
