import { Breadcrumbs } from "../../breadcrumbs"
import Link from "next/link"
import { adoption, adoptionDate, adoptionDateLabel, adoptionSource } from "@/lib/editorial/ai-adoption"
import { siteOrigin } from "@/lib/editorial/reports"
import { GuideHeading } from "../../reader-guides"
import { SponsorSlot } from "../../sponsor-slot"

const description = "The share of U.S. employer businesses that reported using AI in the past two weeks, with comparisons for two sectors."

export const metadata = {
  metadataBase: siteOrigin,
  title: "U.S. business AI use | FWD",
  description,
  alternates: { canonical: "/data/ai-adoption" },
}

export default function AiAdoptionPage() {
  const [national] = adoption
  return <main id="content" className="article adoption-detail">
    <Breadcrumbs steps={[["AI Tracker","/data"],["AI Adoption","/data/ai-adoption"]]} />
    <GuideHeading title="U.S. business AI use" description={description} />
    <p>During <time dateTime={adoptionDate}>{adoptionDateLabel}</time>, {national.rate.toFixed(1)}% of U.S. employer businesses reported using AI in at least one business function. Released November 19, 2026.</p>
    <section aria-labelledby="adoption-comparison">
      <h2 id="adoption-comparison">Compare AI use</h2>
      <ul className="adoption-comparison">
        {adoption.map(({ id, label, rate }) => (
          <li id={id} key={id} tabIndex={-1}>
            <h3>{label}</h3><strong>{rate.toFixed(1)}%</strong>
            <div className="adoption-bar" aria-hidden="true"><div style={{ width: rate + "%" }} /></div>
            <p>{id === national.id
              ? "National benchmark for U.S. employer businesses."
              : `${(rate - national.rate).toFixed(1)} percentage points above the national benchmark.`}</p>
          </li>
        ))}
      </ul>
    </section>
    <section>
      <h2>About the survey</h2>
      <p>The Census Bureau’s Business Trends and Outlook Survey asks employers about AI use in any business function over the preceding two weeks. The published estimates cover U.S. employer businesses excluding farms.</p>
      <p>The October questionnaire began calling AI “Super Intelligence” and updated the examples of business use. Treat these estimates as a separate snapshot rather than a direct growth comparison with the May release.</p>
      <a className="return-link workbooks" href={adoptionSource}>View Census workbooks <span aria-hidden="true">↗</span></a>
    </section>
    <Link className="return-link" href="/data"><span className="back-arrow" aria-hidden="true">←</span> AI Tracker</Link>
    <SponsorSlot placement="adoption" />
  </main>
}
