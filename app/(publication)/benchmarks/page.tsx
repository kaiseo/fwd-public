import {Directory,metadataFor} from "../directory"
import {IntelligenceNav} from "../intelligence"
import {Comparison} from "./comparison"

const intro = "OpenAI · GPT-5.4 · Mar 17, 2026"
export const metadata = metadataFor("/benchmarks","AI Benchmarks",intro)
export default function Benchmarks(){
  return <Directory title="AI Benchmarks" intro={intro}>
    <IntelligenceNav active="/benchmarks" />

    <Comparison />
    <details className="method"><summary>Methodology & sources</summary>
    <p>OpenAI evaluation · March 17, 2026 · Extra-high reasoning effort</p>
    <p>Scores come from OpenAI’s own tests. Compare models within one test. Scores across different tasks use different criteria. Prices are standard short-context API rates in USD per million uncached input or output tokens. Tool calls and discounts are excluded.</p>
    <div className="intel-links">
      <a href="https://openai.com/index/introducing-gpt-5-4-mini-and-nano/">Evaluation results ↗</a>
      <a href="https://developers.openai.com/api/docs/pricing/">Check current pricing ↗</a>
    </div>
    </details>
  </Directory>
}
