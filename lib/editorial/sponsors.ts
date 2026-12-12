export type SponsorPlacement = "home" | "report" | "archive" | "tracker" | "adoption" | "field-guide" | "latest" | "markets"

type Sponsor = {
  name: string
  description: string
  href: string
  linkLabel?: string
}

export const sponsors: Partial<Record<SponsorPlacement, Sponsor>> = {}
