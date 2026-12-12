import { Follow } from "../../../watchlist/controls"
import { topics } from "@/lib/editorial/field-guide"
import { notFound } from "next/navigation"
import { categories, categoryPath, categorySlug } from "@/lib/editorial/categories"
import { Breadcrumbs, CategoryNav } from "../../../breadcrumbs"
import { metadataFor } from "../../../directory"
import { ReportCollection } from "../../../report-collection"
import { SponsorSlot } from "../../../sponsor-slot"

type Props = {params:Promise<{category:string}>}
export function generateStaticParams() {
  return categories.map(name=>({category:categorySlug(name)}))
}
async function categoryName({params}:Props) {
  const {category} = await params
  return categories.find(name=>categorySlug(name)===category) ?? notFound()
}
export async function generateMetadata(props:Props) {
  const name = await categoryName(props)
  return metadataFor(categoryPath(name),name+" reports","Browse FWD’s published reports on "+name+".")
}
export default async function CategoryPage(props:Props) {
  const name = await categoryName(props)
  const topic=topics.find(t=>t.title===name.replace(/^AI & /,""))
  return <main id="content" className="category-archive">
    <Breadcrumbs steps={[["Reports","/reports"],[name,categoryPath(name)]]} />
    <h1 className="collection-title">{name} reports</h1>
    {topic && <Follow id={topic.slug} label={topic.title}/>}
    <CategoryNav active={name} />
    <ReportCollection category={name} archiveHeading="Published reports" />
    <SponsorSlot placement="archive" />
  </main>
}
