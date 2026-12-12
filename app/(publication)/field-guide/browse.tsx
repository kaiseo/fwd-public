"use client"

import { useState } from "react"
import { GuideIndex, type GuideEntry } from "./guide-index"

export function Browse({groups,guides}:{groups:GuideEntry[];guides:GuideEntry[]}) {
  const [query,setQuery]=useState("")
  const terms=query.toLowerCase().trim().split(/\s+/)
  const matches=guides.filter(item=>{
    const text=[item.topic,item.title,item.summary].join(" ").toLowerCase()
    return terms.every(term=>text.includes(term))
  })
  return <>
    <div className="guide-heading">
      <h1>Field guide</h1>
      <input type="search" aria-label="Search field guides" placeholder="Search field guides" value={query} onChange={event=>setQuery(event.target.value)} />
    </div>
    <p role="status">{query.trim() ? matches.length ? matches.length+" matching "+(matches.length===1?"guide":"guides") : "No matches. Try a topic or another keyword." : guides.length+" practical guides across "+groups.length+" topics"}</p>
    <GuideIndex entries={query.trim()?matches:groups} />
  </>
}
