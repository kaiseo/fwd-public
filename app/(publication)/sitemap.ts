import { companies, companyPath } from "@/lib/editorial/companies"
import { destinations as newPages } from "@/lib/editorial/intelligence-data"
import { categories, categoryPath } from "@/lib/editorial/categories"
import type { MetadataRoute } from "next"
import { publicationUrl } from "@/lib/editorial/discovery"
import { topics } from "@/lib/editorial/field-guide"
import { publishedReports, reportPath } from "@/lib/editorial/reports"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const mainPages = [
    "/intelligence", "/signals", "/companies", "/companies/compare", "/timeline", "/latest", "/search", "/markets", "/markets/sectors", "/markets/fwd-index", "/newsletter/archive", "/contact", "/advertise", "/privacy", "/terms",
    "/", "/reports", "/data", "/data/ai-adoption", "/field-guide",
    "/how-we-report", "/glossary", "/newsletter", "/about",
  ]

  return [
    ...companies.map(([symbol])=>({url:publicationUrl(companyPath(symbol))})),
    ...newPages.map(({href})=>({url:publicationUrl(href)})),
    ...categories.map(name => ({url:publicationUrl(categoryPath(name))})),
    ...mainPages.map(path => ({ url: publicationUrl(path) })),
    ...publishedReports().map(report => ({
      url: publicationUrl(reportPath(report)),
      lastModified: report.publishedAt,
    })),
    ...topics.flatMap(topic => {
      const path = `/field-guide/${topic.slug}`
      return [
        { url: publicationUrl(path) },
        ...topic.guides.map(guide => ({ url: publicationUrl(`${path}/${guide.slug}`) })),
      ]
    }),
  ]
}
