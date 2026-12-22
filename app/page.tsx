"use client";

import SiteHeader from "./site-header";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./scroll-reveal";
import { useLanguage } from "./language";
import { Fragment } from "react";
import { WHATSAPP_URL, whatsappWithMessage } from "./contact-info";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const { t } = useLanguage();
  const services = [
    { icon: "▦", title: t("Apartments", "Apartemen"), text: t("Freshen living spaces and kitchens for a cleaner, more comfortable apartment.", "Pembersihan ruang dan area dapur agar apartemen terasa segar kembali."), color: "mint", image: "apartment" },
    { icon: "⌂", title: t("Homes", "Rumah"), text: t("Thoughtful care for living rooms and the spaces you use every day.", "Perawatan menyeluruh untuk ruang keluarga dan hunian sehari-hari."), color: "peach", image: "house" },
    { icon: "✧", title: t("Commercial spaces", "Ruang komersial"), text: t("Clean offices and workplaces, ready to welcome your team and guests.", "Kantor dan ruang usaha bersih untuk menyambut tim serta pelanggan."), color: "blue", image: "commercial" },
  ];
  return (
    <main>
      <ScrollReveal>
      <section className="hero hero-banner scroll-reveal" id="home"><div className="hero-inner wrap">
        <SiteHeader />
        <div className="hero-copy">
          <h1>{t("A spotless home<br/>without the hassle.", "Bersih sempurna<br/>tanpa repot.").split("<br/>").map((line, index) => <Fragment key={line}>{index > 0 && <br/>}{index === 1 ? <em>{line}</em> : line}</Fragment>)}</h1>
          <p className="hero-lead">{t("Enjoy a fresh home or apartment with careful, safe, and convenient professional cleaning.", "Rumah dan apartemen terasa segar kembali dengan layanan cleaning profesional yang teliti, aman, dan praktis.")}</p>
          <div className="hero-actions"><a className="button primary" href={whatsappWithMessage(t("Hello HomeClean, I’d like a service quote.", "Halo HomeClean, saya ingin tanya harga layanan."))}>{t("Get a quote", "Hitung harga")} <span>↗</span></a></div>
        </div>
        <div className="hero-visual" role="img" aria-label="Interior apartemen bersih dan nyaman">
          <div className="visual-shade"/>
          <div className="hero-socials" aria-label="Akses cepat">
            <a href={WHATSAPP_URL} aria-label="Hubungi HomeClean melalui WhatsApp"><svg className="hero-social-wa" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.2A12.5 12.5 0 0 0 5.2 22L3.5 28.4l6.6-1.7A12.5 12.5 0 1 0 16 3.2Zm0 22.7a10.1 10.1 0 0 1-5.1-1.4l-.4-.2-3.8 1 1-3.7-.2-.4A10.2 10.2 0 1 1 16 25.9Zm5.6-7.6c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.3 8.3 0 0 1-2.5-1.5 9.2 9.2 0 0 1-1.7-2.1c-.2-.3 0-.5.2-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4c.2.2 2.4 3.7 5.8 5.1.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4 0-.1-.2-.2-.5-.4Z"/></svg></a>
            <Link href="/services" aria-label="Lihat layanan HomeClean">✦</Link>
            <a href="/contact" aria-label="Informasi kontak HomeClean">⌖</a>
          </div>
          <a className="hero-call" href={WHATSAPP_URL} aria-label="Chat WhatsApp HomeClean"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.2A12.5 12.5 0 0 0 5.2 22L3.5 28.4l6.6-1.7A12.5 12.5 0 1 0 16 3.2Zm0 22.7a10.1 10.1 0 0 1-5.1-1.4l-.4-.2-3.8 1 1-3.7-.2-.4A10.2 10.2 0 1 1 16 25.9Zm5.6-7.6c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.3 8.3 0 0 1-2.5-1.5 9.2 9.2 0 0 1-1.7-2.1c-.2-.3 0-.5.2-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4c.2.2 2.4 3.7 5.8 5.1.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4 0-.1-.2-.2-.5-.4Z"/></svg></a>
        </div>
      </div></section>

      <div className="trust-strip scroll-reveal"><div className="wrap trust-inner"><span>{t("CLEANING MADE EASY", "BERSIH TANPA RIBET")}</span><b>✳ {t("Trained cleaners", "Cleaner terlatih")}</b><b>✳ {t("Family-safe products", "Produk aman keluarga")}</b><b>✳ {t("Clear pricing", "Harga transparan")}</b><b>✳ {t("Flexible booking", "Booking fleksibel")}</b></div></div>

      <section className="section wrap scroll-reveal" id="layanan"><div id="about" className="section-head"><div><div className="eyebrow">HOMECLEAN PREMIUM SERVICES</div><h2>{t("What we clean", "Apa yang kami bersihkan")}</h2></div><p>{t("From apartments to workplaces, we make every space feel cleaner and more comfortable.", "Dari apartemen hingga ruang kerja, kami hadir untuk membuat setiap sudut terasa lebih bersih dan nyaman.")}</p></div>
        <div className="service-grid">{services.map((item, i) => <article className={`service-card service-${item.image}`} key={item.title}><div className="service-photo"><span className="service-num">0{i + 1}</span><span className={`service-icon ${item.color}`}>{item.icon}</span></div><div className="service-copy"><h3>{item.title}</h3><p>{item.text}</p><a href={whatsappWithMessage(t("Hello HomeClean, I’m interested in a cleaning service.", "Halo HomeClean, saya tertarik layanan."))} aria-label={`${t("Book", "Pesan")} ${item.title}`}>{t("Book a cleaning", "Booking layanan")} <span>↗</span></a></div></article>)}</div>
      </section>

      <section className="process scroll-reveal" id="cara-kerja"><div className="wrap process-inner"><div><div className="eyebrow">{t("THAT’S ALL IT TAKES", "SEMUDAH ITU")}</div><h2>{t("A cleaner home,<br/>without the hassle.", "Bersih maksimal,<br/>tanpa drama.").split("<br/>").map((line, index) => <Fragment key={line}>{index > 0 && <br/>}{index === 1 ? <em>{line}</em> : line}</Fragment>)}</h2><p>{t("Three simple steps to a cleaner home.", "Tiga langkah sederhana untuk menikmati rumah yang lebih bersih.")}</p><a className="button dark-button" href={whatsappWithMessage(t("Hello HomeClean, I’d like to book a cleaning.", "Halo HomeClean, saya ingin booking."))}>{t("Book a time", "Atur jadwalmu")} <span>↗</span></a></div><div className="steps"><article><span>01</span><div><h3>{t("Choose a service", "Pilih layanan")}</h3><p>{t("Choose the cleaning type and space size you need.", "Tentukan jenis cleaning dan ukuran ruang yang kamu butuhkan.")}</p></div></article><article><span>02</span><div><h3>{t("Pick a time", "Tentukan jadwal")}</h3><p>{t("Choose a time that works for you. Our team arrives on time.", "Pilih waktu yang paling pas. Tim kami datang tepat waktu.")}</p></div></article><article><span>03</span><div><h3>{t("Enjoy a clean home", "Nikmati rumah bersih")}</h3><p>{t("Relax and enjoy the difference. We’ll take care of the rest.", "Rebahkan diri dan rasakan bedanya. Sisanya biar kami yang urus.")}</p></div></article></div></div></section>

      <section className="faq-section scroll-reveal" id="faq"><div className="wrap faq-layout"><div className="faq-heading"><h2>{t("Frequently asked questions", "Pertanyaan yang sering ditanyakan")}</h2><p>{t("A few quick answers before you book HomeClean.", "Info singkat sebelum kamu menggunakan layanan HomeClean.")}</p></div><div className="faq-list">{[
        [t("Which areas does HomeClean serve?", "Layanan HomeClean mencakup area mana?"), t("We serve Jabodetabek. Contact us to check availability at your address.", "Kami melayani Jabodetabek. Hubungi tim kami untuk memastikan ketersediaan di alamatmu.")],
        [t("How is the service price calculated?", "Bagaimana cara menentukan harga layanan?"), t("Pricing depends on the service and home size. Send us the room details on WhatsApp for an estimate.", "Harga menyesuaikan jenis layanan dan ukuran hunian. Kirim detail ruang melalui WhatsApp untuk mendapatkan estimasi.")],
        [t("Do I need to prepare cleaning supplies?", "Apakah saya perlu menyiapkan alat kebersihan?"), t("Our team will confirm what they bring based on the service and your space before the booking.", "Tim akan mengonfirmasi perlengkapan yang dibawa sesuai layanan dan kondisi ruang sebelum jadwal booking.")],
        [t("Can I choose my cleaning time?", "Bisakah saya memilih jadwal cleaning?"), t("Yes. Share your preferred time and our team will confirm availability.", "Bisa. Sampaikan waktu pilihanmu saat menghubungi kami, lalu tim akan mengonfirmasi jadwal yang tersedia.")],
        [t("Does HomeClean clean apartments?", "Apakah HomeClean melayani apartemen?"), t("Yes, we clean apartments and can tailor the service to your needs.", "Ya, kami menyediakan pilihan pembersihan untuk apartemen dan dapat menyesuaikan cakupan area sesuai kebutuhan.")],
      ].map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>

      <section className="quote wrap scroll-reveal" id="cerita"><div className="quote-star">“</div><div className="eyebrow">{t("KIND WORDS", "KATA MEREKA")}</div><blockquote>{t("“Coming home after work feels different now. It smells fresh, every detail is clean, and I can simply relax.”", "“Pulang kerja sekarang rasanya beda. Rumah wangi, bersih sampai detail, dan aku bisa langsung istirahat.”")}</blockquote><div className="quote-person"><span className="person-avatar">N</span><div><b>Nadia P.</b><small>{t("HomeClean customer · Jakarta", "Pelanggan HomeClean · Jakarta")}</small></div><span className="quote-rating">★★★★★ &nbsp; 5.0</span></div></section>

      <section className="cta-band scroll-reveal"><div className="wrap cta-inner"><div><div className="eyebrow">{t("LET YOUR SPACE SHINE", "WAKTUNYA RUANGMU BERSINAR")}</div><h2>{t("A cleaner home starts", "Rumah bersih dimulai")}<br/>{t("with", "dari")} <em>{t("one click.", "satu klik.")}</em></h2><p>{t("Spend your time on what matters. We’ll take care of the cleaning.", "Luangkan waktumu untuk hal yang lebih penting. Biar kami yang bersihkan.")}</p></div><a className="button light-button" href={whatsappWithMessage(t("Hello HomeClean, I’d like to book a cleaning.", "Halo HomeClean, saya ingin booking."))}>{t("Book HomeClean", "Booking HomeClean")} <span>↗</span></a><div className="cta-spark">✳</div></div></section>
      </ScrollReveal>

      <footer className="footer wrap"><div className="footer-main"><div><a className="brand" href="#home"><Image className="brand-logo" src="/homeclean-logo.png" alt="" width={48} height={36}/><span className="brand-wordmark"><span className="brand-name">HOMECLEAN</span><span className="brand-premium">PREMIUM</span></span></a><p>{t("A cleaner space, a lighter day.", "Ruang bersih, hidup lebih ringan.")}</p></div><div><b>{t("Explore", "Jelajahi")}</b><Link href="/services">{t("Services", "Layanan")}</Link><a href="#cara-kerja">{t("How it works", "Cara kerja")}</a><a href="#cerita">{t("Reviews", "Testimoni")}</a></div><div><b>{t("Contact", "Kontak")}</b><Link href="/contact">{t("HomeClean on WhatsApp", "WhatsApp HomeClean")}</Link><Link href="/faq">{t("FAQs", "Pertanyaan umum")}</Link><span>{t("Jabodetabek", "Jabodetabek")}</span></div></div><div className="footer-bottom"><span>© 2025 HomeClean Premium.</span><span>{t("Made with care", "Dibuat dengan sepenuh hati")} ✦</span></div></footer>
    </main>
  );
}
