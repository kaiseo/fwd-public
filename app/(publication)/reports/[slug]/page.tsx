import { readingMinutes } from "../../reading-minutes"
import { Bookmark } from "../../saved/bookmarks"
import { Breadcrumbs } from "../../breadcrumbs"
import { categoryPath } from "@/lib/editorial/categories"
import { ReportBody } from "@/components/report-cms/report-body"
import { newsletterSignupAction } from "@/lib/editorial/newsletter"
import { publicationName, publicationUrl, reportSchema } from "@/lib/editorial/discovery"
import { Fragment } from "react"
import Link from "next/link"
import { SponsorSlot } from "../../sponsor-slot"
import { StructuredData } from "../../structured-data"
import { ReportFigure } from "../report-figure"
import { ReadingTools } from "../copy-report-link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ReadingNav } from "../reading-nav"
import { parseReportBody } from "@/lib/report-cms/body"
import { publishedReports, reports, reportPath, siteOrigin } from "@/lib/editorial/reports"

type Props = { params: Promise<{ slug: string }> }
async function getReport({ params }: Props) {
  const { slug } = await params
  return reports.find(report => report.slug === slug) ?? notFound()
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const report = await getReport(props)
  const title = report.shareTitle ?? report.title + " | FWD"
  const description = report.shareDescription ?? report.summary
  const images = [{ url: report.shareImage, alt: report.shareImageAlt ?? report.imageAlt }]
  const url = publicationUrl(reportPath(report))
  const published = report.status === "published"
  return { metadataBase: siteOrigin, title, description, alternates: { canonical: url },
    other: report.deskRevision ? { "fwd:desk-revision": String(report.deskRevision) } : undefined,
    robots: { index: published, googleBot: published ? { "max-image-preview": "large" } : { index: false } },
    openGraph: {
      type: "article", title, description, url, images, siteName: publicationName,
      section: report.category, publishedTime: published ? report.publishedAt : undefined,
    },
    twitter: { card: "summary_large_image", title, description, images } }
}
export default async function ReportPage(props: Props) {
  const report = await getReport(props)
  const preview = report.status === "preview"
  const url = publicationUrl(reportPath(report))
  const markdown = report.markdownBody && !report.body.length
  const headings = markdown
    ? parseReportBody(report.markdownBody!).flatMap(block=>block.type==="heading"?[block.text]:[])
    : report.body.map(section=>section.heading)
  const minutes = readingMinutes(report)
  const items = [
    {id:"overview",label:"Overview"},
    ...headings.map((label,index)=>({id:"section-"+(index+1),label})),
    ...(!markdown && report.sources.length ? [{id:"sources",label:"Sources"}] : []),
  ]
  const archive = publishedReports()
  const index = archive.findIndex(item=>item.slug===report.slug)
  const previous = archive[index+1]
  const next = archive[index-1]
  const related = archive.filter(item => item.slug !== report.slug && item !== previous && item !== next)
    .sort((a,b)=>Number(b.category===report.category)-Number(a.category===report.category)).slice(0,2)
  return <main id="content" className={preview ? "article" : "article reading-page"}>
    {!preview && <ReadingNav href={reportPath(report)} items={items} />}
    <article id="overview">
    {!preview && <StructuredData data={reportSchema(report, url)} />}
    {preview ? <div className="category">{report.category} / Preview</div> :
      <div className="report-top"><Breadcrumbs steps={[["Reports","/reports"],[report.category,categoryPath(report.category)]]} current={[report.title,reportPath(report)]} />
        <ReadingTools key={url} url={url} title={report.title} />
      </div>}
    <h1>{report.title}</h1><p className="subtitle">{report.subtitle}</p>
    {!preview && <p className="report-byline">
      <Link href="/about">By FWD</Link>
      {report.publishedAt && <time dateTime={report.publishedAt}>{report.publishedAt}</time>}
      <span>{minutes} min read</span>
      <Bookmark href={reportPath(report)} />
    </p>}
    {!preview && report.lead && <p className="report-lead">{report.lead}</p>}
    {preview && <p className="notice">This report is in preview. The full text and sources will appear here after editorial review.</p>}
    {report.markdownBody && report.body.length === 0 ? <div className="cms-release-list"><ReportBody markdown={report.markdownBody} /></div> : preview ? (
      <section className="preview-outline" aria-labelledby="outline-title">
        <h2 id="outline-title">Report outline</h2>
        <ol>{report.body.map(section => <li key={section.heading}>{section.heading}</li>)}</ol>
      </section>
    ) : report.body.map((section, sectionIndex) => <Fragment key={section.heading}>
      <section><h2 id={"section-"+(sectionIndex+1)}>{section.heading}</h2>
        {section.paragraphs.map((block, index) => typeof block === "string"
          ? <p key={index}>{block}</p>
          : <ReportFigure key={index} figure={block} />)}
      </section>
      {sectionIndex === 0 && report.body.length > 1 && <SponsorSlot placement="report" />}
    </Fragment>)}
    {!preview && (!report.markdownBody || report.body.length > 0) && report.sources.length > 0 && <section aria-labelledby="sources"><h2 id="sources">Sources</h2><ol>{report.sources.map(source =>
      <li key={source.url}><a href={source.url}>{source.title}</a></li>)}</ol></section>}
    {!preview && markdown && <SponsorSlot placement="report" />}
    {!preview && Object.entries(report.channels).map(([channel,url]) => <a key={channel} href={url}>{channel}</a>)}
    {report.slug === "ai-agents-bank-run" && <aside className="related-issue">
      <span>From the newsletter</span>
      <Link href="/newsletter#sample-issue">Who can stop an AI payment? <span aria-hidden="true">→</span></Link>
    </aside>}
    {!preview && <aside className="related-issue">
      <span>FWD Newsletter</span>
      <Link href={newsletterSignupAction() ? "/newsletter#subscribe" : "/newsletter"}>
        {newsletterSignupAction() ? "Subscribe to FWD" : "Explore the newsletter"} <span aria-hidden="true">→</span>
      </Link>
    </aside>}
    {!preview && (previous || next) && <nav aria-label="Adjacent reports" className="adjacent">
      {previous && <Link rel="prev" href={reportPath(previous)}><span>← Previous report</span>{previous.title}</Link>}
      {next && <Link rel="next" href={reportPath(next)}><span>Next report →</span>{next.title}</Link>}
    </nav>}
  </article>
    {!preview && related.length > 0 && <aside className="reading-context" aria-label="Related coverage">
      <strong>Related reports</strong>
      {related.map(item=><Link key={item.slug} href={reportPath(item)}>
        <span>{item.category} · {readingMinutes(item)} min read</span>{item.title}
      </Link>)}
      <strong>Explore FWD</strong>
      <Link href="/signals">AI Signals ↗</Link>
      <Link href="/markets">AI Markets ↗</Link>
    </aside>}
    <Link className="return-link" href="/reports"><span className="back-arrow" aria-hidden="true">←</span> All reports</Link>
  </main>
}

export function generateStaticParams() { return reports.map(({ slug }) => ({ slug })) }
