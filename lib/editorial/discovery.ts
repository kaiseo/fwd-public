import { siteOrigin, type Report } from "./reports"

export const publicationName = "FWD"
export const publicationTitle = "FWD — Business, after AI."
export const publicationDescription = "FWD reports on how AI changes the way people work, how businesses operate, and how markets move."

export function publicationUrl(path: string) {
  return new URL(path.endsWith("/") ? path : path + "/", siteOrigin).href
}

const publisherId = new URL("/#publisher", siteOrigin).href

export const publicationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": publisherId,
      name: publicationName,
      url: publicationUrl("/"),
      logo: new URL("/editorial/fold-email.png", siteOrigin).href,
    },
    {
      "@type": "WebSite",
      "@id": new URL("/#website", siteOrigin).href,
      name: publicationName,
      alternateName: publicationTitle,
      url: publicationUrl("/"),
      description: publicationDescription,
      inLanguage: "en",
      publisher: { "@id": publisherId },
    },
  ],
}

export function reportSchema(report: Report, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: report.title,
    description: report.summary,
    url,
    mainEntityOfPage: url,
    datePublished: report.publishedAt,
    articleSection: report.category,
    author: {
      "@type": "Organization",
      "@id": publisherId,
      name: publicationName,
      url: publicationUrl("/about"),
    },
    publisher: { "@id": publisherId },
    image: report.illustration ? [new URL(report.illustration.desktop, siteOrigin).href] : undefined,
    citation: report.sources.map(source => source.url),
    inLanguage: "en",
  }
}
