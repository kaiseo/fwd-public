import { Breadcrumbs } from "../../breadcrumbs"
import { metadataFor } from "../../directory"
import { Sectors } from "./sectors"

export const metadata=metadataFor("/markets/sectors","Sector performance","Compare month-end share price changes across nine AI suppliers.")
export default function SectorPage(){
  return <main className="data-hub sector-page" id="content">
    <Breadcrumbs steps={[["Intelligence","/intelligence"],["AI Markets","/markets"]]} current={["Sector performance","/markets/sectors"]}/>
    <div className="hub-title"><h1>Sector performance</h1></div>
    <p>Equal-weight price changes across nine AI suppliers.</p>
    <Sectors/>
  </main>
}
