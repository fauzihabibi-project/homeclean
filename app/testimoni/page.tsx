import { InfoPage } from "../site-pages";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Testimoni Pelanggan", description: "Baca pengalaman pelanggan HomeClean menggunakan layanan cleaning rumah dan apartemen.", alternates: { canonical: "/testimoni" } };
export default function Page() { return <InfoPage kind="testimoni" />; }
