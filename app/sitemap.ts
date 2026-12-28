import type { MetadataRoute } from "next";
import { getPublishedProjects } from "@/lib/projects";
import { localAreas, siteConfig } from "@/lib/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://parkettleggingoslo.no",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://parkettleggingoslo.no/gulvlegging",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://parkettleggingoslo.no/fiskebensparkett",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://parkettleggingoslo.no/priser",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${siteConfig.url}/parkett-med-montering`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/prosjekter`, changeFrequency: "monthly", priority: 0.8 },
    ...Object.values(localAreas).map(({ href }) => ({
      url: siteConfig.url + href, changeFrequency: "monthly" as const, priority: 0.8,
    })),
    ...getPublishedProjects().map((project) => ({ url: `${siteConfig.url}/prosjekter/${project.slug}` })),
  ];
}
