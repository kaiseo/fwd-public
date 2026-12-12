"use client"

import Link from "next/link"
import { useRef, useState, useSyncExternalStore } from "react"
import { useSearchParams } from "next/navigation"
import type { Entry } from "../directory"
import { Results } from "../results"

const key = "fwd.search.session"
function read(){
  try { return sessionStorage.getItem(key) || "[]" } catch { return "[]" }
}
function subscribe(update:()=>void){
  window.addEventListener(key,update)
  return ()=>window.removeEventListener(key,update)
}
function recentQueries(raw:string):string[]{
  try {
    const values = JSON.parse(raw)
    if(Array.isArray(values)) return values.filter(value=>typeof value==="string").slice(0,4)
  } catch { /* Ignore invalid session data. */ }
  return []
}
function store(values:string[]){
  try {
    sessionStorage.setItem(key,JSON.stringify(values.slice(0,4)))
    window.dispatchEvent(new Event(key))
  } catch { /* Search works with storage disabled. */ }
}

export function SearchResults({entries}:{entries:Entry[]}) {
  const params = useSearchParams()
  const initial = params.get("q") || ""
  return <SearchPanel key={initial} entries={entries} initial={initial}/>
}

export function SearchPanel({entries,close,initial=""}:{entries:Entry[];close?:()=>void;initial?:string}) {
  const [query,setQuery] = useState(initial)
  const [filter,setFilter] = useState("All")
  const input = useRef<HTMLInputElement>(null)
  const recent = recentQueries(useSyncExternalStore(subscribe,read,()=> "[]"))
  const term = query.trim()
  const words = term.toLowerCase().split(/\s+/)
  const groups = new Map<string,Entry[]>()
  for(const item of entries){
    const group = item.section.split(" · ")[0]
    if(!groups.has(group)) groups.set(group,[])
    const matches = groups.get(group)!
    if(close && !term && (group!=="Reports" || matches.length>=3)) continue
    const text = [item.title,item.section,item.summary].join(" ").toLowerCase()
    if(words.every(word=>text.includes(word))) matches.push(item)
  }
  const visible = [...groups].filter(([name,items])=>items.length && (filter==="All" || name===filter))
  const count = visible.reduce((sum,[,items])=>sum+items.length,0)
  function choose(value:string){
    setQuery(value)
    setFilter("All")
    input.current?.focus()
  }
  function open(){
    if(term) store([term,...recent.filter(value=>value.toLowerCase()!==term.toLowerCase())])
    close?.()
  }
  return <div className="finder" onKeyDown={event=>{
    if(event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey) return
    const links = Array.from(event.currentTarget.querySelectorAll<HTMLAnchorElement>(".finder-group a"))
    const index = links.indexOf(event.target as HTMLAnchorElement)
    if(event.target!==input.current && index<0) return
    if(event.key==="Enter" && index<0 && term && links.length){
      event.preventDefault()
      links[0].click()
    } else if(event.key==="ArrowDown" || event.key==="ArrowUp"){
      event.preventDefault()
      const next = event.key==="ArrowDown" ? index+1 : index<0 ? links.length-1 : index-1
      ;(links[next] ?? input.current)?.focus()
    } else if(event.key==="Escape"){
      event.preventDefault()
      if(close) close()
      else choose("")
    }
  }}>
    <div className={close?"search-bar":"finder-input"}>
      <input ref={input} className={close?undefined:"directory-input"} type="search" aria-label="Search FWD"
        placeholder="Search reports, guides and data" value={query} maxLength={120}
        onChange={event=>setQuery(event.target.value)}/>
      {close && <button type="button" onClick={close}>Close</button>}
    </div>
    {!term && <>
      {recent.length>0 && <div className="finder-tags">
        <span>Recent</span>{recent.map(value=><button key={value} onClick={()=>choose(value)}>{value}</button>)}
        <button className="clear-search" onClick={()=>store([])}>Clear</button>
      </div>}
      <div className="finder-tags"><span>Try</span>
        {["Work","Finance","Product","Markets"].map(value=><button key={value} onClick={()=>choose(value)}>{value}</button>)}
      </div>
    </>}
    {!close && <div className="directory-filters" role="group" aria-label="Content type">
      {["All",...groups.keys()].map(group=><button key={group} aria-pressed={filter===group} onClick={()=>setFilter(group)}>{group}</button>)}
    </div>}
    <div className="finder-summary">
      <span role="status">{!count ? "No matches. Try another keyword or filter." : close && !term ? "Latest reports" : count+" result"+(count===1?"":"s")}</span>
      {close && <Link href={"/search"+(term?"?q="+encodeURIComponent(term):"")} onClick={close}>All filters →</Link>}
    </div>
    {visible.map(([name,items])=><section key={name} className="finder-group" onClickCapture={event=>{
      if((event.target as Element).closest("a")) open()
    }}>
      {(!close || term) && <h2>{name} · {items.length}</h2>}
      {close ? items.map(item=><Link key={item.href} href={item.href}>
        {item.section.includes(" · ") && <small>{item.section.split(" · ")[1]}</small>}{item.title}
      </Link>) : <Results items={items}/>}
    </section>)}
  </div>
}
