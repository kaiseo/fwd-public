import { IntelligenceNav } from "../intelligence"
import { Directory, entries, metadataFor } from "../directory"
import { Feed } from "./feed"
import { SponsorSlot } from "../sponsor-slot"

const intro = "Reports, briefings and data releases, newest first."
export const metadata = metadataFor("/latest","Latest",intro)
export default function Latest() {
  const items = entries.filter(item => item.date).sort((a,b) => b.date!.localeCompare(a.date!))
  return <Directory title="Latest" intro={intro}>
    <IntelligenceNav active="/latest" />
    <Feed items={items}><SponsorSlot placement="latest" /></Feed>
  </Directory>
}
