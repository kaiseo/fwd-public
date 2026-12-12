import type { MetadataRoute } from "next"
import { siteOrigin } from "@/lib/editorial/reports"

export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
    ],
    sitemap: new URL("/sitemap.xml", siteOrigin).href,
  }
}
