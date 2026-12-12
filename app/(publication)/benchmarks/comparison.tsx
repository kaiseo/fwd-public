"use client"

import {useState} from "react"
import {models} from "@/lib/editorial/intelligence-data"

const tests = ["SWE-Bench Pro", "Terminal-Bench", "GPQA Diamond"]
const fullNames = ["SWE-Bench Pro (Public)", "Terminal-Bench 2.0", "GPQA Diamond"]
const usd = new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"})
export function Comparison(){
  const [test,setTest] = useState(0)
  return <>
    <div className="directory-filters" role="group" aria-label="Evaluation">
      {tests.map((name,i)=><button key={name} aria-label={fullNames[i]} aria-pressed={test===i} onClick={()=>setTest(i)}>{name}</button>)}
    </div>
    <div className="scoreboard" aria-live="polite">
      <div className="score-head"><span>Model</span><span>Score</span><span>Input / 1M</span><span>Output / 1M</span></div>
      {models.map(model=><article key={model.name}>
        <h2>{model.name}</h2>
        <div className="score-result"><div className="score-track" aria-hidden="true"><div style={{width:model.scores[test]+"%"}} /></div>
        <strong>{model.scores[test].toFixed(1)}%</strong></div>
        <span><small>Input </small>{usd.format(model.input)}</span>
        <span><small>Output </small>{usd.format(model.output)}</span>
      </article>)}
      <p>{fullNames[test]} · USD per million tokens</p>
    </div>
  </>
}
