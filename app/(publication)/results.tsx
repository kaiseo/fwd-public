import { Follow } from "./watchlist/controls"
import Link from "next/link"
import type { Entry } from "./directory"

export function Results({items}:{items:(Entry & {symbol?:string})[]}) {
  return <ul className="directory-list">{items.map(item => <li key={item.href}>
    <Link href={item.href}>
      <div>{item.section}{item.date && <time dateTime={item.date}>{item.date}</time>}</div>
      <div><h2>{item.title}</h2><p>{item.summary}</p></div><span aria-hidden="true">↗</span>
    </Link>
    {item.symbol && <Follow id={item.symbol} label={item.symbol}/>}
  </li>)}</ul>
}
