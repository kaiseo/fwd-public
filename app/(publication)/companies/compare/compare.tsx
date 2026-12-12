"use client"

import Link from "next/link"
import { useState } from "react"
import { companies, companyPath } from "@/lib/editorial/companies"
import latest from "@/lib/editorial/latest-comparison.json"
import { comparison } from "@/lib/editorial/comparison"

type SymbolId = keyof typeof comparison
const money=(value:number)=>value>=1000 ? "$"+(value/1000).toFixed(2)+"B" : "$"+value.toFixed(1)+"M"
const percent=(value:number)=>(value>0?"+":"")+value.toFixed(1)+"%"

export function Compare(){
  const [pair,setPair]=useState<SymbolId[]>(["NVDA","MSFT"])
  const [range,setRange]=useState("12M")
  const [point,setPoint]=useState<number|null>(null)
  const historical=range==="2025"
  const length=historical?12:parseInt(range)
  const dates=historical?["2024-12-31","2025-01-31","2025-02-28","2025-03-31","2025-04-30","2025-05-30","2025-06-30","2025-07-31","2025-08-29","2025-09-30","2025-10-31","2025-11-28","2025-12-31"]:latest.dates.slice(-length-1)
  const month=(index:number)=>new Date(dates[index]).toLocaleDateString("en-US",{month:"short",year:"2-digit",timeZone:"UTC"})
  const rows=pair.map(id=>{
    const [,name,sector,focus]=companies.find(([ticker])=>ticker===id)!
    const data=historical?comparison[id]:latest.stocks[id]
    const closes=data.closes.slice(-length-1)
    const changes=closes.map(price=>100*(price/closes[0]-1))
    return {id,name,sector,focus,...data,closes,changes}
  })
  const values=rows.flatMap(row=>row.changes)
  const step=Math.max(...values)-Math.min(...values)<30?5:20
  const low=Math.floor(Math.min(...values)/step)*step
  const high=Math.max(low+step,Math.ceil(Math.max(...values)/step)*step)
  const y=(v:number)=>100*(high-v)/(high-low)
  return <>
    <div className="pair">{rows.map(({id},i)=><select key={i} aria-label={i?"Second company":"First company"} value={id}
      onChange={event=>setPair(pair.map((value,index)=>index===i?event.target.value as SymbolId:value))}>
      {companies.map(([symbol,name])=><option key={symbol} value={symbol} disabled={pair[1-i]===symbol}>{name}</option>)}
    </select>)}</div>
    <figure className="performance">
      <figcaption>Share price change · {month(0)} – {month(length)}</figcaption>
      <div className="periods" role="group" aria-label="Price history">
        {["3M","6M","12M","2025"].map(value=><button key={value} aria-pressed={value===range} onClick={()=>{setPoint(null);setRange(value)}}>{value}</button>)}
      </div>
      <div className="pair" aria-live="polite">{rows.map(row=><strong key={row.id}>{row.id} {percent(row.changes[length])}</strong>)}</div>
      <div className="plot" onPointerLeave={event=>{if(event.pointerType==="mouse")setPoint(null)}}>
        <input className="chart-slider" type="range" min={0} max={length} value={point??length} aria-label="Inspect monthly closes"
          aria-valuetext={[dates[point??length],...rows.map(row=>row.id+" $"+row.closes[point??length].toFixed(2)+" "+percent(row.changes[point??length]))].join(", ")}
          onFocus={()=>setPoint(value=>value??length)} onBlur={()=>setPoint(null)}
          onChange={event=>setPoint(Number(event.target.value))}
          onPointerMove={event=>{
            if(event.pointerType!=="mouse")return
            const rect=event.currentTarget.getBoundingClientRect()
            setPoint(Math.min(length,Math.max(0,Math.round((event.clientX-rect.left)*length/rect.width))))
          }}/>
        {point!==null && <div aria-hidden="true" className="chart-marker" style={{left:100*point/length+"%"}}>
          <div style={{transform:"translateX(-"+100*point/length+"%)"}}>{dates[point]}
            {rows.map(row=><div key={row.id}>{row.id} ${row.closes[point].toFixed(2)} {percent(row.changes[point])}</div>)}
          </div>
        </div>}
        {[high,0,low].filter((v,i,a)=>a.indexOf(v)===i).map(v=><span key={v} style={{top:y(v)+"%"}}>{v}%</span>)}
        <svg viewBox="0 0 600 100" preserveAspectRatio="none" role="img" aria-label={rows.map(row=>row.name+" "+percent(row.changes[length])).join(", ")}>
          {rows.map(row=><polyline key={row.id} vectorEffect="non-scaling-stroke" fill="none" stroke="currentColor" strokeWidth="2.5" points={row.changes.map((v,i)=>i*600/length+","+y(v)).join(" ")}/>)}
        </svg>
      </div>
      <div className="months">{(length===12?[0,3,6,9,12]:[0,length/3,2*length/3,length]).map(month).map(label=><span key={label}>{label}</span>)}</div>
    </figure>
    <h2 className="filing-heading">{historical?"FY 2025":"Latest annual filings"}</h2>
    <div className="pair">{rows.map(row=><section key={row.id}>
      <h2><Link href={companyPath(row.id)}>{row.name} →</Link></h2>
      <dl>{[...(historical?[]:[["FY started",latest.stocks[row.id].start]]),["FY ended",row.end],["Net income",money(row.net)],["Capital spending",money(row.spend)+(row.id==="NVDA"?" *":"")],["AI exposure",row.focus]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <a href={row.url}>SEC 10-K ↗</a>
    </section>)}</div>
    <div className="compare-notes">
      <p>Company-wide cash purchases of property and equipment. Fiscal periods differ. These figures include spending outside AI.{pair.includes("NVDA") && " * NVIDIA also includes intangible assets."}</p>
      <p>Monthly closing prices relative to {dates[0]}, excluding dividends. Yahoo Finance {rows.map(row=><a key={row.id} href={"https://finance.yahoo.com/quote/"+row.id+"/history/"}>{row.id} ↗ </a>)}</p>
    </div>
  </>
}
