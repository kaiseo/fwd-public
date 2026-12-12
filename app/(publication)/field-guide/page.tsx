import { topics } from "@/lib/editorial/field-guide"
import { siteOrigin } from "@/lib/editorial/reports"
import { Browse } from "./browse"
import { SponsorSlot } from "../sponsor-slot"


const description = "Choose a coverage area to explore the decisions teams face when they put AI to work."
export const metadata = { metadataBase: siteOrigin, title: "Field guide | FWD", description, alternates: { canonical: "/field-guide" } }

export default function FieldGuide() {
  const groups=topics.map(({title,slug,summary,guides})=>({title,summary,href:"/field-guide/"+slug,count:guides.length}))
  const guides=topics.flatMap(topic=>topic.guides.map(({title,slug,summary})=>({
    title,summary,topic:topic.title,href:"/field-guide/"+topic.slug+"/"+slug,
  })))
  return <main id="content" className="guide-browser">
    <Browse groups={groups} guides={guides} />
    <SponsorSlot placement="field-guide" />
  </main>
}
