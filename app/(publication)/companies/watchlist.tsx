"use client"

import { useState } from "react"
import Link from "next/link"
import { Follow } from "../watchlist/controls"
import { companies, questions, companyPath } from "@/lib/editorial/companies"

export function Watchlist({coverage}:{coverage:{title:string; href:string; symbols:string[]}[]}) {
  const [sector,setSector] = useState("All")
  const filters = ["All", ...new Set(companies.map(company => company[2]))]
  return <>
    <div className="intel-links"><Link className="watch-link" href="/companies/compare">Compare companies →</Link><Link className="watch-link" href="/watchlist">My watchlist →</Link></div>
    <div className="directory-filters" role="group" aria-label="Filter companies by sector">
      {filters.map(label => <button key={label} aria-pressed={label===sector} onClick={()=>setSector(label)}>{label}</button>)}
    </div>
    {companies.map(([symbol,name,group,summary]) => (sector==="All" || sector===group) &&
      <details className="intel-event" key={symbol}>
        <summary><span className="intel-label">{symbol}</span><span>{name}</span></summary>
        <div><span className="intel-label">{group}</span><p>{summary}</p>
          <p className="intel-question">{questions[symbol]}</p>
          <div className="intel-links"><Follow id={symbol} label={symbol}/><Link href={companyPath(symbol)}>Profile &amp; chart →</Link>
            <Link href="/markets">All quotes →</Link></div>
          {coverage.filter(item=>item.symbols.includes(symbol)).map(item=>
            <Link className="coverage-link" href={item.href} key={item.href}>Mentioned in · {item.title} →</Link>)}
        </div>
      </details>)}
  </>
}
