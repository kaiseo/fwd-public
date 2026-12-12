import Link from "next/link"

export function LibraryNav({active}: {active: "/saved" | "/watchlist"}) {
  return <nav aria-label="Reading library" className="library-nav">
    <Link href="/saved" aria-current={active === "/saved" ? "page" : undefined}>Saved reports</Link>
    <Link href="/watchlist" aria-current={active === "/watchlist" ? "page" : undefined}>My watchlist</Link>
  </nav>
}
