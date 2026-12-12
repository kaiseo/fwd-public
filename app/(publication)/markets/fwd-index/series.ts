import latest from "@/lib/editorial/latest-comparison.json"

const {dates,levels,ndx}=latest

export const signed=(n:number)=>(n>0?"+":"")+n.toFixed(2)

export function indexSeries(period:number){
  const days=dates.slice(-period-1)
  const series=[levels,ndx].map(values=>{
    const view=values.slice(-period-1)
    return view.map(value=>100*(value/view[0]-1))
  })
  return {days,series,level:levels[levels.length-1].toFixed(2)}
}
