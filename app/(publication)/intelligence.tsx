import { destinations as newPages } from "@/lib/editorial/intelligence-data"
import Link from "next/link"
import { publishedReports, reportPath, type Report } from "@/lib/editorial/reports"

const tabs = [
  ["/intelligence","Overview"], ["/latest","Latest"], ["/signals","Signals"], ["/companies","Companies"], ["/timeline","Timeline"],
  ...newPages.map(({href,label})=>[href,label.slice(3)]),
]

export function IntelligenceNav({active}:{active:string}) {
  return <nav className="intel-tabs" aria-label="Intelligence">
    {tabs.map(([href,label]) => <Link key={href} href={href} aria-current={active===href?"page":undefined}>{label}</Link>)}
  </nav>
}

export const bySlug = new Map(publishedReports().map(report => [report.slug, report]))

export function Evidence({report}:{report:Report}) {
  return <div className="intel-links">
    <Link href={reportPath(report)}>Read report →</Link>
    {report.sources.map((source,index) => <a key={source.url} href={source.url} aria-label={source.title}>
      Source{report.sources.length > 1 ? " "+(index+1) : ""} ↗
    </a>)}
  </div>
}
