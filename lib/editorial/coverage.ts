import { companies } from "./companies"
import { publishedReports, reportPath } from "./reports"

// Only match editorial copy. References, URL strings and metadata can mention
// unrelated vendors. A mention is not a verified company event.
export const coverage = publishedReports().map(report => {
  const body = report.markdownBody?.split(/^##\s+sources\s*$/im)[0]
    ?? report.body.flatMap(section=>section.paragraphs.filter(block=>typeof block==="string")).join(" ")
  const text = [report.title,report.summary,report.lead,body].join(" ").replace(/\]\([^)]*\)/g,"]")
  const symbols = companies.filter(([symbol,name])=>{
    const names = name==="Alphabet" ? "Alphabet|Google" : name
    return new RegExp("\\b("+names+")\\b","i").test(text) || new RegExp("\\b"+symbol+"\\b").test(text)
  }).map(([symbol])=>symbol)
  return {title:report.title, href:reportPath(report), date:report.publishedAt, symbols}
})
