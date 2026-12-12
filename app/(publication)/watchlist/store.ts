"use client"

import {useMemo,useSyncExternalStore} from "react"
import {companies} from "@/lib/editorial/companies"

export const key="fwd.watchlist.v1"
export function read(){
  try {return localStorage.getItem(key) ?? "[]"} catch {return "blocked"}
}
export function parse(raw:string):string[]{
  try {
    const list=JSON.parse(raw)
    if(Array.isArray(list)) return list.filter(value=>typeof value==="string")
  } catch { /* Ignore invalid stored data. */ }
  return []
}
function subscribe(update:()=>void){
  window.addEventListener("storage",update)
  window.addEventListener("watchlist-change",update)
  return ()=>{
    window.removeEventListener("storage",update)
    window.removeEventListener("watchlist-change",update)
  }
}
export function useList(){
  const raw=useSyncExternalStore(subscribe,read,()=>null)
  return useMemo(()=>raw===null?null:parse(raw),[raw])
}

export function useSymbols(list:string[]|null){
  return useMemo(()=>companies.map(([symbol])=>symbol).filter(symbol=>list?.includes(symbol)),[list])
}
