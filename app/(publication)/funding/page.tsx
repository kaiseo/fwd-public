import {Directory,metadataFor} from "../directory"
import {IntelligenceNav} from "../intelligence"
import {Ledger} from "../intelligence-ledger"
import {funding} from "@/lib/editorial/intelligence-data"

const intro = "Selected funding rounds and acquisitions in AI and cloud security. Values are in US dollars."
export const metadata = metadataFor("/funding","AI Funding",intro)
export default function Page(){
  return <Directory title="AI Funding" intro={intro}>
    <IntelligenceNav active="/funding" />
    <Ledger items={funding} filter="Transaction type" />
    <p>Round sizes, company valuations and acquisition prices measure different things. Each figure reflects the linked announcement.</p>
  </Directory>
}
