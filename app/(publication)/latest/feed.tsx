"use client"

import { useEffect, useState, type ReactNode } from "react"
import type { Entry } from "../directory"
import { Results } from "../results"

const topic = (item: Entry) => item.section.replace(/^Reports · /, "")

export function Feed({ items, children }: { items: Entry[]; children: ReactNode }) {
  const [selected, setSelected] = useState("All")
  useEffect(() => {
    function restore() {
      const value = new URLSearchParams(location.search).get("topic")
      setSelected(value && items.some(item => topic(item) === value) ? value : "All")
    }
    restore()
    window.addEventListener("popstate", restore)
    return () => window.removeEventListener("popstate", restore)
  }, [items])

  function choose(label: string) {
    if (selected === label) return
    const url = new URL(location.href)
    if (label === "All") url.searchParams.delete("topic")
    else url.searchParams.set("topic", label)
    history.pushState(null, "", url)
    setSelected(label)
  }

  const matching = (label: string) => label === "All" ? items : items.filter(item => topic(item) === label)
  const visible = matching(selected)
  return <>
    <div className="directory-filters feed-topics" role="group" aria-label="Filter latest by topic">
      {["All", ...new Set(items.map(topic))].map(label =>
        <button key={label} aria-pressed={selected === label} onClick={() => choose(label)}>
          {label} <span>{matching(label).length}</span>
        </button>
      )}
    </div>
    <Results items={visible.slice(0, 6)} />
    {visible.length >= 6 && children}
    {visible.length > 6 && <Results items={visible.slice(6)} />}
  </>
}
