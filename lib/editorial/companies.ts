export const companies = [
  ["NVDA","NVIDIA","Chips","GPUs and networking for AI computing."],
  ["AVGO","Broadcom","Chips","Custom accelerators and data center connectivity."],
  ["MSFT","Microsoft","Cloud","Azure infrastructure and Copilot software."],
  ["AMZN","Amazon","Cloud","AWS computing capacity and managed model services."],
  ["GOOGL","Alphabet","Cloud","Google Cloud, Gemini and custom processors."],
  ["PLTR","Palantir","Enterprise software","AI tools for operational decisions."],
  ["AMD","AMD","Chips","Instinct accelerators for data center AI workloads."],
  ["ADBE","Adobe","Enterprise software","Firefly tools for generating and editing creative work."],
  ["INTU","Intuit","Enterprise software","QuickBooks AI tools for accounting and bookkeeping."],
] as const

export const questions = {
  AMD:"How much data center revenue comes from accelerators versus server CPUs?",
  ADBE:"How many creative customers pay for additional generative credits?",
  INTU:"Does AI-assisted bookkeeping change the cost of serving small businesses?",
  NVDA:"How much of data center growth comes from networking versus compute?",
  AVGO:"Are more customers deploying custom chips at scale?",
  MSFT:"How much of Azure growth does Microsoft attribute to AI services?",
  AMZN:"How is AWS operating income moving as infrastructure spending rises?",
  GOOGL:"How does Google Cloud’s operating margin change as AI capacity expands?",
  PLTR:"How many new commercial customers move from pilots to larger contracts?",
}

export const companyPath = (symbol:string) => "/companies/" + symbol.toLowerCase()
