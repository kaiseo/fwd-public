import type { Metadata } from "next"
import Link from "next/link"
import { adoption, adoptionDate, adoptionDateLabel } from "@/lib/editorial/ai-adoption"
import { siteOrigin } from "@/lib/editorial/reports"
import { MarketsTape } from "../ai-data-tape"
import { SponsorSlot } from "../sponsor-slot"

const description = "Track how U.S. businesses use AI and follow the companies supplying AI infrastructure and software."

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: "AI Tracker | FWD",
  description,
  alternates: { canonical: "/data" },
}

export default function DataPage() {
  return <main id="content" className="data-hub">
    <div className="hub-title"><h1>AI Tracker</h1><Link href="/watchlist">My watchlist →</Link></div>
    <p>{description}</p>
    <div className="market-board">
      <section id="adoption" aria-labelledby="tracker-adoption">
        <div className="latest-heading">
          <h2 id="tracker-adoption">AI adoption</h2>
          <Link href="/data/ai-adoption">Survey details ↗</Link>
        </div>
        <p>U.S. employers reporting AI use in the previous two weeks.</p>
        <ul className="adoption-readings">
          {adoption.map(({id,label,rate})=><li key={id}>
            <Link href={`/data/ai-adoption#${id}`}>
              <span>{label}</span><strong>{rate.toFixed(1)}%</strong>
              <div className="score-track" aria-hidden="true"><div style={{width:rate+"%"}} /></div>
            </Link>
          </li>)}
        </ul>
        <p>Census BTOS · <time dateTime={adoptionDate}>{adoptionDateLabel}</time></p>
      </section>
      <section id="markets" className="tracker-markets" aria-labelledby="tracker-markets">
        <div className="latest-heading">
          <h2 id="tracker-markets">AI Markets</h2>
          <Link href="/markets">All markets ↗</Link>
        </div>
        <MarketsTape watchlist charts vertical />
        <p>USD · TradingView quotes may be delayed.</p>
      </section>
    </div>
    <SponsorSlot placement="tracker" />
  </main>
}
