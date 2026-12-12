"use client"

import { useId, useState, type ReactNode } from "react"
import { usePathname } from "next/navigation"

export function FooterGroup({title,children}:{title:string;children:ReactNode}){
  const id=useId()
  const path=usePathname()
  const [expandedOn,setExpandedOn]=useState<string|null>(null)
  const open=expandedOn===path
  return <div className="footer-group">
    <h2>{title}</h2>
    <button type="button" aria-expanded={open} aria-controls={id}
      onClick={()=>setExpandedOn(open?null:path)}>
      {title}<span aria-hidden="true"/>
    </button>
    <div id={id}>{children}</div>
  </div>
}
