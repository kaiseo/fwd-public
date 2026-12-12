import Link from "next/link"

export type GuideEntry = { href:string; title:string; summary:string; topic?:string; count?:number }

export function GuideIndex({entries}:{entries:GuideEntry[]}) {
  return <ul className="guide-results">{entries.map(entry => <li key={entry.href}>
    <Link href={entry.href}>
      <div>
        {entry.topic && <small>{entry.topic}</small>}
        <h2>{entry.title}</h2>
        <p>{entry.summary}</p>
        {entry.count !== undefined && <small>{entry.count} {entry.count===1?"guide":"guides"}</small>}
      </div>
      <span aria-hidden="true">↗</span>
    </Link>
  </li>)}</ul>
}
