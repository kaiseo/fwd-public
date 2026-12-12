import { parseReportBody, reportLink, type ReportBlock } from "@/lib/report-cms/body"

const inline = /\[([^\]\n]+)\]\(([^\s)]+)\)|\*\*([^*]+)\*\*/g

function inlineText(text: string) {
  const parts = []
  let offset = 0
  for (const match of text.matchAll(inline)) {
    const index = match.index
    parts.push(text.slice(offset, index))
    const url = match[2] && reportLink(match[2])
    if (url) parts.push(<a key={index} href={url}>{match[1]}</a>)
    else if (match[3]) parts.push(<strong key={index}>{match[3]}</strong>)
    else parts.push(match[0])
    offset = index + match[0].length
  }
  parts.push(text.slice(offset))
  return parts
}

function BodyBlock({ block, assetOrigin }: { block: Exclude<ReportBlock, { type: "heading" }>; assetOrigin: string }) {
  if (block.type === "paragraph") return <p>{inlineText(block.text)}</p>
  if (block.type === "list") {
    const List = block.ordered ? "ol" : "ul"
    return <List>{block.items.map((item, index) => <li key={index}>{inlineText(item)}</li>)}</List>
  }
  if (block.type === "image") return <figure className="report-figure">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={assetOrigin + block.src} alt={block.alt} loading="lazy" />
    {(block.caption || block.credit) && <figcaption>
      {block.caption && <span>{block.caption}</span>}
      {block.credit && <small>{block.credit}</small>}
    </figcaption>}
  </figure>
  return <div className="cms-table-scroll" tabIndex={0} role="region" aria-label="Report table">
    <table className="cms-report-table">
      <thead><tr>{block.headers.map((cell, index) => <th scope="col" key={index}>{inlineText(cell)}</th>)}</tr></thead>
      <tbody>{block.rows.map(([label, ...values], index) => <tr key={index}>
        <th scope="row">{inlineText(label)}</th>
        {values.map((cell, cellIndex) => <td key={cellIndex}>{inlineText(cell)}</td>)}
      </tr>)}</tbody>
    </table>
  </div>
}

export function ReportBody({ markdown, assetOrigin = "" }: { markdown: string; assetOrigin?: string }) {
  const sections: { heading?: string; blocks: Exclude<ReportBlock, { type: "heading" }>[] }[] = [{ blocks: [] }]
  for (const block of parseReportBody(markdown)) {
    if (block.type === "heading") sections.push({ heading: block.text, blocks: [] })
    else sections.at(-1)!.blocks.push(block)
  }
  let number = 0
  return sections.filter(section => section.heading || section.blocks.length).map(({ heading, blocks }, index) => (
    <section key={index}>
      {heading && <h2 id={"section-"+(++number)}>{heading}</h2>}
      {blocks.map((block, blockIndex) => <BodyBlock key={blockIndex} block={block} assetOrigin={assetOrigin} />)}
    </section>
  ))
}
