import { InfoPage } from "../site-pages";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Pertanyaan Umum tentang Layanan", description: "Temukan jawaban tentang area layanan, proses booking, harga, dan pilihan jasa cleaning HomeClean.", alternates: { canonical: "/faq" } };
export default function Page() { return <InfoPage kind="faq" />; }
