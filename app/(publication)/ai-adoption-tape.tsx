"use client"

import { useState } from "react"

import { adoption } from "@/lib/editorial/ai-adoption"

export function AiAdoptionTape() {
  const [paused, setPaused] = useState(false)

  return (
    <section className="adoption-tape" aria-label="U.S. business AI use">
      <div className="adoption-tape-scroll" data-paused={paused} role="region"
        aria-label="AI use by industry" tabIndex={0}>
        <div className="adoption-tape-track">
          {[false, true].map(duplicate => (
            <ul key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {adoption.map(({ id, label, rate }) => (
                <li key={id}>
                  <a href={`./data/ai-adoption#${id}`} tabIndex={duplicate ? -1 : undefined}>
                    <span>{label}</span><strong>{rate.toFixed(1)}%</strong>
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button className="adoption-tape-toggle" type="button"
        aria-label={paused?"Play adoption ticker":"Pause adoption ticker"} onClick={() => setPaused(value => !value)}>
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
          <path d={paused?"M3 1L13 7L3 13Z":"M3 2H6V12H3ZM8 2H11V12H8Z"}/>
        </svg>
      </button>
    </section>
  )
}
