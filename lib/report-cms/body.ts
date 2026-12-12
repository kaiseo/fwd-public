export function reportLink(value: string) {
  if (/^\/(?!\/)[a-z0-9_/-]+(?:#[a-z0-9_-]+)?$/i.test(value)) return value
  try {
    const url = new URL(value)
    if (url.protocol === "https:" && !url.username && !url.password) return url.href
  } catch {
    return undefined
  }
}

export function reportImage(value: string) {
  return /^\/editorial\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.(?:avif|gif|jpe?g|png|webp)$/i.test(value)
    ? value : undefined
}

export type ReportBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "image"; src: string; alt: string; caption?: string; credit?: string }

const tableRow = (line: string) => line.trim().slice(1, -1).split("|").map(cell => cell.trim())
const bullet = /^(?:([-*])|(\d+)\.)\s+(.+)$/

export function parseReportBody(markdown: string): ReportBlock[] {
  const blocks: ReportBlock[] = []
  for (const group of markdown.trim().split(/\r?\n\s*\r?\n/)) {
    const lines = group.trim().split(/\r?\n/)
    const first = lines[0]
    if (!first) continue

    if (first.startsWith("## ")) {
      blocks.push({ type: "heading", text: first.slice(3).trim() })
      if (lines.length > 1) blocks.push({ type: "paragraph", text: lines.slice(1).join(" ") })
      continue
    }
    const image = /^!\[([^\]]+)\]\(([^\s]+)\)$/.exec(first)
    const src = image && reportImage(image[2])
    const caption = lines[1]?.match(/^Caption: (.+)$/)?.[1]
    const credit = lines[caption ? 2 : 1]?.match(/^Credit: (.+)$/)?.[1]
    if (src && lines.length === 1 + Number(!!caption) + Number(!!credit)) {
      blocks.push({ type: "image", src, alt: image[1], caption, credit })
      continue
    }

    if (lines.length >= 3 && lines.every(line => /^\|.+\|$/.test(line.trim()))) {
      const [headers, separators, ...rows] = lines.map(tableRow)
      if (headers.length <= 8 && headers.length > 1 && separators.every(cell => /^:?-{3,}:?$/.test(cell))
        && [separators, ...rows].every(row => row.length === headers.length)) {
        blocks.push({ type: "table", headers, rows })
        continue
      }
    }

    const items = lines.map(line => bullet.exec(line))
    if (items.every(item => item && !!item[2] === !!items[0]?.[2])) {
      blocks.push({ type: "list", ordered: !!items[0]?.[2], items: items.map(item => item![3]) })
      continue
    }
    blocks.push({ type: "paragraph", text: lines.join(" ") })
  }
  return blocks
}
