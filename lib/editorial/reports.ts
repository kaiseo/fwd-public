import { deskReports } from "./desk-reports"

export type Channels = Partial<Record<"Instagram" | "Medium" | "LinkedIn", string>>
export const socialProfiles: Channels = {}

export interface ReportFigureData {
  src: string
  alt: string
  width: number
  height: number
  caption?: string
  credit?: string
}

export interface Report {
  slug: string
  title: string
  subtitle: string
  summary: string
  category: string
  lead?: string
  body: { heading: string; paragraphs: (string | ReportFigureData)[] }[]
  markdownBody?: string
  deskRevision?: number
  sources: { title: string; url: string }[]
  status: "preview" | "published"
  publishedAt?: string
  shareTitle?: string
  shareDescription?: string
  shareImageAlt?: string
  shareImage: string
  illustration?: { desktop: string; mobile: string }
  imageAlt: string
  channels: Channels
}

export const reports: Report[] = deskReports
const bankRun = reports.find(report => report.slug === "ai-agents-bank-run")
if (!bankRun) throw new Error("Missing FWD featured report")
export const featuredReport: Report = bankRun
export const reportPath = (report: Report) => "/reports/" + report.slug
export function publishedReports(collection = reports) {
  return collection.filter(report => report.status === "published").sort((a, b) =>
    (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""))
}
export const siteOrigin = new URL(process.env.FWD_PUBLIC_SITE_URL || process.env.APP_BASE_URL ||
  "https://businessafterai.com")
