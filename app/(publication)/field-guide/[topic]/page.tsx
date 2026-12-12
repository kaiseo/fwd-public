import { Follow } from "../../watchlist/controls"
import { Breadcrumbs } from "../../breadcrumbs"

import { notFound } from "next/navigation"
import { topics } from "@/lib/editorial/field-guide"
import { siteOrigin } from "@/lib/editorial/reports"

import { GuideIndex } from "../guide-index"

type Props = { params: Promise<{ topic: string }> }
async function getTopic({ params }: Props) {
  const { topic } = await params
  return topics.find(item => item.slug === topic) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const topic = await getTopic(props)
  return { metadataBase: siteOrigin, title: topic.title + " field guide | FWD", description: topic.summary, alternates: { canonical: "/field-guide/" + topic.slug } }
}
export default async function TopicPage(props: Props) {
  const topic = await getTopic(props)
  return <main id="content" className="guide-browser guide-topic"><Breadcrumbs steps={[["Field Guide","/field-guide"],[topic.title,"/field-guide/"+topic.slug]]} />
    <div className="guide-heading">
      <h1>{topic.title}</h1>
      <Follow id={topic.slug} label={topic.title}/>
    </div>
    <p>{topic.summary}</p>
    <GuideIndex entries={topic.guides.map(guide => ({ ...guide, href: "/field-guide/" + topic.slug + "/" + guide.slug }))} />
  </main>
}

export function generateStaticParams() { return topics.map(({ slug }) => ({ topic: slug })) }
