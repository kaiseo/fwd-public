import { Directory, metadataFor } from "../directory"
import { Evidence, IntelligenceNav, bySlug } from "../intelligence"

const intro = "Findings from published FWD reports, with links to the original evidence."
export const metadata = metadataFor("/signals","AI Signals",intro)

const questions: Record<string,string> = {
  "mas-customer-agent-protocol":"How would your service verify who an agent represents and what it can do?",
  "mas-ai-risk-guidelines":"Which teams own the first phase of implementation?",
  "ai-work-pilot-scorecard":"How much time does the team spend checking and correcting each completed task?",
  "ai-suggestion-retention":"Which edits do users make between accepting a suggestion and sending it?",
  "ai-support-resolution":"Do experienced agents and new hires see the same change in resolution rates?",
  "ai-agents-bank-run":"Can a customer revoke a queued transfer before settlement?",
}

export default function Signals() {
  return <Directory title="AI Signals" intro={intro}>
    <IntelligenceNav active="/signals" />
    {Array.from(bySlug.values()).map(report => <article className="intel-row" key={report.slug}>
      <div className="intel-label">{report.category}<time dateTime={report.publishedAt}>{report.publishedAt}</time></div>
      <div><h2>{report.title}</h2><p>{report.summary}</p>
        {questions[report.slug] && report.deskRevision===1 && <p className="intel-question">{questions[report.slug]}</p>}
        <Evidence report={report} />
      </div>
    </article>)}
  </Directory>
}
