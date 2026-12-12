"use client"

import {useState} from "react"
import latest from "@/lib/editorial/latest-comparison.json"
import {indexSeries,signed} from "./series"

const {levels,ndx}=latest

export function IndexChart(){
  const [period,setPeriod]=useState(12)
  const [cursor,setCursor]=useState<number|null>(null)
  const {days,series,level}=indexSeries(period)
  const min=Math.floor(Math.min(...series.flat())/5)*5
  const max=Math.max(min+5,Math.ceil(Math.max(...series.flat())/5)*5)
  const y=(value:number)=>100*(max-value)/(max-min)
  const i=cursor??period
  const label=days[i]+", FWD "+signed(series[0][i])+"%, Nasdaq-100 "+signed(series[1][i])+"%"
  return <>
    <div className="sector-period">
      <div className="periods" role="group" aria-label="Return period">
        {[1,3,6,12].map(n=><button key={n} aria-pressed={n===period} onClick={()=>{setPeriod(n);setCursor(null)}}>{n}M</button>)}
      </div>
      <span>{days[0]} – {days[period]}</span>
    </div>
    <figure className="performance">
      <figcaption>FWD level · {days[period]} <b>{level}</b></figcaption>
      <div className="index-key" aria-live="polite">
        <div>FWD AI Index<strong>{signed(series[0][period])}%</strong></div>
        <div>Nasdaq-100<strong>{signed(series[1][period])}%</strong></div>
        <div>Gap<strong>{signed(series[0][period]-series[1][period])} pp</strong></div>
      </div>
      <div className="plot" onPointerLeave={e=>{if(e.pointerType==="mouse")setCursor(null)}}>
        {[...new Set([max,0,min])].map(v=><span key={v} style={{top:y(v)+"%"}}>{v}%</span>)}
        <svg viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true">
          {series.map((line,k)=><polyline key={k} vectorEffect="non-scaling-stroke" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray={k?"6 4":undefined} points={line.map((value,j)=>j*600/period+","+y(value)).join(" ")}/>)}
        </svg>
        <input className="chart-slider" type="range" min={0} max={period} value={i} aria-label="Inspect month-end returns" aria-valuetext={label}
          onChange={e=>setCursor(Number(e.target.value))} onFocus={()=>setCursor(v=>v??period)} onBlur={()=>setCursor(null)}
          onPointerMove={e=>{
            if(e.pointerType!=="mouse")return
            const rect=e.currentTarget.getBoundingClientRect()
            setCursor(Math.max(0,Math.min(period,Math.round(period*(e.clientX-rect.left)/rect.width))))
          }}/>
        {cursor!==null && <div className="chart-marker" aria-hidden="true" style={{left:100*i/period+"%"}}>
          <div style={{transform:"translateX(-"+100*i/period+"%)"}}>{days[i]}<div>FWD {signed(series[0][i])}%</div><div>NDX {signed(series[1][i])}%</div></div>
        </div>}
      </div>
      <div className="months">{days.map((day,j)=>j%Math.ceil(period/4)===0 && <span key={day}>{day.slice(2,7)}</span>)}</div>
    </figure>
    <details><summary>Monthly values</summary>
      <table><thead><tr><th>Date</th><th>FWD level</th><th>NDX level</th></tr></thead>
        <tbody>{days.map((day,j)=><tr key={day}><td>{day}</td><td>{levels.at(j-period-1)?.toFixed(2)}</td><td>{ndx.at(j-period-1)?.toFixed(2)}</td></tr>)}</tbody>
      </table>
    </details>
  </>
}
