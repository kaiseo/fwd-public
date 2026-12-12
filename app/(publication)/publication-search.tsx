"use client"

import { SearchPanel } from "./search/search-results"
import { useRef, useState } from "react"

export type SearchEntry = { href: string; title: string; summary: string; section: string }

export function PublicationSearch({ entries }: { entries: SearchEntry[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [session,setSession] = useState(0)
  return <>
    <button className="search-trigger" type="button" aria-label="Search FWD" aria-haspopup="dialog"
      aria-controls="publication-search" onClick={() => dialog.current?.showModal()}>
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="10" cy="10" r="7.5"/><path d="M16 16l5 5"/>
      </svg>
    </button>
    <dialog id="publication-search" ref={dialog} aria-label="Search FWD" onClose={() => setSession(n=>n+1)}>
      <SearchPanel key={session} entries={entries} close={()=>dialog.current?.close()} />
    </dialog>
  </>
}
