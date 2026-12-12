import { companies, companyPath } from "@/lib/editorial/companies"

import { destinations as newPages } from "@/lib/editorial/intelligence-data"
import Link from "next/link"
import { publishedReports, reportPath, siteOrigin } from "@/lib/editorial/reports"
import { topics } from "@/lib/editorial/field-guide"
import { adoptionDate } from "@/lib/editorial/ai-adoption"

export const email = "kai@klaps.io"
export const issues: {title:string; href:string; date:string; summary:string}[] = []

export function metadataFor(path:string, title:string, description:string) {
  return { metadataBase:siteOrigin, title:title+" | FWD", description, alternates:{canonical:path} }
}

export type Entry = { title:string; href:string; summary:string; section:string; date?:string }

export const entries: Entry[] = [
  ...publishedReports().map(report => ({
    href:reportPath(report), title:report.title, summary:report.summary, section:"Reports · "+report.category, date:report.publishedAt,
  })),
  ...topics.flatMap(topic => topic.guides.map(({slug,title,summary}) => ({
    href:"/field-guide/"+topic.slug+"/"+slug, title, summary, section:"Field guide · "+topic.title,
  }))),
  {href:"/intelligence", title:"Intelligence", summary:"Explore AI signals, markets, companies, adoption, benchmarks, funding and regulation.", section:"Intelligence"},
  {href:"/signals", title:"AI Signals", summary:"Evidence and practical questions from published reports.", section:"Intelligence"},
  {href:"/timeline", title:"AI Timeline", summary:"Policy milestones, speeches and supervisory expectations.", section:"Intelligence"},
  {href:"/companies", title:"Company Tracker", summary:"Follow nine companies across chips, cloud and enterprise software.", section:"Intelligence"},
  {href:"/data", title:"AI Tracker", summary:"Business adoption and market data.", section:"Data"},
  {href:"/markets", title:"AI Markets", summary:"Stock prices and charts for nine AI suppliers.", section:"Data"},
  {href:"/markets/sectors",title:"Sector performance",summary:"Compare price changes for chips, cloud and enterprise software.",section:"Data"},
  {href:"/markets/fwd-index",title:"FWD AI Index",summary:"Nine AI suppliers compared with the Nasdaq-100.",section:"Data"},
  {href:"/data/ai-adoption", title:"AI adoption", summary:"U.S. employers using AI by industry. Date reflects the end of the survey period.", section:"Data", date:adoptionDate},
  {href:"/companies/compare",title:"Compare companies",summary:"Share prices, spending and earnings.",section:"Intelligence"},
  ...companies.map(([symbol,name,sector,summary])=>({href:companyPath(symbol),title:name+" ("+symbol+")",section:"Companies · "+sector,summary})),
  ...newPages.map(({href,label,summary})=>({href,title:label,summary,section:"Intelligence"})),
  ...issues.map(issue => ({...issue, section:"Newsletter"})),
]

export function Directory({title, intro, children, breadcrumb}:{breadcrumb?:React.ReactNode; title:string; intro:string; children:React.ReactNode}) {
  return <main id="content" className="directory">{breadcrumb}<h1>{title}</h1><p>{intro}</p>{children}</main>
}

export function Info({title, intro, children}:{title:string; intro:string; children:React.ReactNode}) {
  return <main id="content" className="article"><h1>{title}</h1><p className="subtitle about-intro">{intro}</p>
    {children}
    <Link className="return-link" href="/contact">Contact FWD <span aria-hidden="true">→</span></Link>
  </main>
}
