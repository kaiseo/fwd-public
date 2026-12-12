import Link from "next/link"
import { Breadcrumbs } from "../../breadcrumbs"
import { metadataFor } from "../../directory"
import { companies, companyPath } from "@/lib/editorial/companies"
import { IndexChart } from "./chart"

export const metadata=metadataFor("/markets/fwd-index","FWD AI Index","Track nine AI suppliers against the Nasdaq-100 using equal weights and month-end prices.")
export default function IndexPage(){
  return <main className="data-hub comparison index-page" id="content">
    <Breadcrumbs steps={[["Intelligence","/intelligence"],["AI Markets","/markets"]]} current={["FWD AI Index","/markets/fwd-index"]}/>
    <div className="hub-title"><h1>FWD AI Index</h1><Link href="#method">Methodology ↓</Link></div>
    <p>Nine AI suppliers versus the Nasdaq-100 · Backtested price returns</p>
    <IndexChart/>
    <div className="latest-heading"><h2>Constituents</h2><Link href="/markets/sectors">Sectors →</Link></div>
    <div className="index-members">{[...new Set(companies.map(c=>c[2]))].map(group=><section key={group}>
      <h3>{group}</h3>
      {companies.filter(c=>c[2]===group).map(([symbol,name])=><Link key={symbol} href={companyPath(symbol)}>{name} <span>{symbol} ↗</span></Link>)}
    </section>)}</div>
    <section id="method">
      <h2>Methodology</h2>
      <p>FWD selected three companies in each of three sectors. Applying today’s selection to earlier prices introduces selection and survivorship bias. This small sample cannot represent the whole AI market.</p>
      <p>The index starts at 100 on November 28, 2025. Each month, we average the nine percentage price changes and compound that return into the previous level. Each company starts every month at one-ninth weight. The sector dashboard instead holds weights from the start of each selected period.</p>
      <p>Both lines show percentage change from the first date in view. The gap is FWD’s return minus the Nasdaq-100 return, in percentage points. Dividends, fees and trading costs are excluded.</p>
      <p>We use USD closing prices from <a href="https://finance.yahoo.com/quote/%5ENDX/history/">Yahoo Finance</a> and the <a href="https://indexes.nasdaqomx.com/Index/overview/NDX">Nasdaq-100 price index (NDX)</a>. Builds refresh completed months. If dates disagree or data is missing, the saved snapshot stays in use.</p>
    </section>
  </main>
}
