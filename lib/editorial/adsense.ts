import type { SponsorPlacement } from "./sponsors"

export function adSensePublisherId() {
  const id = process.env.FWD_ADSENSE_PUBLISHER_ID?.trim()
  return id && /^ca-pub-[0-9]{16}$/.test(id) ? id : undefined
}

export function adSenseSlot(placement: SponsorPlacement) {
  if (process.env.FWD_ADSENSE_ENABLED !== "1") return undefined
  const publisherId = adSensePublisherId()
  const slotId = process.env[`FWD_ADSENSE_${placement.toUpperCase().replaceAll("-", "_")}_SLOT_ID`]?.trim()
  return publisherId && slotId && /^[0-9]+$/.test(slotId)
    ? { publisherId, slotId }
    : undefined
}
