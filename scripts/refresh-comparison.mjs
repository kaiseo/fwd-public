import {readFile,writeFile,rename} from "node:fs/promises"
import assert from "node:assert/strict"
const file="lib/editorial/latest-comparison.json"
const ids={NVDA:1045810,AVGO:1730168,MSFT:789019,AMZN:1018724,GOOGL:1652044,PLTR:1321655,AMD:2488,ADBE:796343,INTU:896878}
const iso=d=>d.toISOString().slice(0,10)
async function get(url){
  const response=await fetch(url,{headers:{"User-Agent":"FWD businessafterai.com kai@klaps.io"},signal:AbortSignal.timeout(8000)})
  if(!response.ok) throw Error(response.status+" "+new URL(url).hostname)
  return response.json()
}
async function refresh(){
  const now=new Date()
  const months=Array.from({length:13},(_,i)=>iso(new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()-13+i,1))).slice(0,7))
  const output={dates:[],stocks:{}}
  async function getCloses(symbol){
    const quote=(await get("https://query1.finance.yahoo.com/v8/finance/chart/"+encodeURIComponent(symbol)+"?range=2y&interval=1d")).chart.result[0]
    assert(quote.meta.symbol===symbol && quote.meta.currency==="USD")
    const dates=quote.timestamp.map(t=>iso(new Date(t*1000)))
    const indexes=months.map(month=>dates.findLastIndex(date=>date.startsWith(month)))
    const closes=indexes.map(i=>{
      const price=quote.indicators.quote[0].close[i]
      assert(Number.isFinite(price) && price>0 && Number(dates[i].slice(-2))>=26)
      return Number(price.toFixed(2))
    })
    const ends=indexes.map(i=>dates[i])
    if(!output.dates.length)output.dates=ends
    assert.deepEqual(ends,output.dates)
    return closes
  }
  output.ndx=await getCloses("^NDX")
  for(const [symbol,id] of Object.entries(ids)){
    const cik=String(id).padStart(10,"0")
    const facts=(await get("https://data.sec.gov/api/xbrl/companyfacts/CIK"+cik+".json")).facts["us-gaap"]
    function annual(key){
      return facts[key].units.USD.filter(x=>{
        const days=(Date.parse(x.end)-Date.parse(x.start))/86400000
        return x.form==="10-K" && x.fp==="FY" && days>=350 && days<=375 && x.filed<=iso(now)
      }).sort((a,b)=>b.end.localeCompare(a.end)||b.filed.localeCompare(a.filed))
    }
    const net=annual(["AVGO","PLTR"].includes(symbol)?"ProfitLoss":"NetIncomeLoss")[0]
    const spend=annual(["NVDA","AMZN"].includes(symbol)?"PaymentsToAcquireProductiveAssets":"PaymentsToAcquirePropertyPlantAndEquipment")
      .find(x=>x.start===net.start && x.end===net.end && x.accn===net.accn)
    assert(spend?.val>0 && Number.isFinite(net.val) && /^\d{10}-\d{2}-\d{6}$/.test(net.accn))
    const closes=await getCloses(symbol)
    output.stocks[symbol]={start:net.start,end:net.end,net:net.val/1e6,spend:spend.val/1e6,closes,
      url:"https://www.sec.gov/Archives/edgar/data/"+id+"/"+net.accn.replaceAll("-","")+"/"+net.accn+"-index.html"}
  }
  const previous=await readFile(file,"utf8").catch(()=>null)
  if(previous){
    const prior=JSON.parse(previous)
    assert(output.dates.at(-1)>=prior.dates.at(-1))
    for(const symbol of Object.keys(prior.stocks))assert(output.stocks[symbol].end>=prior.stocks[symbol].end)
  }
  const prior=previous && JSON.parse(previous)
  const start=output.dates[0]
  const anchor=prior?.dates.indexOf(start) ?? -1
  const base=start==="2025-11-28"?100:prior?.levels?.[anchor]
  assert(Number.isFinite(base) && base>0,"Missing overlapping FWD index base")
  output.levels=[base]
  for(let i=1;i<output.dates.length;i++){
    const stocks=Object.values(output.stocks)
    const factor=stocks.reduce((sum,{closes})=>sum+closes[i]/closes[i-1],0)/stocks.length
    output.levels.push(output.levels[i-1]*factor)
  }
  await writeFile(file+".tmp",JSON.stringify(output,null,2)+"\n")
  await rename(file+".tmp",file)
  console.log("Comparison refreshed through",output.dates.at(-1))
}
try{await refresh()}catch(error){
  console.warn("Comparison refresh failed, retaining saved snapshot:",error.message)
  await readFile(file)
  if(process.argv.includes("--strict"))process.exitCode=1
}
