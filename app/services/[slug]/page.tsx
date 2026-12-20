import { ServiceDetail } from "../../site-pages";

export function generateStaticParams() {
  return ["deep-cleaning", "apartemen", "general-cleaning", "sofa-kasur", "kamar-mandi", "kaca-jendela"].map((slug) => ({ slug }));
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  return <ServiceDetail slug={slug} />;
}
