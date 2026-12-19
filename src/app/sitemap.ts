import type { MetadataRoute } from "next";
import { projects } from "./project-data";

const baseUrl = "https://artur-k-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/projekty", "/o-mnie", "/kontakt", "/polityka-prywatnosci"];
  return [
    ...staticPages.map((path) => ({ url: `${baseUrl}${path}` })),
    ...projects.map((project) => ({ url: `${baseUrl}/projekty/${project.slug}` })),
  ];
}
