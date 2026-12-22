import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { LanguageProvider } from "./language";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HomeClean — A Cleaner Home, A Lighter Day",
  description: "Professional, reliable home and apartment cleaning made simple.",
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
