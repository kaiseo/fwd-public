export const destinations = [
  {href:"/benchmarks", label:"AI Benchmarks", summary:"Compare GPT-5.4, mini and nano on coding, science and token costs."},
  {href:"/regulation", label:"AI Regulation", summary:"EU AI Act and California SB 53 milestones for developers and deployers."},
  {href:"/funding", label:"AI Funding", summary:"Anthropic and OpenAI funding rounds, valuations and Google’s acquisition of Wiz."},
]

export const models = [
  {name:"GPT-5.4", scores:[57.7,75.1,93], input:2.50, output:15},
  {name:"GPT-5.4 mini", scores:[54.4,60,88], input:0.75, output:4.5},
  {name:"GPT-5.4 nano", scores:[52.4,46.3,82.8], input:0.2, output:1.25},
]

const commission = "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai"
export const regulation = [
  {date:"2025-09-29", group:"California", status:"Signed", title:"Frontier AI transparency law",
   detail:"California’s governor signed SB 53, which addresses safety disclosures and incident reporting by covered frontier AI developers. This date marks the signing.",
   sources:[["Governor of California","https://www.gov.ca.gov/2025/09/29/governor-newsom-signs-sb-53-advancing-californias-world-leading-artificial-intelligence-industry/"]]},
  {date:"2025-08-02", group:"European Union", status:"Application began", title:"General-purpose AI models",
   detail:"The AI Act’s governance rules and obligations for general-purpose models began to apply. Transition periods depend on when a model entered the market.",
   sources:[["European Commission",commission]]},
  {date:"2025-02-02", group:"European Union", status:"Application began", title:"AI literacy and prohibited practices",
   detail:"The first phase of the AI Act brought restrictions on certain uses of AI and literacy obligations for providers and deployers into effect.",
   sources:[["European Commission",commission]]},
]

export const funding = [
  {date:"2026-05-28", group:"Funding rounds", status:"Series H", title:"Anthropic", amount:"$65B", basis:"$965B post-money",
   detail:"Anthropic announced its Series H round. The valuation includes the capital raised in this round.",
   sources:[["Anthropic","https://www.anthropic.com/news/series-h"]]},
  {date:"2026-03-31", group:"Funding rounds", status:"Round closed", title:"OpenAI", amount:"$122B", basis:"$852B post-money",
   detail:"OpenAI reported committed capital at closing. The announcement does not establish how much cash was received on that date.",
   sources:[["OpenAI","https://openai.com/index/accelerating-the-next-phase-ai/"]]},
  {date:"2026-03-11", group:"Acquisitions", status:"Completed", title:"Google acquires Wiz", amount:"$32B", basis:"Agreement value",
   detail:"Google completed its purchase of cloud security company Wiz. The value shown comes from the March 2025 agreement and was subject to closing adjustments.",
   sources:[["Google agreement","https://blog.google/company-news/inside-google/company-announcements/google-agreement-acquire-wiz/"],["Closing announcement","https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/wiz-acquisition/"]]},
]
