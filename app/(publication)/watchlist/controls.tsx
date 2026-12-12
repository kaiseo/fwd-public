"use client"

import {useState} from "react"
import Link from "next/link"
import {companies} from "@/lib/editorial/companies"
import {MarketsTape} from "../ai-data-tape"
import {Results} from "../results"
import type {Entry} from "../directory"

import {key,read,parse,useList,useSymbols} from "./store"

export function Follow({id,label,compact=false}:{id:string;label:string;compact?:boolean}){
  const list=useList()
  const [failed,setFailed]=useState(false)
  const selected=list?.includes(id)??false
  function toggle(){
    try {
      const current=parse(read())
      const updated=current.includes(id)?current.filter(value=>value!==id):[...current,id]
      localStorage.setItem(key,JSON.stringify(updated))
      window.dispatchEvent(new Event("watchlist-change"))
      setFailed(false)
    } catch {setFailed(true)}
  }
  return <><button className="follow" aria-label={"Follow "+label} aria-pressed={selected} onClick={toggle}>
    <span aria-hidden="true">{selected?"✓":"+"}</span>{compact?label:selected?"Following":"Follow "+label}
  </button>{failed && <span role="alert">Browser storage unavailable.</span>}</>
}

export function PersonalList({topics,items}:{topics:{slug:string;title:string}[];items:(Entry & {symbols:string[];topic:string})[]}){
  const list=useList()
  const symbols=useSymbols(list)
  const matches=items.filter(entry=>list?.includes(entry.topic) || entry.symbols.some(symbol=>list?.includes(symbol)))
  return <>
    <h2>Companies & markets <small>{symbols.length} / {companies.length}</small></h2>
    <div className="watch-options">{companies.map(([symbol,name])=>
      <Follow key={symbol} id={symbol} label={symbol+" · "+name} compact />)}</div>
    {symbols.length>0 && <div className="tracker-markets">
      <MarketsTape watchlist charts symbols={symbols}/>
      <div className="intel-links">{symbols.map(symbol=><a key={symbol} href={"https://www.tradingview.com/symbols/NASDAQ-"+symbol+"/"}>{symbol} chart ↗</a>)}</div>
      <p>TradingView quotes may be delayed. <Link href="/companies">Company tracker →</Link></p>
    </div>}
    <h2>Topics <small>{topics.filter(topic=>list?.includes(topic.slug)).length} / {topics.length}</small></h2>
    <div className="watch-options">{topics.map(({slug,title})=><Follow key={slug} id={slug} label={title} compact />)}</div>
    {list && (matches.length ? <><p role="status">{matches.length} matching reports and guides</p><Results items={matches}/></> :
      <p role="status">Choose a topic to see matching reports and field guides.</p>)}
  </>
}
