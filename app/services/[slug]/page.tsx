import { notFound } from "next/navigation";
import { ServiceDetail } from "../../site-pages";
import type { Metadata } from "next";

const serviceMetadata: Record<string, { title: string; description: string }> = {
  "deep-cleaning": { title: "Deep Cleaning Rumah & Apartemen", description: "Layanan deep cleaning untuk membantu membersihkan rumah dan apartemen secara menyeluruh di Jabodetabek." },
  "general-cleaning": { title: "General Cleaning Rumah & Apartemen", description: "Pesan general cleaning untuk menjaga rumah dan apartemen tetap bersih dan nyaman di Jabodetabek." },
  "hydro-vacuum": { title: "Layanan Hydro Vacuum", description: "Layanan hydro vacuum HomeClean untuk membantu membersihkan sofa, kasur, dan interior kain." },
  "toilet-service": { title: "Layanan Cleaning Toilet", description: "Bersihkan area toilet dengan layanan cleaning HomeClean untuk rumah dan apartemen di Jabodetabek." },
  "wet-cleaning": { title: "Layanan Wet Cleaning", description: "Layanan wet cleaning HomeClean untuk perawatan area rumah dan apartemen di Jabodetabek." },
};

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = serviceMetadata[slug];
  if (!page) return {};
  return { ...page, alternates: { canonical: `/services/${slug}` } };
}

const serviceSlugs = ["deep-cleaning", "general-cleaning", "hydro-vacuum", "toilet-service", "wet-cleaning"];

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  if (!serviceSlugs.includes(slug)) notFound();
  return <ServiceDetail slug={slug} />;
}
