import type { MetadataRoute } from "next";
import { indexingEnabled, siteUrl } from "@/lib/site";

/** Link-preview fetchers. They obey robots.txt, so blocking them leaves shared links blank. */
const previewBots = ["facebookexternalhit", "Facebot", "Twitterbot", "WhatsApp", "TelegramBot", "LinkedInBot"];

export default function robots(): MetadataRoute.Robots {
  if (!indexingEnabled) {
    return {
      rules: [
        { userAgent: previewBots, allow: "/", disallow: "/admin/" },
        { userAgent: "*", disallow: "/" },
      ],
    };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin/", "/search"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
