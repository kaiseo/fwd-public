"use client"

import Link from "next/link"
import {useState} from "react"
import {MarketsTape} from "../ai-data-tape"
import {useList,useSymbols} from "./store"

type Story = {title:string; href:string; symbols:string[];topic:string; section:string}

export function HomeWatchlist({items}:{items:Story[]}){
  const list=useList()
  const symbols=useSymbols(list)
  const [collapsed,setCollapsed]=useState(false)
  const matches=items.filter(item=>list?.includes(item.topic) || item.symbols.some(symbol=>list?.includes(symbol)))
  if(!symbols.length && !matches.length) return null
  const picks=matches.slice(0,3)
  return <section className="home-watch" aria-label="My watchlist">
    <div className="watch-heading">
      <button aria-expanded={!collapsed} aria-controls="watch-content" onClick={()=>setCollapsed(!collapsed)}>
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2"/>
        </svg>My watchlist
      </button>
      <Link href="/watchlist">Manage ↗</Link>
    </div>
    <div id="watch-content" hidden={collapsed}>
      {symbols.length>0 && <div className="tracker-markets">
        <MarketsTape watchlist symbols={symbols}/>
        <small>TradingView · Quotes may be delayed</small>
      </div>}
      {picks.length>0 && <div className="watch-picks">
        {picks.map(item=><Link key={item.href} href={item.href}>
          <span>{item.section}</span>{item.title}
        </Link>)}
      </div>}
    </div>
  </section>
}
