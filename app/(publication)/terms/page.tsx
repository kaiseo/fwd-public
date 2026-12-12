import { Info, metadataFor } from "../directory"
const intro = "Guidelines for using FWD reporting, research and market data."
export const metadata = metadataFor("/terms","Terms",intro)
export default function Terms() {
  return <Info title="Terms of use" intro={intro}>
    <section><h2>Sharing our work</h2><p>Share links to the original page. When quoting FWD, credit the publication and link to the source. Please contact us about republication, translation or commercial licensing. Third-party material may have separate terms.</p></section>
    <section><h2>Using data</h2><p>FWD provides general information. Quotes may be delayed, and survey results describe a specific period. Check the original source before making a decision. FWD does not provide personal investment advice.</p></section>
    <section><h2>External services</h2><p>External links and widgets may take you to services with their own terms. A sponsored placement identifies a commercial relationship and does not imply an editorial endorsement.</p></section>
  </Info>
}
