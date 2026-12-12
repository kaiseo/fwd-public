"use client"

import {useState} from "react"
import Link from "next/link"
import {companies,companyPath} from "@/lib/editorial/companies"
import latest from "@/lib/editorial/latest-comparison.json"

const groups=[...new Set(companies.map(company=>company[2]))]
const pct=(n:number)=>(n>0?"+":"")+n.toFixed(n!==0 && Math.abs(n)<0.05?2:1)+"%"
const tone=(n:number)=>n>=0?"gain":"loss"
export function Sectors(){
  const [months,setMonths]=useState(12)
  const dates=latest.dates.slice(-months-1)
  const sectors=groups.map(group=>{
    const members=companies.filter(company=>company[2]===group).map(([symbol,name])=>{
      const series=latest.stocks[symbol].closes.slice(-months-1)
      const returns=series.map(price=>100*(price/series[0]-1))
      return {symbol,name,returns,change:returns[months]}
    }).sort((a,b)=>b.change-a.change)
    const trend=dates.map((_,i)=>members.reduce((sum,m)=>sum+m.returns[i],0)/members.length)
    return {group,members,trend,change:trend[months]}
  }).sort((a,b)=>b.change-a.change)
  const scale=Math.max(1,...sectors.flatMap(sector=>sector.trend.map(Math.abs)))
  return <>
    <div className="sector-period">
      <div className="periods" role="group" aria-label="Time range">
        {[1,3,6,12].map(n=><button key={n} aria-pressed={months===n} onClick={()=>setMonths(n)}>{n}M</button>)}
      </div>
      <span>{dates[0]} – {dates[months]}</span>
    </div>
    <div className="sector-grid" aria-live="polite">
      {sectors.map(({group,members,trend,change})=><section key={group}>
        <h2>{group}</h2>
        <strong className={tone(change)}>{pct(change)}</strong>
        <svg viewBox="0 0 300 108" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 54H300" stroke="#535967" strokeDasharray="4 4"/>
          <polyline fill="none" stroke="#88a4ff" strokeWidth="2.5" vectorEffect="non-scaling-stroke"
            points={trend.map((v,i)=>[300*i/months,54-50*v/scale].join(",")).join(" ")}/>
        </svg>
        {members.map(({symbol,name,change})=><Link key={symbol} href={companyPath(symbol)}>
          <b>{symbol}</b><span>{name}</span><em className={tone(change)}>{pct(change)}</em>
        </Link>)}
      </section>)}
    </div>
    <div className="sector-foot">
      <Link className="watch-link" href="/companies/compare">Compare two companies →</Link>
      <p>Each line tracks the average price change of three stocks from the first date shown. The dashed line marks zero. All charts use the same scale.</p>
      <p>FWD’s selection covers a sample of each sector. Returns exclude dividends. Prices use Yahoo Finance month-end closes in USD.</p>
    </div>
  </>
}
