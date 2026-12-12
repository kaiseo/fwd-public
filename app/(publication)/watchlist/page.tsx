import {LibraryNav} from "../library-nav"
import {items} from "./items"
import {topics} from "@/lib/editorial/field-guide"
import {metadataFor} from "../directory"
import {PersonalList} from "./controls"

const intro="Follow companies for quotes and topics for reading. Choices stay in this browser."
export const metadata={...metadataFor("/watchlist","My watchlist",intro),robots:{index:false}}
export default function WatchlistPage(){
  return <main id="content" className="directory watch-page library-page">
    <LibraryNav active="/watchlist" />
    <h1>My watchlist</h1><p>{intro}</p>
    <PersonalList topics={topics.map(({slug,title})=>({slug,title}))} items={items}/>
  </main>
}
