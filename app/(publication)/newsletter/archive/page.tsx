import { Breadcrumbs } from "../../breadcrumbs"
import { Directory, issues, metadataFor } from "../../directory"
import { Results } from "../../results"
import Link from "next/link"

const intro = "FWD briefings on the decisions behind AI adoption."
export const metadata = metadataFor("/newsletter/archive","Newsletter archive",intro)
export default function Archive() {
  return <Directory breadcrumb={<Breadcrumbs steps={[["Newsletter","/newsletter"],["Archive","/newsletter/archive"]]} />} title="Newsletter archive" intro={intro}>
    {issues.length ? <Results items={issues.map(issue=>({...issue,section:"Newsletter"}))} /> :
      <p>No published editions are listed yet. Explore the sample below.</p>}
    <Results items={[{title:"Who can stop an AI payment?",section:"Sample issue",href:"/newsletter#sample-issue",summary:"When a rumor spreads, should an agent still have permission to move a customer’s entire balance?"}]} />
    <Link className="directory-link" href="/newsletter">Explore the newsletter →</Link>
  </Directory>
}
