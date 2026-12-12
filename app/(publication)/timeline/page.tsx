import { Directory, metadataFor } from "../directory"
import { Evidence, IntelligenceNav, bySlug } from "../intelligence"

const intro = "Explore selected policy milestones by event date or browse FWD reporting by publication date."
export const metadata = metadataFor("/timeline","AI Timeline",intro)

const milestones = [
  ["2026-11-16","US · Speech","The Fed discusses bank runs","Michael Barr describes how agents acting on the same signal could accelerate deposit withdrawals. His example is hypothetical.","ai-agents-bank-run"],
  ["2026-11-19","Singapore · Keynote","MAS outlines a customer-agent protocol","MAS says it will facilitate work on exchanging trusted information about agents. The keynote leaves the implementation date open.","mas-customer-agent-protocol"],
  ["2027-10-07","Singapore · Guidelines","First phase takes effect","MAS expects financial institutions to meet the expectations in sections 3 and 4 from this date.","mas-ai-risk-guidelines"],
  ["2028-10-07","Singapore · Guidelines","Second phase target","MAS expects institutions to meet the expectations in sections 5 and 6 by this date.","mas-ai-risk-guidelines"],
]

export default function Timeline() {
  return <Directory title="AI Timeline" intro={intro}>
    <IntelligenceNav active="/timeline" />
    <h2 className="timeline-label">Policy milestones · Event date</h2>
    {milestones.map(([date,label,title,detail,slug]) => {
      const report = bySlug.get(slug)
      if (!report || report.deskRevision !== 1) return null
      return <details className="intel-event" key={date}>
        <summary><time dateTime={date}>{date}</time><span>{title}</span></summary>
        <div><span className="intel-label">{label}</span><p>{detail}</p><Evidence report={report} /></div>
      </details>
    })}
    <h2 className="timeline-label">FWD reporting · Publication date</h2>
    {Array.from(bySlug.values()).map(report=>report.publishedAt &&
      <details className="intel-event" key={report.slug}>
        <summary><time dateTime={report.publishedAt}>{report.publishedAt}</time><span>{report.title}</span></summary>
        <div><span className="intel-label">{report.category}</span><p>{report.summary}</p><Evidence report={report}/></div>
      </details>)}
  </Directory>
}
