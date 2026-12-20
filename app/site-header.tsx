"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "./language";
import { PHONE_DISPLAY, WHATSAPP_URL } from "./contact-info";

export default function SiteHeader() {
  const path = usePathname();
  const { language, toggleLanguage, t } = useLanguage();
  const serviceActive = path === "/services" || path.startsWith("/services/");
  const othersActive = ["/others", "/cara-kerja", "/testimoni", "/faq"].includes(path);
  const active = (href: string) => path === href ? "nav-link active" : "nav-link";
  return <header className="nav wrap">
    <a className="nav-phone" href={WHATSAPP_URL} aria-label={`WhatsApp ${PHONE_DISPLAY}`}><span className="wa-icon" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M16 3.2A12.5 12.5 0 0 0 5.2 22L3.5 28.4l6.6-1.7A12.5 12.5 0 1 0 16 3.2Zm0 22.7a10.1 10.1 0 0 1-5.1-1.4l-.4-.2-3.8 1 1-3.7-.2-.4A10.2 10.2 0 1 1 16 25.9Zm5.6-7.6c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.3 8.3 0 0 1-2.5-1.5 9.2 9.2 0 0 1-1.7-2.1c-.2-.3 0-.5.2-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4c.2.2 2.4 3.7 5.8 5.1.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4 0-.1-.2-.2-.5-.4Z"/></svg></span><span>{PHONE_DISPLAY}</span></a>
    <nav className="main-nav" aria-label={t("Main navigation", "Navigasi utama")}>
      <Link className={active("/")} href="/">{t("Home", "Beranda")}</Link>
      <Link className={active("/contact")} href="/contact">{t("Contact", "Kontak")}</Link>
      <Link className={serviceActive ? "nav-link active" : "nav-link"} href="/services" aria-current={serviceActive ? "page" : undefined}>{t("Services", "Layanan")}</Link>
      <Link className={active("/about")} href="/about">{t("About", "Tentang")}</Link>
      <Link className={othersActive ? "nav-link active" : "nav-link"} href="/others" aria-current={othersActive ? "page" : undefined}>{t("Others", "Lainnya")}</Link>
      <button className="language-toggle" type="button" onClick={toggleLanguage} aria-label={language === "en" ? "Switch to Indonesian" : "Ganti ke bahasa Inggris"} title={language === "en" ? "Switch to Indonesian" : "Ganti ke bahasa Inggris"}>{language.toUpperCase()}</button>
    </nav>
    <Link className="brand" href="/" aria-label="TopClean Premium"><Image className="brand-logo" src="/topclean-premium-logo.png" alt="" width={58} height={44} priority/><span className="brand-wordmark"><span className="brand-name">topclean</span><span className="brand-premium" aria-label="Premium"><span>P</span><span>R</span><span>E</span><span>M</span><span>I</span><span>U</span><span>M</span></span></span></Link>
  </header>;
}
