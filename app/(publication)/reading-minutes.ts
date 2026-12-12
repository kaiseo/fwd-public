import type { Report } from "@/lib/editorial/reports"

export function readingMinutes(report: Report) {
  const markdown = report.markdownBody && !report.body.length
  const readingText = markdown ? report.markdownBody! : report.body.flatMap(section =>
    [section.heading,...section.paragraphs.map(block=>typeof block==="string"?block:block.caption || "")]
  ).join(" ")
  const words = [report.lead,readingText].join(" ").replace(/\]\([^)]+\)/g,"]").match(/[\p{L}\p{N}]+/gu)
  return Math.max(1,Math.ceil((words?.length || 0)/220))
}
