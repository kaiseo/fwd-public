import {Directory,metadataFor} from "../directory"
import {IntelligenceNav} from "../intelligence"
import {Ledger} from "../intelligence-ledger"
import {regulation} from "@/lib/editorial/intelligence-data"

const intro = "Selected AI policy milestones by jurisdiction, with links to the issuing authorities."
export const metadata = metadataFor("/regulation","AI Regulation",intro)
export default function Page(){
  return <Directory title="AI Regulation" intro={intro}>
    <IntelligenceNav active="/regulation" />
    <Ledger items={regulation} filter="Jurisdiction" />
    <p>This historical selection does not cover every deadline or exemption. Check the linked authority for current requirements.</p>
  </Directory>
}
