import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { LanguageProvider } from "./language";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://homecleann.vercel.app"),
  title: {
    default: "HomeClean Premium | Jasa Cleaning Rumah & Apartemen Jabodetabek",
    template: "%s | HomeClean Premium",
  },
  description:
    "Jasa cleaning rumah, apartemen, kantor, dan ruang usaha di Jabodetabek. Pilih general cleaning, deep cleaning, hydro vacuum, dan layanan lainnya.",
  applicationName: "HomeClean Premium",
  category: "Home services",
  keywords: [
    "jasa cleaning Jabodetabek",
    "jasa bersih rumah",
    "cleaning service apartemen",
    "deep cleaning Jakarta",
    "general cleaning rumah",
    "HomeClean Premium",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: "en_US",
    siteName: "HomeClean Premium",
    title: "HomeClean Premium | Jasa Cleaning Rumah & Apartemen Jabodetabek",
    description:
      "Rumah dan apartemen bersih tanpa repot. Lihat layanan cleaning HomeClean untuk area Jabodetabek.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "HomeClean Premium | Jasa Cleaning Jabodetabek",
    description:
      "Jasa cleaning rumah, apartemen, dan ruang usaha di Jabodetabek.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><LanguageProvider>{children}</LanguageProvider></body>
    </html>
  );
}
