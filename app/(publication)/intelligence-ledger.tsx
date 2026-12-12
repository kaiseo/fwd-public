"use client"

import {useState} from "react"

type RecordItem = {
  title:string; date:string; status:string; group:string; detail:string
  amount?:string; basis?:string; sources:string[][]
}

export function Ledger({items,filter}:{items:RecordItem[]; filter:string}) {
  const [selected,setSelected] = useState("All")
  const groups = ["All", ...new Set(items.map(item=>item.group))]
  const visible = items.filter(item=>selected==="All" || item.group===selected)
  return <>
    <div className="directory-filters" role="group" aria-label={filter}>
      {groups.map(group=><button key={group} aria-pressed={selected===group} onClick={()=>setSelected(group)}>{group}</button>)}
    </div>
    <div className="ledger-count" role="status">{visible.length} {visible.length===1?"entry":"entries"} · Newest first</div>
    {visible.map(item=><details className="ledger-row" key={item.title}>
      <summary>
        <time dateTime={item.date}>{item.date}</time>
        <div><span>{item.group}</span><b>{item.title}</b></div>
        <div className="ledger-value">{item.amount && <strong>{item.amount}</strong>}{item.status}</div>
      </summary>
      <div className="ledger-detail">
        {item.basis && <strong>{item.basis}</strong>}<p>{item.detail}</p>
        <div className="intel-links">{item.sources.map(([name,url])=><a href={url} key={url}>{name} ↗</a>)}</div>
      </div>
    </details>)}
  </>
}
