"use client"

import { rememberSection } from "../saved/history"
import { useEffect, useRef, useState } from "react"

export function ReadingNav({items,href}:{href:string;items:{id:string;label:string}[]}) {
  const bar = useRef<HTMLDivElement>(null)
  const [active,setActive] = useState("overview")
  useEffect(()=>{
    const article = document.querySelector(".reading-page article")
    if (!article) return
    const targets = items.map(item=>document.getElementById(item.id))
    let frame = 0
    let last = ""
    function update() {
      frame = 0
      const bounds = article!.getBoundingClientRect()
      const distance = Math.max(1,bounds.height+bounds.top+window.scrollY-window.innerHeight)
      const progress = Math.min(1,Math.max(0,window.scrollY/distance))
      if (bar.current) bar.current.style.transform = "scaleX("+progress+")"
      const current = targets.filter(target=>target && target.getBoundingClientRect().top<=90).at(-1)
      const id = progress===1 ? items[items.length-1].id : current?.id || "overview"
      setActive(id)
      if (id!==last && !document.hidden) {
        last=id
        const item=items.find(entry=>entry.id===id)
        if(item) rememberSection({href,...item})
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(article)
    window.addEventListener("scroll",schedule,{passive:true})
    window.addEventListener("resize",schedule)
    return ()=>{
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll",schedule)
      window.removeEventListener("resize",schedule)
    }
  },[items,href])
  return <>
    <div className="reading-progress" aria-hidden="true" ref={bar} />
    <nav className="reading-nav" aria-label="On this page">
      <strong>On this page</strong>
      {items.map(({id,label},index)=><a key={id} href={"#"+id} aria-current={active===id?"location":undefined}>
        <span aria-hidden="true">{String(index+1).padStart(2,"0")}</span>{label}
      </a>)}
    </nav>
  </>
}
