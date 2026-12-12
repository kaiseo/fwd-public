"use client"

import {useState, useSyncExternalStore} from "react"
import Link from "next/link"
import type { Entry } from "../directory"

const key = "fwd.saved.v1"
function snapshot() {
  try { return localStorage.getItem(key) || "[]" }
  catch { return "blocked" }
}
function subscribe(update:()=>void) {
  window.addEventListener("storage",update)
  window.addEventListener("fwd-saved",update)
  return ()=>{
    window.removeEventListener("storage",update)
    window.removeEventListener("fwd-saved",update)
  }
}
function read(raw:string):string[] {
  try {
    const list = JSON.parse(raw)
    if (Array.isArray(list)) return list.filter(item=>typeof item==="string")
  } catch { /* Ignore unreadable local data. */ }
  return []
}
function useSaved(){
  return useSyncExternalStore(subscribe,snapshot,()=>null)
}

export function Bookmark({href,remove=false,label}:{href:string;remove?:boolean;label?:string}) {
  const raw = useSaved()
  const saved = read(raw || "[]").includes(href)
  const [failed,setFailed] = useState(false)
  function toggle(){
    try {
      const list = read(snapshot())
      localStorage.setItem(key,JSON.stringify(saved ? list.filter(item=>item!==href) : [href,...list.filter(item=>item!==href)]))
      setFailed(false)
      window.dispatchEvent(new Event("fwd-saved"))
    } catch { setFailed(true) }
  }
  return <>
    <button type="button" className="bookmark" aria-label={label ? (remove ? "Remove " : "Save ") + label : undefined} aria-pressed={remove?undefined:saved} onClick={toggle}>
      <svg aria-hidden="true" width="16" height="18" viewBox="0 0 16 18" fill={saved?"currentColor":"none"} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M2 2h12v14l-6-4-6 4Z"/>
      </svg>{remove?"Remove":saved?"Saved":"Save"}
    </button>
    {failed && <span role="alert">Browser storage unavailable.</span>}
  </>
}

export function SavedList({reports}:{reports:Entry[]}) {
  const raw = useSaved()
  if(raw===null) return <p role="status">Loading saved reports…</p>
  if(raw==="blocked") return <p role="alert">Allow browser storage to view your saved reports.</p>
  const items = read(raw).flatMap(href=>reports.filter(report=>report.href===href))
  const suggestions = reports.filter((report,index) =>
    reports.findIndex(other => other.section === report.section) === index
  ).slice(0,3)
  const rows = items.length ? items : suggestions
  return <>
    <div className="library-heading">
      <h2 aria-live="polite">{items.length ? `${items.length} saved` : "Save your first report"}</h2>
      <Link href="/reports">All reports →</Link>
    </div>
    <ul className="saved-list">{rows.map(item=><li key={item.href}>
      <div><span>{item.section.replace("Reports · ", "")} · {item.date}</span>
        <h3><Link href={item.href}>{item.title}</Link></h3></div>
      <Bookmark href={item.href} remove={items.length > 0} label={item.title} />
    </li>)}</ul>
  </>
}
