import type { MetadataRoute } from "next";

// Update when major portfolio content changes rather than on every build.
const lastModified = new Date("2026-12-04");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.acpdesigns.studio",
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://www.acpdesigns.studio/work",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://www.acpdesigns.studio/work/lyra",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.acpdesigns.studio/work/duet-hermes",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.acpdesigns.studio/work/volley",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.acpdesigns.studio/lab",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://www.acpdesigns.studio/about",
      lastModified,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: "https://www.acpdesigns.studio/systems",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.acpdesigns.studio/systems/playbook",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.acpdesigns.studio/systems/playbook/build",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://www.acpdesigns.studio/systems/playbook/costs",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://www.acpdesigns.studio/systems/playbook/reference",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://www.acpdesigns.studio/privacy",
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
