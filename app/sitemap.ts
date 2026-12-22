import type { MetadataRoute } from "next";

const baseUrl = "https://homecleann.vercel.app";
const routes = [
  "",
  "/services",
  "/about",
  "/contact",
  "/cara-kerja",
  "/faq",
  "/others",
  "/testimoni",
  "/services/deep-cleaning",
  "/services/general-cleaning",
  "/services/hydro-vacuum",
  "/services/toilet-service",
  "/services/wet-cleaning",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route, index) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: index === 0 ? "weekly" : "monthly",
    priority: index === 0 ? 1 : route === "/services" ? 0.9 : 0.7,
  }));
}
