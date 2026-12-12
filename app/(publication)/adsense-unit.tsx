"use client"

import Script from "next/script"
import { useRef, useState } from "react"
import type { SponsorPlacement } from "@/lib/editorial/sponsors"

declare global {
  interface Window {
    adsbygoogle?: { push(request: Record<string, never>): unknown }
  }
}

export function AdSenseUnit({ placement, publisherId, slotId }: {
  placement: SponsorPlacement
  publisherId: string
  slotId: string
}) {
  const unit = useRef<HTMLModElement>(null)
  const requested = useRef(false)
  const [failed, setFailed] = useState(false)

  function requestAd() {
    const element = unit.current
    if (!element || requested.current) return
    requested.current = true
    if (placement === "report" && window.matchMedia("(min-width: 1200px) and (max-width: 1279px)").matches) {
      element.dataset.adFormat = "vertical"
    }
    try {
      const queue = window.adsbygoogle ??= [] as Record<string, never>[]
      queue.push({})
    } catch {
      setFailed(true)
    }
  }

  if (failed) return null

  return (
    <aside className={`sponsor-slot sponsor-slot--${placement} sponsor-slot--adsense`}
      data-sponsor-slot={placement} aria-label="Advertisements">
      <span className="sponsor-label">Advertisements</span>
      <ins ref={unit} className="adsbygoogle" data-ad-client={publisherId} data-ad-slot={slotId}
        data-ad-format="horizontal" data-full-width-responsive="false" />
      <Script src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`}
        strategy="afterInteractive" crossOrigin="anonymous" onReady={requestAd} onError={() => setFailed(true)} />
    </aside>
  )
}
