import { Suspense } from "react"
import { Directory, entries, metadataFor } from "../directory"
import { SearchResults } from "./search-results"

const intro = "Find reports, field guides and data by topic or keyword."
export const metadata = metadataFor("/search","Search",intro)
export default function Search() {
  return <Directory title="Search" intro={intro}><Suspense fallback={<p>Loading search…</p>}><SearchResults entries={entries} /></Suspense></Directory>
}
