import { Info, metadataFor } from "../directory"
const intro = "How information moves when you read FWD, use a market widget or subscribe."
export const metadata = metadataFor("/privacy","Privacy",intro)
export default function Privacy() {
  return <Info title="Privacy" intro={intro}>
    <section><h2>Reading and search</h2><p>Our hosting provider receives request details such as your IP address, browser and requested URL to deliver the site. Search filters run in your browser. Opening a result saves up to four recent searches in this tab. Select Clear in search to remove them. A search included in a URL may appear in browser history or request logs.</p></section>
    <section id="analytics"><h2>Optional analytics</h2><p>If you allow analytics, FWD uses Google Analytics to count page views and understand referral sources. Google receives device and browser information and may place analytics cookies. FWD does not send newsletter emails or URL search terms to Google Analytics. Change your choice at any time using Analytics settings in the footer. <a href="https://policies.google.com/technologies/partner-sites">How Google uses information from sites that use its services</a>.</p></section>
    <section><h2>Saved reports</h2><p>My watchlist stores selected symbols and topics in your browser. Selecting a company loads its symbol through TradingView. Deselect items to remove them. The reading theme is saved locally so it applies when you return. Optional reading history records up to 20 report paths and section names locally. Turn it off in Saved reports to erase that history. Saving a report stores its path in this browser. Remove individual items from Saved reports or clear site data to erase the list.</p></section>
    <section><h2>Email</h2><p>Our subscription form sends your email address to Buttondown for newsletter delivery. Use the unsubscribe link in a briefing to stop delivery. If you email us directly, we receive your address and message so we can respond.</p></section>
    <section><h2>Market data and advertising</h2><p>Loading a TradingView widget connects your browser to TradingView. If Google ads are enabled, ad requests may also share device and network information with Google. These providers may use cookies or similar storage.</p></section>
    <section><h2>Questions and requests</h2><p>Contact FWD about access, correction or deletion. Identify the service and email address involved without sending passwords or sensitive records.</p></section>
  </Info>
}
