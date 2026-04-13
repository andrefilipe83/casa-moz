import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/painel/", "/api/", "/criar-anuncio"],
      },
    ],
    sitemap: "https://casamozambique.co.mz/sitemap.xml",
  };
}
