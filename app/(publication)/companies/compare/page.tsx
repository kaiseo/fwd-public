import { Breadcrumbs } from "../../breadcrumbs"
import { metadataFor } from "../../directory"
import { Compare } from "./compare"

export const metadata=metadataFor("/companies/compare","Compare companies","Compare share prices, AI businesses, capital spending and net income for nine companies.")
export default function ComparePage(){
  return <main className="data-hub comparison" id="content">
    <Breadcrumbs steps={[["Intelligence","/intelligence"],["Companies","/companies"]]} current={["Compare","/companies/compare"]}/>
    <div className="hub-title"><h1>Compare companies</h1></div>
    <p>Month-end prices · Annual filings · USD</p>
    <Compare/>
  </main>
}
