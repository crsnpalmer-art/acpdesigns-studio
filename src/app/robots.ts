import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/3d", "/family", "/unlock", "/api/"],
    },
    sitemap: "https://www.acpdesigns.studio/sitemap.xml",
  };
}
