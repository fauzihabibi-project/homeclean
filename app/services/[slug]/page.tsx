import { notFound } from "next/navigation";
import { ServiceDetail } from "../../site-pages";

const serviceSlugs = ["deep-cleaning", "general-cleaning", "hydro-vacuum", "toilet-service", "wet-cleaning"];

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  if (!serviceSlugs.includes(slug)) notFound();
  return <ServiceDetail slug={slug} />;
}
