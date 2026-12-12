"use client"

import Link from "next/link"
import {useState,useSyncExternalStore} from "react"
import type {Entry} from "../directory"

const key = "fwd.history.v1"
type Visit = {href:string; id:string; label:string}

function snapshot(){
  try { return localStorage.getItem(key) ?? "off" }
  catch { return "blocked" }
}
function visits(raw:string):Visit[]{
  try {
    const rows = JSON.parse(raw)
    if(Array.isArray(rows)) return rows.filter(row=>row && typeof row.href==="string" &&
      typeof row.label==="string" && /^(overview|section-\d+|sources)$/.test(row.id))
  } catch { /* No usable history. */ }
  return []
}
function subscribe(update:()=>void){
  window.addEventListener("storage",update)
  window.addEventListener("fwd-history",update)
  return ()=>{
    window.removeEventListener("storage",update)
    window.removeEventListener("fwd-history",update)
  }
}
function write(rows:Visit[]|null){
  if(rows===null) localStorage.removeItem(key)
  else localStorage.setItem(key,JSON.stringify(rows))
  window.dispatchEvent(new Event("fwd-history"))
}

export function rememberSection(visit:Visit){
  const raw=snapshot()
  if(raw==="off" || raw==="blocked") return
  const rows=visits(raw)
  if(rows[0]?.href===visit.href && rows[0].id===visit.id) return
  try { write([visit,...rows.filter(row=>row.href!==visit.href)].slice(0,20)) }
  catch { /* Reading still works without storage. */ }
}

export function History({reports}:{reports:Entry[]}){
  const raw=useSyncExternalStore(subscribe,snapshot,()=>null)
  const [error,setError]=useState(false)
  const [confirm,setConfirm]=useState(false)
  const enabled=raw!==null && raw!=="off" && raw!=="blocked"
  const rows=enabled ? visits(raw) : []
  function change(value:Visit[]|null){
    try { write(value); setError(false); setConfirm(false) }
    catch { setError(true) }
  }
  return <section className="history" id="history">
    <h2>Reading history</h2>
    <p>Remember the last section you reached in up to 20 reports on this browser. Turning history off clears these entries and keeps your bookmarks.</p>
    {raw==="blocked" || error ? <p role="alert">Browser storage unavailable.</p> :
      raw!==null && <div className="history-actions">
        <button role="switch" aria-label="Reading history" aria-checked={enabled} onClick={()=>change(enabled?null:[])}>
          <span aria-hidden="true" />History {enabled?"on":"off"}
        </button>
        {rows.length>0 && (confirm ? <>
          <button onClick={()=>change([])}>Confirm clear</button>
          <button onClick={()=>setConfirm(false)}>Cancel</button>
        </> : <button onClick={()=>setConfirm(true)}>Clear history</button>)}
      </div>}
    {enabled && !rows.length && <p role="status">Reports you open will appear here.</p>}
    <ul className="saved-list">{rows.map(row=>{
      const report=reports.find(item=>item.href===row.href)
      return report && <li key={row.href}>
        <div><span>{row.label}</span><h3><Link href={row.href+"#"+row.id}>{report.title}</Link></h3></div>
        <Link className="bookmark" href={row.href+"#"+row.id}>Resume →</Link>
      </li>
    })}</ul>
  </section>
}
