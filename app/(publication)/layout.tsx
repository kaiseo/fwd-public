import { AnalyticsPreferences } from "./analytics-preferences"
import { FooterGroup } from "./footer-group"
import { destinations as newPages } from "@/lib/editorial/intelligence-data"
import { newsletterSignupAction } from "@/lib/editorial/newsletter"
import { adSensePublisherId } from "@/lib/editorial/adsense"
import { PublicationNav } from "./publication-nav"
import { FoldWordmark } from "./fold-wordmark"
import { entries } from "./directory"
import { featuredReport, reportPath, socialProfiles } from "@/lib/editorial/reports"
import Link from "next/link"
import type { Metadata } from "next"
import "./publication.css"

export function generateMetadata(): Metadata {
  const publisherId = adSensePublisherId()
  return publisherId ? { other: { "google-adsense-account": publisherId } } : {}
}

export default function PublicationLayout({ children }: { children: React.ReactNode }) {
  const featureUrl = reportPath(featuredReport)
  const channels = Object.entries(socialProfiles)
  return <div lang="en" className="publication"><div className="paper">
    <a className="skip" href="#content">Skip to content</a>
    <header id="page-top" tabIndex={-1}><FoldWordmark />
      <PublicationNav entries={entries} signupsOpen={Boolean(newsletterSignupAction())} />
    </header>
    {children}
    <footer className="publication-footer">
      <div className="footer-signature">
        <FoldWordmark />
        <p>Business, after AI.</p>
        <a href="#page-top">Back to top ↑</a>
      </div>
      <nav aria-label="Footer">
        <FooterGroup title="Publication">
          <Link href="/latest">Latest</Link>
          <Link href="/reports">Reports</Link>
          <Link href={featureUrl}>{featuredReport.status === "preview" ? "Featured preview" : "Featured report"}</Link>
          <Link href="/field-guide">Field guide</Link>
          <Link href="/newsletter">Newsletter</Link>
          <Link href="/newsletter/archive">Newsletter archive</Link>
        </FooterGroup>
        <FooterGroup title="Intelligence">
          <Link href="/intelligence">Overview</Link>
          <Link href="/signals">AI Signals</Link>
          <Link href="/timeline">AI Timeline</Link>
          {newPages.map(({href,label})=><Link href={href} key={href}>{label}</Link>)}
        </FooterGroup>
        <FooterGroup title="Markets">
          <Link href="/markets">AI Markets</Link>
          <Link href="/markets/fwd-index">FWD AI Index</Link>
          <Link href="/markets/sectors">Sector performance</Link>
          <Link href="/companies">Company Tracker</Link>
          <Link href="/companies/compare">Compare companies</Link>
        </FooterGroup>
        <FooterGroup title="Reader tools">
          <Link href="/search">Search</Link>
          <Link href="/watchlist">My watchlist</Link>
          <Link href="/saved">Saved reports</Link>
          <Link href="/data">AI Tracker</Link>
          <Link href="/glossary">Glossary</Link>
        </FooterGroup>
        <FooterGroup title="Company">
          <Link href="/about">About FWD</Link>
          <Link href="/how-we-report">How we report</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/advertise">Advertise</Link>
          {channels.map(([channel,url])=><a key={channel} href={url}>{channel}</a>)}
        </FooterGroup>
      </nav>
      <div className="footer-legal">
        <span>© {new Date().getFullYear()} FWD</span>
        <AnalyticsPreferences />
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </div>
    </footer>

  </div></div>
}
