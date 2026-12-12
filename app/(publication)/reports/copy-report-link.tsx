"use client"

import { useEffect, useRef, useState } from "react"

const themeKey = "fwd.reading.theme"

export function ReadingTools({url,title}:{url:string;title:string}) {
  const [dark,setDark] = useState(false)
  const [native,setNative] = useState(false)
  const [result,setResult] = useState<"idle"|"copied"|"manual">("idle")
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(()=>{
    setNative(typeof navigator.share === "function")
    function sync() {
      try { setDark(localStorage.getItem(themeKey)==="dark") } catch { /* Local preference is optional. */ }
    }
    sync()
    window.addEventListener("storage",sync)
    return ()=>window.removeEventListener("storage",sync)
  },[])
  useEffect(()=>{
    if(result==="manual") {
      input.current?.focus()
      input.current?.select()
    }
  },[result])

  function toggle(){
    setDark(!dark)
    try { localStorage.setItem(themeKey,dark?"light":"dark") } catch { /* Keep the in-page setting. */ }
  }
  async function copy(){
    try {
      await navigator.clipboard.writeText(url)
      setResult("copied")
    } catch { setResult("manual") }
  }
  async function share(){
    try {
      await navigator.share({title,url})
      dialog.current?.close()
    } catch(error) {
      if(!(error instanceof DOMException && error.name==="AbortError")) setResult("manual")
    }
  }
  return <div className="reading-tools" data-theme={dark?"dark":"light"}>
    <button type="button" aria-label="Dark reading mode" aria-pressed={dark} title={dark?"Switch to light mode":"Switch to dark mode"} onClick={toggle}>
      <svg viewBox="0 0 24 24" aria-hidden="true">{dark ? <>
        <circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
      </> : <path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>}</svg>
    </button>
    <button type="button" aria-haspopup="dialog" aria-label="Share report" title="Share report" onClick={()=>dialog.current?.showModal()}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m-5 5 5-5 5 5M5 12H3v9h18v-9h-2"/></svg><span>Share</span>
    </button>
    <dialog className="share-panel" aria-label="Share report" ref={dialog} onClick={event=>{
        if(event.target !== event.currentTarget) return
        const rect = event.currentTarget.getBoundingClientRect()
        if(event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close()
      }} onClose={()=>setResult("idle")}>
      <div><strong>Share report</strong><button type="button" aria-label="Close" onClick={()=>dialog.current?.close()}>✕</button></div>
      <p>{title}</p>
      <button type="button" className="copy-action" onClick={copy}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/></svg>
        <span role="status">{result==="copied" ? "Link copied ✓" : "Copy link"}</span></button>
      {result==="manual" && <label>Copy this link manually<input ref={input} readOnly value={url} onFocus={event=>event.target.select()} /></label>}
      <a href={"https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent(url)} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
      <a href={"mailto:?subject="+encodeURIComponent(title)+"&body="+encodeURIComponent(url)}>Email <span aria-hidden="true">↗</span></a>
      {native && <button type="button" onClick={share}>More sharing options…</button>}
    </dialog>
  </div>
}
