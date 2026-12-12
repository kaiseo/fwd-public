import { email, metadataFor } from "../directory"
import Link from "next/link"

const intro = "Send FWD a tip, flag a correction or ask about a partnership."
export const metadata = metadataFor("/contact","Contact",intro)
export default function Contact() {
  return <main id="content" className="article">
    <h1>Contact FWD</h1><p className="subtitle about-intro">{intro}</p>
    <a className="return-link" href={"mailto:"+email}>{email} <span aria-hidden="true">↗</span></a>
    <section><h2>Tips and sources</h2><p>Tell us what changed, who it affects and where we can check the evidence. Please leave confidential documents and personal data out of your first email.</p></section>
    <section><h2>Corrections</h2><p>Include the article URL, the passage in question and a source we can check. <a href={"mailto:"+email+"?subject=FWD%20correction"}>Request a correction ↗</a></p></section>
    <section><h2>Partnerships</h2><p>For placements and campaign inquiries, see <Link href="/advertise">Advertise with FWD</Link>.</p></section>
  </main>
}
