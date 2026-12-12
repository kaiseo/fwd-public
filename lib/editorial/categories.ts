import { publishedReports } from "./reports"

export function categorySlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}
export const categoryPath = (name: string) => "/reports/category/" + categorySlug(name)
export const categories = [...new Set(publishedReports().map(report => report.category))].sort()
