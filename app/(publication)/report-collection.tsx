import { readingMinutes } from "./reading-minutes"
import { CategoryLink } from "./breadcrumbs"
import Image from "next/image"
import Link from "next/link"
import { featuredReport as feature, publishedReports, reportPath } from "@/lib/editorial/reports"

export function FeaturedReport() {
  return <section aria-labelledby="featured"><h2 className="section-label" id="featured" tabIndex={-1}>Featured report</h2>
      <div className="feature report-target">
        <picture>
          {feature.illustration && <source media="(max-width: 760px)" srcSet={feature.illustration.mobile} />}
          <Image src={feature.illustration?.desktop ?? feature.shareImage} alt={feature.imageAlt} width={641} height={328} unoptimized={Boolean(feature.illustration)} loading="eager" fetchPriority="high" />
        </picture>
        <div className="feature-copy"><div className="category"><CategoryLink name={feature.category} />{feature.status === "preview" && <span> / Preview</span>}</div>
          <h3><Link href={reportPath(feature)}>{feature.title}</Link></h3><p>{feature.summary}</p>
          <span className="feature-open">Read the {feature.status === "preview" ? "preview" : "report"} <span aria-hidden="true">↗</span></span></div>
      </div></section>
}

export function ReportCollection({ archiveHeading = "Reports", category }: { category?: string; archiveHeading?: string }) {
  const published = publishedReports().filter(report=>!category || report.category===category)
  return <section id="reports" className="archive-list" aria-label={archiveHeading}>
    {published.length === 0 ? <p>No reports published yet.</p> : published.map(report =>
      <article className="report-row report-target" key={report.slug}>
        <div className="archive-meta">
          <CategoryLink name={report.category} />
          {report.publishedAt && <time dateTime={report.publishedAt}>{report.publishedAt}</time>}
          <span>{readingMinutes(report)} min read</span>
        </div>
        <div>
          <h2><Link href={reportPath(report)}>{report.title}</Link></h2>
          <p>{report.summary}</p>
        </div>
        <span aria-hidden="true">↗</span>
      </article>)}
  </section>
}
