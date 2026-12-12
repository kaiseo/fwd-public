"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { companies, companyPath } from "@/lib/editorial/companies"
import { Follow } from "../watchlist/controls"
import { MarketsTape } from "../ai-data-tape"

const sectors = ["All", ...new Set(companies.map(company => company[2]))]

export function MarketBoard(){
  const [sector,setSector] = useState("All")
  const rows = companies.filter(company=>sector==="All" || company[2]===sector)
  const symbols = useMemo(()=>companies.filter(company=>sector==="All" || company[2]===sector).map(company=>company[0]),[sector])
  return <>
    <div className="sector-controls" role="group" aria-label="Filter by sector">
      {sectors.map(label=><button key={label} aria-pressed={sector===label} onClick={()=>setSector(label)}>
        {label==="Enterprise software" ? "Software" : label}
      </button>)}
    </div>
    <div className="market-board">
      <section className="tracker-markets">
        <h2>Market quotes</h2>
        <MarketsTape watchlist charts vertical symbols={symbols} />
        <p>USD · TradingView quotes may be delayed.</p>
      </section>
      <section>
        <div className="latest-heading">
          <h2 aria-live="polite">Companies ({rows.length})</h2>
          <Link href="/companies">Company tracker →</Link>
        </div>
        {rows.map(([symbol,name,group,summary])=><div key={symbol} className="company-line">
          <Link href={companyPath(symbol)} title={summary}>
            <span>{symbol}</span>{name} ↗<small>{group}</small>
          </Link>
          <Follow id={symbol} label={symbol}/>
        </div>)}
      </section>
    </div>
  </>
}
