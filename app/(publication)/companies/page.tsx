import { coverage } from "@/lib/editorial/coverage"
import { Directory, metadataFor } from "../directory"
import { IntelligenceNav } from "../intelligence"
import { Watchlist } from "./watchlist"

const intro = "Follow nine AI suppliers by sector. Select a company for its market chart and a question to track in the next earnings release."
export const metadata = metadataFor("/companies","Company Tracker",intro)
export default function Companies() {
  return <Directory title="Company Tracker" intro={intro}>
    <IntelligenceNav active="/companies" />
    <Watchlist coverage={coverage} />
  </Directory>
}
