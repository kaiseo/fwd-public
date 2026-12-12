"use client"

import { useEffect, useRef, useState } from "react"

export function PriceChart({symbol}:{symbol:string}){
  const host=useRef<HTMLDivElement>(null)
  const [failed,setFailed]=useState(false)
  useEffect(()=>{
    const container=host.current
    if(!container) return
    const script=document.createElement("script")
    script.src="https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js"
    script.async=true
    script.textContent=JSON.stringify({
      symbol:"NASDAQ:"+symbol,width:"100%",height:278,locale:"en",dateRange:"12M",
      colorTheme:"dark",isTransparent:false,autosize:false,chartOnly:false,
      trendLineColor:"#769aff",underLineColor:"rgba(49,91,237,0.24)",underLineBottomColor:"rgba(49,91,237,0)"
    })
    const timer=window.setTimeout(()=>setFailed(true),12000)
    script.onerror=()=>setFailed(true)
    const observer=new MutationObserver(()=>{
      const frame=container.querySelector("iframe")
      if(frame){
        frame.title=symbol+" share price chart"
        frame.onload=()=>{window.clearTimeout(timer);setFailed(false)}
      }
    })
    observer.observe(container,{childList:true,subtree:true})
    container.append(script)
    return ()=>{
      window.clearTimeout(timer)
      observer.disconnect()
      container.replaceChildren()
    }
  },[symbol])
  return <>
    <div className="tradingview-widget-container" hidden={failed} ref={host}>
      <div className="tradingview-widget-container__widget"/>
    </div>
    {failed && <p role="status">Chart unavailable. Open TradingView below for {symbol} prices.</p>}
  </>
}
