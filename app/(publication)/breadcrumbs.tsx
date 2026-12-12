import Link from "next/link"
import { publicationUrl } from "@/lib/editorial/discovery"
import { categories, categoryPath } from "@/lib/editorial/categories"
import { StructuredData } from "./structured-data"

type Step = [label:string, path:string]
export function Breadcrumbs({steps, current}: {steps:Step[]; current?:Step}) {
  const trail = current ? [...steps,current] : steps
  return <>
    <nav aria-label="Breadcrumb" className="crumbs">
      {steps.map(([label,path],index) => <span key={path}>
        {index > 0 && <span aria-hidden="true">/</span>}
        {!current && index === steps.length-1 ? <span aria-current="page">{label}</span> : <Link href={path}>{label}</Link>}
      </span>)}
    </nav>
    <StructuredData data={{"@context":"https://schema.org","@type":"BreadcrumbList",
      itemListElement:trail.map(([name,path],index)=>({"@type":"ListItem",position:index+1,name,item:publicationUrl(path)}))}} />
  </>
}

export function CategoryNav({active}:{active?:string}) {
  return <nav className="intel-tabs" aria-label="Report categories">
    <Link href="/reports" aria-current={!active?"page":undefined}>All</Link>
    {categories.map(name => <Link key={name} href={categoryPath(name)} aria-current={active===name?"page":undefined}>{name}</Link>)}
  </nav>
}

export function CategoryLink({name}:{name:string}) {
  return categories.includes(name) ? <Link className="topic-link" href={categoryPath(name)}>{name}</Link> : <>{name}</>
}
