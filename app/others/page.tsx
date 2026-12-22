import { InfoPage } from "../site-pages";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Informasi HomeClean", description: "Panduan singkat layanan dan booking HomeClean Premium.", alternates: { canonical: "/others" } };
export default function Page() { return <InfoPage kind="others" />; }
