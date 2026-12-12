"use client"

import Link from "next/link"
import {useState, type ReactNode} from "react"
import {MarketsTape} from "../ai-data-tape"
import {useList,useSymbols} from "../watchlist/store"

type Pick = {title:string; href:string; symbols:string[]; topic:string; section:string}

export function Dashboard({items,children}:{items:Pick[];children:ReactNode}){
  const [personal,setPersonal]=useState(false)
  const list=useList()
  const symbols=useSymbols(list)
  const picks=items.filter(item=>list?.includes(item.topic) || item.symbols.some(symbol=>list?.includes(symbol))).slice(0,3)
  return <>
    <div className="dashboard-bar">
      <div role="group" aria-label="Dashboard view">
        <button aria-pressed={!personal} onClick={()=>setPersonal(false)}>Overview</button>
        <button aria-pressed={personal} onClick={()=>setPersonal(true)}>My watchlist</button>
      </div>
      <Link href="/watchlist">{list?.length ? "Manage" : "Set up"} ↗</Link>
    </div>
    {(!personal || symbols.length>0) && <div className="dashboard-quotes">
      <div><Link href="/markets">{personal ? symbols.join(" · ") : "AI markets"} ↗</Link>
        <small>TradingView · Quotes may be delayed</small></div>
      {personal ? <MarketsTape watchlist symbols={symbols}/> : <MarketsTape/>}
    </div>}
    {!personal ? children : <section className="dashboard-picks">
      <h2>From your watchlist</h2>
      {picks.length ? picks.map(item=><Link className="hub-story" key={item.href} href={item.href}>
        <span>{item.section}</span><strong>{item.title}</strong>
      </Link>) : <p>{list?.length ? "No matching reports or guides yet." : "Follow companies for quotes and topics for related reports and guides."}</p>}
      <Link className="watch-link" href="/watchlist">Choose companies and topics →</Link>
    </section>}
  </>
}
