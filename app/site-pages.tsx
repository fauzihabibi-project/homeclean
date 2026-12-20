"use client";

import SiteHeader from "./site-header";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./scroll-reveal";
import { useLanguage } from "./language";
import { PHONE_DISPLAY, WHATSAPP_URL, whatsappWithMessage } from "./contact-info";

type Copy = [string, string];
const servicePages = [
  { slug: "deep-cleaning", title: ["Deep Cleaning", "Deep Cleaning Rumah"] as Copy, intro: ["A thorough clean, including the corners that are easy to miss.", "Pembersihan menyeluruh sampai ke sudut yang sering terlewat."] as Copy, icon: "✧", image: "apartemen", points: [["Kitchen and countertops", "Dapur dan permukaan meja"], ["Bathrooms and sanitation", "Kamar mandi dan sanitasi"], ["Dusting furniture and corners", "Debu pada furnitur dan sudut ruang"], ["Floors throughout the home", "Lantai seluruh ruangan"]] as Copy[] },
  { slug: "apartemen", title: ["Apartment Cleaning", "Cleaning Apartemen"] as Copy, intro: ["A fresher, more comfortable apartment, ready to enjoy.", "Apartemen lebih segar, nyaman, dan siap ditempati."] as Copy, icon: "▦", image: "house", points: [["Living room and bedrooms", "Ruang keluarga dan kamar"], ["Kitchen and bathroom", "Dapur dan kamar mandi"], ["Interior glass", "Kaca bagian dalam"], ["Floors and entryway", "Lantai dan area masuk"]] as Copy[] },
  { slug: "general-cleaning", title: ["General Cleaning", "General Cleaning"] as Copy, intro: ["Regular care to keep your home tidy and clean.", "Perawatan rutin untuk rumah yang tetap rapi dan bersih."] as Copy, icon: "⌂", image: "commercial", points: [["Wipe surfaces and furniture", "Lap permukaan dan furnitur"], ["Sweep and mop floors", "Sapu dan pel lantai"], ["Tidy the main areas", "Rapikan area utama"], ["Remove household waste", "Buang sampah rumah tangga"]] as Copy[] },
  { slug: "sofa-kasur", title: ["Sofa & Mattress", "Sofa & Kasur"] as Copy, intro: ["Refresh your favorite furniture and places to rest.", "Segarkan kembali area istirahat dan furnitur favoritmu."] as Copy, icon: "▰", image: "house", points: [["Fabric surface cleaning", "Pembersihan permukaan kain"], ["Sofa and chair care", "Perawatan sofa dan kursi"], ["Mattress refresh", "Penyegaran kasur"], ["Attention to light stains", "Perhatian pada noda ringan"]] as Copy[] },
  { slug: "kamar-mandi", title: ["Bathroom Cleaning", "Kamar Mandi"] as Copy, intro: ["Detailed care to leave your bathroom feeling fresh.", "Perawatan detail agar kamar mandi terasa lebih segar."] as Copy, icon: "◉", image: "apartemen", points: [["Shower and bathtub", "Area shower dan bak"], ["Sink and faucets", "Wastafel dan keran"], ["Toilet and sanitation", "Kloset dan sanitasi"], ["Wet-area floors and walls", "Lantai dan dinding area basah"]] as Copy[] },
  { slug: "kaca-jendela", title: ["Glass & Windows", "Kaca & Jendela"] as Copy, intro: ["Clean glass helps your space feel brighter.", "Kaca bersih membuat ruangan terasa lebih terang."] as Copy, icon: "▤", image: "commercial", points: [["Interior glass", "Kaca bagian dalam"], ["Window frames", "Bingkai jendela"], ["Glass doors", "Pintu kaca"], ["Marks and fingerprints", "Noda dan bekas sentuhan"]] as Copy[] },
];

const serviceIconPaths: Record<string, string> = {
  "✧": "M12 2.8 14.7 9.3 21.2 12 14.7 14.7 12 21.2 9.3 14.7 2.8 12 9.3 9.3 12 2.8Z",
  "▦": "M4 4h16v16H4z M4 10h16 M10 4v16", "⌂": "m3 11 9-8 9 8 M5.5 9.5V20h13V9.5 M10 20v-6h4v6",
  "▰": "M3 11h18v8H3z M6 11V8h12v3 M7 19v2 M17 19v2 M8 14h.01 M16 14h.01", "◉": "M3 13h18l-2 6H5l-2-6Z M6 13V8h5l2 5 M7 19v2 M17 19v2 M16 5c1.4 1.2 1.4 2.8 0 4", "▤": "M4 4h16v16H4z M4 10h16 M12 4v16",
};
function ServiceIcon({ type }: { type: string }) { return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={serviceIconPaths[type] ?? serviceIconPaths["✧"]} /></svg>; }

export function SitePage({ title, eyebrow, intro, children }: { title: Copy; eyebrow?: Copy; intro: Copy; children?: React.ReactNode }) {
  const { t } = useLanguage();
  return <ScrollReveal><>
    <SiteHeader />
    <main className="subpage wrap">
      <section className="subpage-hero" data-reveal><div className="subpage-hero-copy"><div className="eyebrow">{t(...(eyebrow ?? ["TOPCLEAN PREMIUM", "TOPCLEAN PREMIUM"]))}</div><h1>{t(...title)}</h1><p className="subpage-intro">{t(...intro)}</p></div><span className="subpage-hero-spark" aria-hidden="true">✦</span></section>
      {children}
      <aside className="subpage-cta" data-reveal><div><b>{t("Need help choosing a service?", "Butuh bantuan memilih layanan?")}</b><span>{t("Our team is ready to help on WhatsApp.", "Tim TopClean siap membantu lewat WhatsApp.")}</span></div><a className="button primary" href={whatsappWithMessage(t("Hello TopClean, I have a question.", "Halo TopClean, saya ingin bertanya."))}>{t("Chat on WhatsApp", "Chat WhatsApp")} <span>↗</span></a></aside>
    </main>
    <footer className="footer wrap"><div className="footer-main"><div><Link className="brand" href="/"><Image className="brand-logo" src="/topclean-premium-logo.png" alt="" width={48} height={36}/><span className="brand-wordmark"><span className="brand-name">TOPCLEAN</span><span className="brand-premium" aria-label="Premium"><span>P</span><span>R</span><span>E</span><span>M</span><span>I</span><span>U</span><span>M</span></span></span></Link><p>{t("A cleaner space, a lighter day.", "Ruang bersih, hidup lebih ringan.")}</p></div><div><b>{t("Explore", "Jelajahi")}</b><Link href="/services">{t("Services", "Layanan")}</Link><Link href="/cara-kerja">{t("How it works", "Cara kerja")}</Link><Link href="/testimoni">{t("Reviews", "Testimoni")}</Link></div><div><b>{t("Contact", "Kontak")}</b><a href={WHATSAPP_URL}>{t("TopClean on WhatsApp", "WhatsApp TopClean")}</a><Link href="/faq">{t("FAQs", "Pertanyaan umum")}</Link><span>{t("Jakarta and nearby areas", "Jakarta & sekitarnya")}</span></div></div><div className="footer-bottom"><span>© 2025 TopClean Premium.</span><span>{t("Made with care", "Dibuat dengan sepenuh hati")} ✦</span></div></footer>
  </></ScrollReveal>;
}

export function ServicesPage() {
  const { t } = useLanguage();
  return <SitePage title={["Our services", "Layanan kami"]} eyebrow={["SERVICE LIST", "DAFTAR LAYANAN"]} intro={["Choose the right cleaning service for your home or apartment.", "Pilih layanan yang cocok untuk rumah atau apartemenmu."]}><div className="sub-service-grid">{servicePages.map((service) => <Link href={`/services/${service.slug}`} className={`sub-service-card sub-service-${service.image}`} data-reveal key={service.slug}><span className="sub-service-photo" aria-hidden="true"/><div className="sub-service-copy"><span className="sub-service-icon"><ServiceIcon type={service.icon}/></span><h2>{t(...service.title)}</h2><p>{t(...service.intro)}</p><b>{t("View service", "Lihat layanan")} <i>↗</i></b></div></Link>)}</div></SitePage>;
}

export function ServiceDetail({ slug }: { slug: string }) {
  const { t } = useLanguage();
  const service = servicePages.find((item) => item.slug === slug) ?? servicePages[0];
  return <SitePage title={service.title} eyebrow={["SERVICE DETAILS", "DETAIL LAYANAN"]} intro={service.intro}><Link className="detail-back" href="/services" data-reveal><span aria-hidden="true">←</span>{t("Back to all services", "Kembali ke daftar layanan")}</Link><div className={`detail-layout detail-${service.image}`}><div className="detail-visual" data-reveal aria-hidden="true"><span>{service.icon}</span><b>TOPCLEAN PREMIUM</b></div><section className="detail-card" data-reveal><div className="detail-card-kicker">{t("WHAT WE CLEAN", "YANG AKAN KAMI BERSIHKAN")}</div><h2>{t("What’s included", "Termasuk dalam layanan")}</h2><ul>{service.points.map((point) => <li key={point[0]}>{t(...point)}</li>)}</ul><p>{t("Our team brings the necessary supplies. We can tailor the service to your space.", "Tim membawa perlengkapan yang dibutuhkan. Cakupan dapat disesuaikan dengan ruangmu.")}</p></section></div></SitePage>;
}

export function InfoPage({ kind }: { kind: string }) {
  const { t } = useLanguage();
  const data: Record<string, { title: Copy; intro: Copy; items: [Copy, Copy][] }> = {
    about: { title: ["About TopClean", "Tentang TopClean"], intro: ["We help homes and apartments feel clean and comfortable.", "Kami membantu rumah dan apartemen terasa bersih dan nyaman."], items: [[["Trained cleaners", "Cleaner terlatih"], ["A friendly team that works with care.", "Tim ramah yang bekerja dengan teliti."]], [["Attention to detail", "Fokus pada detail"], ["Every area is cleaned to suit your needs.", "Setiap area dibersihkan sesuai kebutuhan."]], [["Easy to arrange", "Mudah diatur"], ["Choose a service and time that works for you.", "Pilih layanan dan waktu yang cocok."]]] },
    contact: { title: ["Contact TopClean", "Hubungi TopClean"], intro: ["Tell us what you need. We’ll help you choose a service and time.", "Ceritakan kebutuhanmu. Kami bantu pilih layanan dan jadwal."], items: [[["WhatsApp", "WhatsApp"], [PHONE_DISPLAY + " · Monday–Saturday, 08:00–18:00", PHONE_DISPLAY + " · Senin–Sabtu, 08.00–18.00"]], [["Service area", "Area layanan"], ["Jakarta and nearby areas.", "Jakarta dan sekitarnya."]], [["To book", "Untuk booking"], ["Share your home type, area, and preferred time.", "Sebutkan jenis hunian, area, dan waktu pilihanmu."]]] },
    others: { title: ["TopClean information", "Info TopClean"], intro: ["A short guide before you book a service.", "Panduan singkat sebelum kamu memesan layanan."], items: [[["How it works", "Cara kerja"], ["Choose a service, pick a time, and we’ll be there.", "Pilih layanan, tentukan waktu, lalu kami datang."]], [["Customer stories", "Cerita pelanggan"], ["Read about TopClean customer experiences.", "Lihat pengalaman pelanggan TopClean."]], [["Frequently asked questions", "Pertanyaan umum"], ["Find answers about our services and booking.", "Temukan jawaban tentang layanan dan booking."]]] },
    "cara-kerja": { title: ["How it works", "Cara kerja"], intro: ["Booking a cleaning service takes just three steps.", "Booking layanan cukup dengan tiga langkah."], items: [[["Choose a service", "Pilih layanan"], ["Tell us about your home and what you need.", "Ceritakan jenis hunian dan kebutuhanmu."]], [["Pick a time", "Atur jadwal"], ["Choose a time, then wait for our confirmation.", "Pilih waktu, lalu tunggu konfirmasi tim."]], [["Enjoy a clean space", "Nikmati ruang bersih"], ["Our team arrives at the time we agreed on.", "Tim datang sesuai jadwal yang disepakati."]]] },
    testimoni: { title: ["Customer stories", "Cerita pelanggan"], intro: ["A few words from TopClean customers.", "Pengalaman singkat dari pelanggan TopClean."], items: [[["Nadia P. · Jakarta", "Nadia P. · Jakarta"], ["My home smells fresh, every detail is clean, and I can relax right away.", "Rumah wangi, bersih sampai detail, dan aku bisa langsung istirahat."]], [["Rina A. · Jakarta", "Rina A. · Jakarta"], ["Booking was easy and the team was friendly.", "Booking mudah dan timnya ramah."]], [["Dimas K. · Tangerang", "Dimas K. · Tangerang"], ["My apartment feels fresh and tidy again.", "Apartemen terasa segar dan rapi lagi."]]] },
    faq: { title: ["Frequently asked questions", "Pertanyaan umum"], intro: ["Quick answers about TopClean services.", "Jawaban singkat seputar layanan TopClean."], items: [[["Where is the service available?", "Layanan tersedia di mana?"], ["Jakarta and nearby areas. Contact us to check your address.", "Jakarta dan area sekitar. Hubungi kami untuk cek alamatmu."]], [["How do I book?", "Bagaimana cara booking?"], ["Message us on WhatsApp with the service, location, and preferred time.", "Chat WhatsApp dan sebutkan layanan, lokasi, serta waktu pilihan."]], [["How much does it cost?", "Berapa biaya layanan?"], ["Pricing depends on the service and home size. Ask us for an estimate on WhatsApp.", "Biaya menyesuaikan jenis layanan dan ukuran hunian. Minta estimasi lewat WhatsApp."]]] },
  };
  const page = data[kind] ?? data.others;
  const isFaq = kind === "faq";
  return <SitePage title={page.title} eyebrow={kind === "contact" ? ["CONTACT US", "CONTACT US"] : ["TOPCLEAN PREMIUM", "TOPCLEAN PREMIUM"]} intro={page.intro}><div className={`info-list info-${kind}`}>{page.items.map(([heading, body], index) => isFaq ? <details className="info-faq-item" data-reveal key={heading[0]}><summary>{t(...heading)}</summary><p>{t(...body)}</p></details> : <article data-reveal key={heading[0]}><span>{kind === "cara-kerja" ? `0${index + 1}` : "✦"}</span><div><h2>{t(...heading)}</h2><p>{t(...body)}</p></div></article>)}</div></SitePage>;
}
