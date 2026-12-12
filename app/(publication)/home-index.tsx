import Link from "next/link"
import {indexSeries,signed} from "./markets/fwd-index/series"

export function HomeIndex(){
  const {days,series,level}=indexSeries(12)
  const min=Math.min(...series.flat())
  const span=Math.max(...series.flat())-min || 1
  const y=(n:number)=>48-44*(n-min)/span
  return <Link className="home-index" href="/markets/fwd-index">
    <div className="index-name"><strong>FWD AI Index</strong>
      <small>Backtest · <time dateTime={days[12]}>{days[12]}</time></small>
    </div>
    <b>{level}</b>
    <svg viewBox="0 0 240 52" preserveAspectRatio="none" aria-hidden="true">
      <path d={"M0 "+y(0)+"H240"} stroke="#414858"/>
      {series.map((line,k)=><polyline key={k} vectorEffect="non-scaling-stroke" fill="none"
        stroke={k?"#60dec2":"#89a4ff"} strokeWidth={k?1.6:2.3} strokeDasharray={k?"4 3":undefined}
        points={line.map((value,j)=>j*20+","+y(value)).join(" ")}/>)}
    </svg>
    <div className="index-returns">
      <span>FWD · 12M <strong>{signed(series[0][12])}%</strong></span>
      <span>Nasdaq-100 · 12M <strong>{signed(series[1][12])}%</strong></span>
    </div>
    <span className="index-open">View index <span aria-hidden="true">↗</span></span>
  </Link>
}
