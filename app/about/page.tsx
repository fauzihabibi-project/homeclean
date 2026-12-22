import { InfoPage } from "../site-pages";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Tentang HomeClean", description: "Kenali layanan cleaning HomeClean Premium untuk rumah dan apartemen di Jabodetabek.", alternates: { canonical: "/about" } };
export default function Page() { return <InfoPage kind="about" />; }
