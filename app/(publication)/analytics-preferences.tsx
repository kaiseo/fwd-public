"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import styles from "./analytics-preferences.module.css"

const id = "G-3K2THTVJKW"
const key = "fwd.analytics"
const disableKey = `ga-disable-${id}` as const
type Choice = "allow" | "decline"
type AnalyticsWindow = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  [disableKey]?: boolean
}

export function AnalyticsPreferences() {
  const pathname = usePathname()
  const [choice, setChoice] = useState<Choice>()
  const [open, setOpen] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const lastLocation = useRef("")
  const initialized = useRef(false)

  useEffect(() => {
    const liveHost = /^(www\.)?businessafterai\.com$/.test(window.location.hostname)
    setEnabled(liveHost || process.env.NEXT_PUBLIC_FWD_ANALYTICS_PREVIEW === "1")
    try {
      const saved = localStorage.getItem(key)
      if (saved === "allow" || saved === "decline") { setChoice(saved); return }
    } catch {}
    setOpen(true)
  }, [])

  useEffect(() => {
    if (!enabled || choice !== "allow" || !pathname) return
    const w = window as AnalyticsWindow
    const location = window.location.origin + pathname
    if (lastLocation.current === location) return
    let referrer = lastLocation.current
    if (!referrer && document.referrer) {
      try {
        const ref = new URL(document.referrer)
        if (ref.protocol === "https:" || ref.protocol === "http:") referrer = ref.origin + "/"
      } catch {}
    }
    if (!initialized.current) {
      initialized.current = true
      w.dataLayer ??= []
      w.gtag = function () { w.dataLayer?.push(arguments) }
      w[disableKey] = false
      w.gtag("consent", "default", {
        analytics_storage: "granted", ad_storage: "denied",
        ad_user_data: "denied", ad_personalization: "denied",
      })
      w.gtag("js", new Date())
      w.gtag("config", id, {
        send_page_view: false, allow_google_signals: false,
        allow_ad_personalization_signals: false, page_location: location, page_referrer: referrer,
      })
      const tag = document.createElement("script")
      tag.id = "fwd-ga4"
      tag.async = true
      tag.src = "https://www.googletagmanager.com/gtag/js?id=" + id
      if (/^(www\.)?businessafterai\.com$/.test(window.location.hostname)) document.head.appendChild(tag)
    }
    w.gtag?.("set", { page_location: location, page_referrer: referrer })
    lastLocation.current = location
    w.gtag?.("event", "page_view", {
      send_to: id, page_location: location, page_referrer: referrer,
    })
  }, [choice, enabled, pathname])

  function choose(value: Choice) {
    try { localStorage.setItem(key, value) } catch {}
    if (value === "decline" && initialized.current) {
      const w = window as AnalyticsWindow
      w[disableKey] = true
      w.gtag?.("consent", "update", { analytics_storage: "denied" })
      const domains = ["", "; Domain=" + location.hostname, "; Domain=businessafterai.com"]
      for (const cookie of ["_ga", "_ga_" + id.slice(2)]) {
        for (const domain of domains) document.cookie = cookie + "=; Max-Age=0; Path=/" + domain
      }
      document.getElementById("fwd-ga4")?.remove()
      initialized.current = false
      lastLocation.current = ""
      window.location.reload()
    }
    setChoice(value)
    setOpen(false)
  }

  if (!enabled) return null
  return <>
    <button className={styles.settings} type="button" aria-expanded={open} aria-controls="fwd-analytics-options" onClick={() => setOpen(!open)}>
      Analytics settings
    </button>
    {open && <section id="fwd-analytics-options" className={styles.notice} role="region" aria-label="Optional analytics">
      <p className={styles.title}>Optional analytics</p>
      <p>Allow Google Analytics to measure which pages readers visit and where they came from. <a href="/privacy/#analytics">Privacy details</a></p>
      <div className={styles.actions}>
        <button type="button" onClick={() => choose("decline")}>Decline</button>
        <button type="button" onClick={() => choose("allow")}>Allow analytics</button>
      </div>
    </section>}
  </>
}
