import {LibraryNav} from "../library-nav"
import {History} from "./history"
import {entries, metadataFor} from "../directory"
import {SavedList} from "./bookmarks"

const intro = "Saved in this browser, newest saves first."
export const metadata = {...metadataFor("/saved","Saved reports",intro),robots:{index:false}}
export default function Saved(){
  const reports=entries.filter(entry=>entry.href.startsWith("/reports/"))
  return <main id="content" className="directory library-page">
    <LibraryNav active="/saved" />
    <h1>Saved reports</h1><p>{intro}</p>
    <SavedList reports={reports} />
    <History reports={reports} />
  </main>
}
