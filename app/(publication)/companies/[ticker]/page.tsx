import { entries } from "../../directory"
import Link from "next/link"
import { notFound } from "next/navigation"
import { companies, companyPath, questions } from "@/lib/editorial/companies"
import { coverage } from "@/lib/editorial/coverage"
import { Breadcrumbs } from "../../breadcrumbs"
import { metadataFor } from "../../directory"
import { Follow } from "../../watchlist/controls"
import { PriceChart } from "./price-chart"

type Props = { params: Promise<{ticker:string}> }
export function generateStaticParams(){
  return companies.map(([symbol])=>({ticker:symbol.toLowerCase()}))
}
async function lookup({params}:Props){
  const {ticker}=await params
  return companies.find(([symbol])=>symbol.toLowerCase()===ticker) ?? notFound()
}
export async function generateMetadata(props:Props){
  const [symbol,name,,summary]=await lookup(props)
  return metadataFor(companyPath(symbol),name+" ("+symbol+")",summary+" Price chart, earnings question and FWD coverage.")
}
export default async function Company(props:Props){
  const [symbol,name,sector,summary]=await lookup(props)
  const guidePath = sector==="Chips" ? "/field-guide/infrastructure/peak-demand"
    : sector==="Cloud" ? "/field-guide/infrastructure/fallback-service" : "/field-guide/business/pilot-decisions"
  const guide = entries.find(item=>item.href===guidePath)
  const mentions=coverage.filter(item=>item.symbols.some(id=>id===symbol))
  return <main id="content" className="data-hub company-profile">
    <Breadcrumbs steps={[["Intelligence","/intelligence"],["Companies","/companies"]]} current={[name,companyPath(symbol)]}/>
    <div className="hub-title"><h1>{name}</h1><Follow id={symbol} label={symbol}/></div>
    <p>NASDAQ · {symbol} · {sector}</p>
    <nav aria-label="Switch company" className="company-tabs">
      {companies.map(([id,label])=><Link key={id} href={companyPath(id)} title={label} aria-current={id===symbol?"page":undefined}>{id}</Link>)}
    </nav>
    <div className="market-board">
      <section>
        <div className="latest-heading"><h2>Share price</h2><Link href="/markets">All markets →</Link></div>
        <PriceChart key={symbol} symbol={symbol}/>
        <p>USD · <a href={"https://www.tradingview.com/symbols/NASDAQ-"+symbol+"/"}>TradingView ↗</a> · Quotes may be delayed</p>
      </section>
      <section>
        <h2>Business focus</h2><p>{summary}</p>
        <div className="company-question"><strong>Next earnings call</strong>{questions[symbol]}</div>
        <div className="latest-heading"><h2>FWD mentions</h2><Link href="/watchlist">My watchlist →</Link></div>
        {!mentions.length && <p>No published reports mention {name} yet.</p>}
        {mentions.map(item=><Link className="hub-story" key={item.href} href={item.href}><span>{item.date}</span><strong>{item.title}</strong></Link>)}
        {!mentions.length && guide && <Link className="hub-story" href={guide.href}>
          <span>{guide.section}</span><strong>{guide.title}</strong>
        </Link>}
        <Link className="watch-link" href="/companies/compare">Compare companies →</Link>
      </section>
    </div>
  </main>
}
