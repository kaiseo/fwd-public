import { sponsors, type SponsorPlacement } from "@/lib/editorial/sponsors"
import { adSenseSlot } from "@/lib/editorial/adsense"
import { AdSenseUnit } from "./adsense-unit"

export function SponsorSlot({ placement }: { placement: SponsorPlacement }) {
  const sponsor = sponsors[placement]
  const preview = !sponsor && process.env.FWD_SPONSOR_PREVIEW === "1"
  const ad = !sponsor && !preview && adSenseSlot(placement)
  if (ad) return <AdSenseUnit key={placement} placement={placement} {...ad} />
  if (!sponsor && !preview) return null

  return (
    <aside className={`sponsor-slot sponsor-slot--${placement}`} data-sponsor-slot={placement}
      aria-label={preview ? "Sponsor preview" : "Advertisement"}>
      <div className="sponsor-copy">
        <span className="sponsor-label">{preview ? "Sponsor preview" : "Sponsored by"}</span>
        <strong>{sponsor?.name ?? "Example sponsor"}</strong>
        <p>{sponsor?.description ?? "An example of how a sponsor message will appear on FWD."}</p>
      </div>
      {sponsor && <a href={sponsor.href} rel="sponsored">
        {sponsor.linkLabel ?? "Visit sponsor"} <span aria-hidden="true">↗</span>
      </a>}
    </aside>
  )
}
