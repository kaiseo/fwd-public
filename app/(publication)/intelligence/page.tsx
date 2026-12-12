import { Dashboard } from "./dashboard"
import { items } from "../watchlist/items"
import Link from "next/link"
import { adoption, adoptionDate, adoptionDateLabel } from "@/lib/editorial/ai-adoption"
import { companies } from "@/lib/editorial/companies"
import { models, funding, regulation } from "@/lib/editorial/intelligence-data"
import { publishedReports, reportPath } from "@/lib/editorial/reports"
import { metadataFor } from "../directory"

const intro = "Follow AI adoption, markets and policy through FWD reporting and data."
export const metadata = metadataFor("/intelligence","Intelligence",intro)

const tools = [
  ["/markets","Markets","Quotes and daily moves for "+companies.length+" AI stocks","M3 18l6-7 4 3 8-10M15 4h6v6"],
  ["/companies","Companies","Follow suppliers by sector","M3 21V5h11v16M14 11h7v10H3M7 9h3m-3 4h3m-3 4h3"],
  ["/benchmarks","Benchmarks","Compare scores and token costs for "+models.length+" models","M4 20V12m8 8V4m8 16V8"],
  ["/regulation","Regulation","Policy milestones across "+new Set(regulation.map(item=>item.group)).size+" jurisdictions","M3 9l9-6 9 6H3zm3 3v6m6-6v6m6-6v6M3 21h18"],
  ["/funding","Funding","Explore "+funding.length+" selected deals and valuations","M12 3v18m5-14h-7a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6H6"],
  ["/timeline","Timeline","Policy events and publication dates","M12 6v6l4 2M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0"],
]

export default function IntelligencePage(){
  const reports=publishedReports().slice(0,3)
  return <main id="content" className="data-hub intelligence-hub">
    <div className="hub-title"><h1>Intelligence</h1></div>
    <p>{intro}</p>
    <div className="intel-links"><Link className="watch-link" href="/markets/fwd-index">FWD AI Index →</Link><Link className="watch-link" href="/markets/sectors">Sector performance →</Link></div>
    <Dashboard items={items.map(({title,href,topic,section,symbols})=>({title,href,topic,section,symbols}))}>
    <div className="market-board">
      <section id="recent-signals">
        <div className="latest-heading"><h2>Latest signals</h2><Link href="/signals">All signals ↗</Link></div>
        {reports.map(report=><Link className="hub-story" key={report.slug} href={reportPath(report)}>
          <span>{report.category}<time dateTime={report.publishedAt}>{report.publishedAt}</time></span>
          <strong>{report.title}</strong>
        </Link>)}
      </section>
      <section id="adoption">
        <div className="latest-heading"><h2>AI adoption</h2><Link href="/data">AI Tracker ↗</Link></div>
        <p>U.S. employers reporting AI use in the previous two weeks.</p>
        <ul className="adoption-readings">
          {adoption.map(({id,label,rate})=><li key={id}>
            <Link href={"/data/ai-adoption#"+id}>
              <span>{label}</span><strong>{rate.toFixed(1)}%</strong>
              <div className="score-track" aria-hidden="true"><div style={{width:rate+"%"}} /></div>
            </Link>
          </li>)}
        </ul>
        <p>Census BTOS · <time dateTime={adoptionDate}>{adoptionDateLabel}</time></p>
      </section>
    </div>
    </Dashboard>
    <h2 className="hub-explore">Explore intelligence</h2>
    <nav className="hub-tools" aria-label="Intelligence dashboards">
      {tools.map(([href,title,summary,path])=><Link key={href} href={href}>
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>
        <strong>{title}</strong><span aria-hidden="true">↗</span>
        <small>{summary}</small>
      </Link>)}
    </nav>
  </main>
}
