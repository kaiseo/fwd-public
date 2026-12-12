import { email, Info, metadataFor } from "../directory"
const intro = "Reach founders, operators and product leaders deciding where AI fits in their businesses."
export const metadata = metadataFor("/advertise","Advertise",intro)
export default function Advertise() {
  return <Info title="Advertise with FWD" intro={intro}>
    <section><h2>Where your message can appear</h2><p>Ask about a placement below the homepage feature, alongside a report, or on our data and Field Guide pages. On smaller screens, report placements move into the reading flow.</p></section>
    <section><h2>Editorial independence</h2><p>Sponsored placements carry a label. Buying space gives sponsors no role in selecting stories, reviewing drafts or deciding conclusions.</p></section>
    <section><h2>Plan a campaign</h2><p>Send your target audience, preferred dates, budget and destination URL to <a href={"mailto:"+email+"?subject=FWD%20sponsorship"}>{email}</a> for availability and pricing.</p></section>
  </Info>
}
