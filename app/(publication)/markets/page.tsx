import Link from "next/link"
import { metadataFor } from "../directory"
import { SponsorSlot } from "../sponsor-slot"
import { MarketBoard } from "./board"

const intro = "Follow nine companies across chips, cloud infrastructure and enterprise software."
export const metadata = metadataFor("/markets","AI Markets",intro)
export default function Markets() {
  return <main id="content" className="data-hub">
    <div className="hub-title"><h1>AI Markets</h1><Link href="/watchlist">My watchlist →</Link></div>
    <p>{intro}</p>
    <div className="intel-links"><Link className="watch-link" href="/markets/fwd-index">FWD AI Index →</Link><Link className="watch-link" href="/markets/sectors">Sector performance →</Link></div>
    <MarketBoard />
    <SponsorSlot placement="markets" />
  </main>
}
