import { HomeIndex } from "./home-index"
import { FoldWave } from "./fold-wave"
import {HomeWatchlist} from "./watchlist/home-watchlist"
import {items} from "./watchlist/items"
import { CategoryLink } from "./breadcrumbs"
import { AiDataTape } from "./ai-data-tape"
import { FeaturedReport } from "./report-collection"
import { SponsorSlot } from "./sponsor-slot"
import { StructuredData } from "./structured-data"
import { newsletterSignupAction } from "@/lib/editorial/newsletter"
import { publicationDescription, publicationName, publicationSchema, publicationTitle } from "@/lib/editorial/discovery"
import { GuideDirectory } from "./reader-guides"
import type { Metadata } from "next"
import Link from "next/link"
import { featuredReport as feature, publishedReports, reportPath, siteOrigin } from "@/lib/editorial/reports"

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: publicationTitle,
  description: publicationDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", title: publicationTitle, description: publicationDescription,
    siteName: publicationName, url: "/", images: ["/editorial/bank-run.png"],
  },
}

export default function Home() {
  const published = publishedReports().filter(report => report.slug !== feature.slug)
  const signupOpen = Boolean(newsletterSignupAction())
  return <main id="content" className="modern-home">
    <StructuredData data={publicationSchema} />
    <AiDataTape />
    <section className="modern-intro masthead">
      <FoldWave />
      <h1>How AI is changing <span>work and commerce.</span></h1>
      <p>Independent reporting for founders, operators, and product leaders.</p>
      {published[0] && <Link href={reportPath(published[0])}>Read the latest report <span aria-hidden="true">↗</span></Link>}
    </section>
    <HomeIndex />
    <HomeWatchlist items={items.map(({title,href,topic,section,symbols})=>({title,href,topic,section,symbols}))} />
    <div className="front-grid">
    <FeaturedReport />
    {published.length > 0 && <section className="latest-reporting" id="reports" aria-labelledby="latest-reporting-title">
      <div className="latest-heading">
        <h2 id="latest-reporting-title">Latest reporting</h2>
        <Link href="/latest">View feed <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="latest-grid">
        {published.slice(0,5).map((report) => (
          <div className="report-target latest-card" key={report.slug}>
            <div className="latest-meta">
              <span><CategoryLink name={report.category} />{report.status === "preview" ? " / Preview" : ""}</span>
              {report.publishedAt && <time dateTime={report.publishedAt}>{report.publishedAt}</time>}
            </div>
            <h3><Link href={reportPath(report)}>{report.title}</Link></h3>
          </div>
        ))}
      </div>
    </section>}
    </div>
    <SponsorSlot placement="home" />
    <section className="home-newsletter" aria-labelledby="home-newsletter-title">
      <div>
        <h2 id="home-newsletter-title">FWD in your inbox</h2>
        <p>One business decision, the evidence behind it, and a question to take back to your team.</p>
      </div>
      <div className="home-newsletter-links">
        {signupOpen && <Link className="cta" href="/newsletter#subscribe">Subscribe to FWD <span aria-hidden="true">→</span></Link>}
        <Link className="section-destination" href="/newsletter#sample-issue">Read the sample issue <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
    <GuideDirectory />
    <section id="about" className="index-section"><h2>About</h2><div><p>FWD follows the decisions, experiments, and trade-offs that shape how AI is used&nbsp;in the real world.</p><Link className="section-destination" href="/about">About FWD <span aria-hidden="true">→</span></Link></div></section>
  </main>
}
