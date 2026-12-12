"use client"

import { destinations as newPages } from "@/lib/editorial/intelligence-data"
import { PublicationSearch, type SearchEntry } from "./publication-search"
import { FoldWordmark } from "./fold-wordmark"
import { useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const destinations = [
  { href: "/reports", label: "Reports" },
  { href: "/latest", label: "Latest" },
  { href: "/field-guide", label: "Field guide" },
  { href: "/newsletter", label: "Newsletter" },
  { href: "/about", label: "About" },
]

const shortcuts = [
  { href: "/saved", label: "Saved reports", path: "M6 3h12v18l-6-4-6 4Z" },
  { href: "/watchlist", label: "My watchlist", path: "M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0" },
  { href: "/markets", label: "AI Markets", path: "M3 18l7-8 4 4 7-9m-7 0h7v7" },
  { href: "/data", label: "AI Tracker", path: "M4 20V9m8 11V4m8 16v-7" },
]

export function PublicationNav({ signupsOpen, entries }: { signupsOpen: boolean; entries: SearchEntry[] }) {
  const pathname = usePathname().replace(/\/$/, "")
  const panel = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 841px)")
    function closeOnDesktop() {
      if (desktop.matches) panel.current?.close()
    }
    desktop.addEventListener("change", closeOnDesktop)
    return () => desktop.removeEventListener("change", closeOnDesktop)
  }, [])

  function destination({ href, label }: typeof destinations[number]) {
    const current = pathname === href ? "page" : pathname.startsWith(href + "/") ? "location" : undefined
    return <Link key={href} href={href} aria-current={current}>
      {label}
    </Link>
  }

  return <nav aria-label="Main">
    {destinations.map(destination)}
    {destination({href:"/intelligence",label:"Intelligence"})}
    {signupsOpen && <Link className="subscribe-link" href="/newsletter#subscribe">Subscribe</Link>}
    <PublicationSearch entries={entries} />
    <button type="button" aria-controls="publication-menu" aria-haspopup="dialog"
      className="menu-trigger" aria-label="Menu" onClick={() => panel.current?.showModal()}>
      <span aria-hidden="true"><i /></span>
    </button>
    <dialog id="publication-menu" aria-label="Site navigation" ref={panel}
      onClick={event => {
        if (event.target === event.currentTarget || (event.target as Element).closest("a")) {
          panel.current?.close()
        }
      }}>
      <div className="drawer-content">
        <div className="drawer-top">
          <FoldWordmark />
          <button type="button" className="menu-trigger drawer-close" aria-label="Close menu"
            onClick={() => panel.current?.close()}><span aria-hidden="true" /></button>
        </div>
        <div className="drawer-primary">
          {destinations.filter(item => item.href !== "/about").map(destination)}
        </div>
        <div className="drawer-shortcuts" role="group" aria-label="Quick links">
          {shortcuts.map(({ href, label, path }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
                <path d={path} />
              </svg>
              {label}
            </Link>
          ))}
        </div>
        <div className="drawer-tools">
          <strong>Intelligence</strong>
          {destination({href:"/intelligence",label:"Overview"})}
          {destination({ href: "/signals", label: "AI Signals" })}
          {destination({ href: "/companies", label: "Company Tracker" })}
          {destination({ href: "/timeline", label: "AI Timeline" })}
          {newPages.map(destination)}
          {destination({ href: "/glossary", label: "Glossary" })}
          <strong>Resources</strong>
          {destination({ href: "/search", label: "Search" })}
          {destination({ href: "/newsletter/archive", label: "Newsletter archive" })}
          {destinations.filter(item => item.href === "/about").map(destination)}
          {destination({ href: "/how-we-report", label: "How we report" })}
        </div>
        {signupsOpen && <Link className="drawer-subscribe" href="/newsletter#subscribe">
          Subscribe to FWD <span aria-hidden="true">→</span>
        </Link>}
      </div>
    </dialog>
  </nav>
}
