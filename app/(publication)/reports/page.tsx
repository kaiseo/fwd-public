import Link from "next/link"
import { CategoryNav } from "../breadcrumbs"
import type { Metadata } from "next"
import { siteOrigin } from "@/lib/editorial/reports"
import { ReportCollection } from "../report-collection"
import { SponsorSlot } from "../sponsor-slot"

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: "Reports | FWD",
  description: "Browse FWD’s reporting on how AI changes work, business, and commerce.",
  alternates: { canonical: "/reports" },
}

export default function ReportsPage() {
  return <main id="content" className="reports-index">
    <div className="archive-heading">
      <h1 className="collection-title">Reports</h1>
      <Link className="saved-destination" href="/saved">
        <svg aria-hidden="true" width="14" height="16" viewBox="0 0 16 18" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M2 2h12v14l-6-4-6 4Z" />
        </svg>Saved reports
      </Link>
    </div>
    <CategoryNav />
    <ReportCollection archiveHeading="Published reports" />
    <SponsorSlot placement="archive" />
  </main>
}
