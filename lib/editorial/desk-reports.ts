import type { Report } from './reports'

export const deskReports: Report[] = [
  {
    "slug": "mas-customer-agent-protocol",
    "title": "MAS flags trusted-information protocol for customer agents",
    "subtitle": "MAS says it will facilitate development of a protocol for exchanging trusted information about customer agents. Operators should treat this as a signal, not a compliance deadline.",
    "summary": "MAS says it will facilitate development of a protocol for exchanging trusted information about customer agents. Operators should treat this as a signal, not a compliance deadline.",
    "category": "AI & Finance",
    "lead": "",
    "body": [],
    "markdownBody": "In its 19 November 2026 keynote, the Monetary Authority of Singapore (MAS) said it would facilitate development of a “know your agent” protocol for trusted information exchange between customer agents and financial institutions. The information would cover an agent’s identity, whom it represents, its authority and mandate, and assurances about its provenance and reliability.\n\nMAS described how the protocol would work. Financial institutions could use the information to decide what an agent can access and on what terms. Product leaders should track development before committing to architecture or onboarding changes.\n\n## Open questions\n\nWill the protocol be voluntary or linked to supervisory expectations? What implementation timeline, if any, applies?\n\n## Sources\n\n1. [MAS keynote address, Singapore FinTech Festival 2026, paragraphs 51–53](https://www.mas.gov.sg/news/speeches/2026/keynote-address-by-md-at-the-singapore-fintech-festival-2026)",
    "sources": [
      {
        "title": "MAS keynote address, Singapore FinTech Festival 2026, paragraphs 51–53",
        "url": "https://www.mas.gov.sg/news/speeches/2026/keynote-address-by-md-at-the-singapore-fintech-festival-2026"
      }
    ],
    "status": "published",
    "publishedAt": "2026-12-12",
    "deskRevision": 1,
    "shareImage": "/editorial/fold-email.png",
    "imageAlt": "FWD Fold wordmark",
    "channels": {}
  },
  {
    "slug": "mas-ai-risk-guidelines",
    "publishedAt": "2026-12-12",
    "deskRevision": 1,
    "markdownBody": "The Monetary Authority of Singapore’s guidelines take effect on 7 October 2027. MAS says financial institutions should meet the expectations in sections 3 and 4 from that date and those in sections 5 and 6 by 7 October 2028.\n\n## Sources\n\n1. [Monetary Authority of Singapore, paragraph 5](https://www.mas.gov.sg/news/media-releases/2026/mas-sets-out-supervisory-expectations-on-responsible-ai-adoption-by-financial-institutions)",
    "title": "MAS sets phased timeline for responsible AI guidelines",
    "subtitle": "Financial institutions may put the guidelines into practice in phases. MAS sets out when it expects firms to meet each group of expectations.",
    "summary": "Financial institutions may put the guidelines into practice in phases. MAS sets out when it expects firms to meet each group of expectations.",
    "category": "AI & Finance",
    "lead": "",
    "body": [],
    "sources": [
      {
        "title": "Monetary Authority of Singapore, paragraph 5",
        "url": "https://www.mas.gov.sg/news/media-releases/2026/mas-sets-out-supervisory-expectations-on-responsible-ai-adoption-by-financial-institutions"
      }
    ],
    "status": "published",
    "shareImage": "/editorial/fold-email.png",
    "imageAlt": "FWD Fold wordmark",
    "channels": {}
  },
  {
    "slug": "ai-work-pilot-scorecard",
    "publishedAt": "2026-11-26",
    "deskRevision": 1,
    "markdownBody": "## Decide what counts as done\n\nPick a workflow and an outcome the team already cares about. For support, count a ticket as a durable resolution if it meets the same quality standard in both groups and has no same-issue repeat contact within seven days. Count a repeat contact even if it arrives as a new ticket or goes to a different agent. Wait for both groups to finish the same follow-up window before comparing them.\n\nBrynjolfsson, Li, and Raymond studied a phased rollout to 5,172 support agents. In the published analysis, workers with access to the assistant resolved 15% more issues per hour on average. The gains varied across workers. That makes case type and agent experience useful ways to break down the results of your own pilot. [1]\n\n## Count the time that moves downstream\n\nMeasure active human minutes for everyone who touches an assigned case. Include preparing the input, checking the answer, supervisor review, escalations, and corrections during follow-up. Track elapsed time separately if customers wait for a response. A tool can free up staff time and still leave a customer waiting longer.\n\nIn an early-2025 randomized study, METR found that 16 experienced open-source developers took 19% longer on real repository tasks when AI tools were allowed. Afterward, participants estimated AI had reduced their completion time. METR’s later experiment ran into selection and timing problems that made its speedup estimates unreliable. The early result describes those developers and tools. The gap between measured time and perceived time is a reason to log both in a pilot. [2, 3]\n\n## Run a comparison you can act on\n\nAssign eligible cases to the usual workflow or the AI-assisted workflow before anyone sees how the case turns out. Randomize within case type and experience level when both workflows can run side by side. If people need to share a queue or shift, assign by queue or shift and compare groups with similar case mixes. Record eligibility, assignments, AI use, and exceptions. Keep every assigned case in its original group, even when someone ignores or overrides the assistant.\n\nAgree on the minimum time saving worth acting on and the largest quality drop you would accept before the pilot begins. Use the same review rubric in both groups. Where possible, have reviewers score a sample without knowing how the reply was produced.\n\n## The pilot scorecard\n\nIllustrative numbers for one support queue. The two groups each have 100 assigned cases and the same seven-day follow-up window. These figures show how to read the scorecard.\n\n| Measure | Usual workflow | AI-assisted |\n| --- | ---: | ---: |\n| Assigned cases | 100 | 100 |\n| Durable resolutions | 90 | 86 |\n| Frontline handling minutes | 780 | 630 |\n| Review and rework minutes | 120 | 273 |\n| Total human minutes | 900 | 903 |\n| Human minutes per durable resolution | 10.0 | 10.5 |\n| Same-issue repeat contacts | 6% | 10% |\n| Quality review passes | 36 / 40 | 34 / 40 |\n\nDivide all human minutes in each group by its durable resolutions. Keep time spent on open, failed, and escalated cases in the numerator. Repeat contacts use all assigned cases as the denominator. Quality passes use only the cases sampled for review. Log case type and agent experience for each assignment, then repeat the comparison for groups with enough cases to interpret.\n\nThe AI group used 150 fewer frontline minutes and 153 more review and rework minutes. It cost about half a minute more per durable resolution. That result would send us back to the queue to find out which corrections consumed the time. If a larger pilot shows lower total human time and quality meets the agreed limits, expand to comparable cases. If the quality sample is too small to tell, gather more evidence before expanding.\n\n## Related FWD coverage\n\n- [Which support agents gain the most from an AI assistant?](https://businessafterai.com/reports/ai-support-resolution/)\n- [Review load in the FWD Field Guide](https://businessafterai.com/field-guide/work/review-load/)\n\n## Sources\n\n1. [Erik Brynjolfsson, Danielle Li, and Lindsey Raymond, “Generative AI at Work,” Quarterly Journal of Economics, 2025](https://doi.org/10.1093/qje/qjae044)\n2. [Joel Becker, Nate Rush, Beth Barnes, and David Rein, “Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity,” METR, July 2025](https://metr.org/Early_2025_AI_Experienced_OS_Devs_Study-paper.pdf)\n3. [Joel Becker, Nate Rush, Tom Cunningham, David Rein, and Khalid Mahamud, “We are Changing our Developer Productivity Experiment Design,” METR, February 2026](https://metr.org/blog/2026-02-24-uplift-update/)",
    "title": "How to tell whether AI actually saves your team time",
    "subtitle": "Time the work from first touch through review and rework. A pilot scorecard shows which gains survive once someone checks the result.",
    "summary": "Time the work from first touch through review and rework. A pilot scorecard shows which gains survive once someone checks the result.",
    "category": "Work",
    "lead": "An AI assistant writes a support reply in three minutes that used to take ten. A supervisor spends four minutes checking it, and another agent spends five sorting out a follow-up. The first reply was seven minutes faster. The team spent two minutes more. A pilot that stops its clock at Send will report a win.",
    "body": [],
    "sources": [
      {
        "title": "Erik Brynjolfsson, Danielle Li, and Lindsey Raymond, “Generative AI at Work,” Quarterly Journal of Economics, 2025",
        "url": "https://doi.org/10.1093/qje/qjae044"
      },
      {
        "title": "Joel Becker, Nate Rush, Beth Barnes, and David Rein, “Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity,” METR, July 2025",
        "url": "https://metr.org/Early_2025_AI_Experienced_OS_Devs_Study-paper.pdf"
      },
      {
        "title": "Joel Becker, Nate Rush, Tom Cunningham, David Rein, and Khalid Mahamud, “We are Changing our Developer Productivity Experiment Design,” METR, February 2026",
        "url": "https://metr.org/blog/2026-02-24-uplift-update/"
      }
    ],
    "status": "published",
    "shareImage": "/editorial/fold-email.png",
    "imageAlt": "FWD Fold wordmark",
    "channels": {}
  },
  {
    "slug": "ai-suggestion-retention",
    "publishedAt": "2026-11-23",
    "deskRevision": 1,
    "markdownBody": "## The click and the finished draft\n\nImagine a support agent accepts a suggested reply because the greeting and explanation are useful. Before sending, she corrects a delivery date the assistant inferred from an old order. The dashboard records an acceptance. The customer receives a corrected reply. The edit carries information that would disappear from an acceptance-only dashboard.\n\nResearchers built an editor that could capture that distinction. In CoAuthor, writers requested GPT-3 suggestions, chose whether to insert them, and could then revise the text. The project recorded these editing events across 1,445 creative and argumentative writing sessions with 63 writers. Its logs let researchers trace a suggestion beyond the insertion event. These were writing exercises. A support team would need to measure what happens in its own queue. [1]\n\n## The denominator changes after acceptance\n\nIn a separate essay experiment using the CoAuthor platform, participants accepted about 70% of their queries. Model-origin characters made up roughly 35% of the finished essays. The participants were asked to query the model at least five times. The two percentages count different things: one describes choices at the point of suggestion, while the other describes the composition of the final document. Neither figure tells a team what share of accepted suggestions survived intact. [2]\n\nSome edits matter far more than their length. Changing a delivery date could be the most important correction in a 200-word reply. A heavily rewritten suggestion might still have supplied the outline that helped the agent finish. An unchanged suggestion can still be wrong. Character retention describes what survived. Reviewing the final outcome tells the team whether that material belonged there.\n\n## What to measure before expanding the feature\n\nPick an endpoint the user cares about. In support, that might be a sent reply and a case that stays resolved through an agreed follow-up window. Start with a consented evaluation sample and record which suggestions appeared, which were accepted, what changed before sending, and whether the case reopened. Keep abandoned drafts visible in the sample. Restrict access to raw messages and use the minimum text needed for review.\n\nHave reviewers distinguish wording changes from factual corrections, policy corrections, and removed commitments. Then compare similar tasks with and without the feature. Track review time, final-answer quality, and repeat contacts alongside acceptance. If acceptance rises while review time also rises, inspect the edits before expanding the rollout. The decision is whether the team spends less time getting to a reliable answer.\n\n## Sources\n\n1. [Mina Lee, Percy Liang, and Qian Yang, CoAuthor, CHI 2022](https://www-cs.stanford.edu/~minalee/pdf/chi2022-coauthor.pdf)\n2. [Vishakh Padmakumar and He He, Does Writing with Language Models Reduce Content Diversity?, ICLR 2024, section 3](https://proceedings.iclr.cc/paper_files/paper/2024/file/02dec8877fb7c6aa9a79f81661baca7c-Paper-Conference.pdf)",
    "title": "What happens after a user accepts an AI suggestion?",
    "subtitle": "Follow accepted AI suggestions through revision and review to see what reaches the customer.",
    "summary": "An acceptance click tells a product team that a suggestion entered the workflow. Watching what reaches the customer shows whether it saved work, created work, or left an error behind.",
    "category": "Product",
    "lead": "An acceptance click tells a product team that a suggestion entered the workflow. Watching what reaches the customer shows whether it saved work, created work, or left an error behind.",
    "body": [
      {
        "heading": "The click and the finished draft",
        "paragraphs": [
          "Imagine a support agent accepts a suggested reply because the greeting and explanation are useful. Before sending, she corrects a delivery date the assistant inferred from an old order. The dashboard records an acceptance. The customer receives a corrected reply. The edit carries information that would disappear from an acceptance-only dashboard.",
          "Researchers built an editor that could capture that distinction. In CoAuthor, writers requested GPT-3 suggestions, chose whether to insert them, and could then revise the text. The project recorded these editing events across 1,445 creative and argumentative writing sessions with 63 writers. Its logs let researchers trace a suggestion beyond the insertion event. These were writing exercises. A support team would need to measure what happens in its own queue. [1]"
        ]
      },
      {
        "heading": "The denominator changes after acceptance",
        "paragraphs": [
          "In a separate essay experiment using the CoAuthor platform, participants accepted about 70% of their queries. Model-origin characters made up roughly 35% of the finished essays. The participants were asked to query the model at least five times. The two percentages count different things: one describes choices at the point of suggestion, while the other describes the composition of the final document. Neither figure tells a team what share of accepted suggestions survived intact. [2]",
          "Some edits matter far more than their length. Changing a delivery date could be the most important correction in a 200-word reply. A heavily rewritten suggestion might still have supplied the outline that helped the agent finish. An unchanged suggestion can still be wrong. Character retention describes what survived. Reviewing the final outcome tells the team whether that material belonged there."
        ]
      },
      {
        "heading": "What to measure before expanding the feature",
        "paragraphs": [
          "Pick an endpoint the user cares about. In support, that might be a sent reply and a case that stays resolved through an agreed follow-up window. Start with a consented evaluation sample and record which suggestions appeared, which were accepted, what changed before sending, and whether the case reopened. Keep abandoned drafts visible in the sample. Restrict access to raw messages and use the minimum text needed for review.",
          "Have reviewers distinguish wording changes from factual corrections, policy corrections, and removed commitments. Then compare similar tasks with and without the feature. Track review time, final-answer quality, and repeat contacts alongside acceptance. If acceptance rises while review time also rises, inspect the edits before expanding the rollout. The decision is whether the team spends less time getting to a reliable answer."
        ]
      }
    ],
    "sources": [
      {
        "title": "Mina Lee, Percy Liang, and Qian Yang, CoAuthor, CHI 2022",
        "url": "https://www-cs.stanford.edu/~minalee/pdf/chi2022-coauthor.pdf"
      },
      {
        "title": "Vishakh Padmakumar and He He, Does Writing with Language Models Reduce Content Diversity?, ICLR 2024, section 3",
        "url": "https://proceedings.iclr.cc/paper_files/paper/2024/file/02dec8877fb7c6aa9a79f81661baca7c-Paper-Conference.pdf"
      }
    ],
    "status": "published",
    "shareImage": "/editorial/fold-email.png",
    "shareImageAlt": "FWD Fold wordmark",
    "imageAlt": "FWD Fold wordmark",
    "channels": {}
  },
  {
    "slug": "ai-support-resolution",
    "publishedAt": "2026-11-22",
    "deskRevision": 1,
    "markdownBody": "## Count the resolution\n\nErik Brynjolfsson, Danielle Li, and Lindsey Raymond studied the rollout of an AI assistant to customer support workers. In their published analysis, agents with access resolved about 15% more issues per hour on average. Researchers traced the increase to shorter chats, more chats handled per hour, and a small improvement in the share resolved. [1]\n\nThose measures lead to different buying decisions. A system that only shortens conversations could leave another shift to finish the work. Counting resolutions brings the unit of measurement closer to what the customer came for.\n\n## Look beyond the average\n\nThe gains varied by worker, with less experienced and lower-performing agents benefiting most. One interpretation is that a suggestion can put a useful response within reach of a newcomer who has yet to encounter that problem. The same suggestion can offer little to a colleague who already knows the answer. [1]\n\nFor a buyer, the implication is to test where the team actually needs help. A pilot staffed exclusively by senior volunteers could miss a benefit to new hires. A trial restricted to onboarding could overstate the return on assigning a license to everyone.\n\n## Before buying the next seat\n\nChoose comparable queues and record tenure, case type, resolved cases per staffed hour, and repeat contacts over a stated follow-up period. Include the supervisor time spent correcting replies. A change in those numbers helps distinguish a faster first answer from a customer problem that stays solved.\n\nThe study measured performance in a particular workplace. A team making a staffing decision still needs its own demand forecast, quality checks, and evidence about which cases the assistant can handle.\n\n## Sources\n\n1. [Brynjolfsson, Li, and Raymond, “Generative AI at Work,” Quarterly Journal of Economics, May 2025](https://doi.org/10.1093/qje/qjae044)",
    "title": "Which support agents gain the most from an AI assistant?",
    "subtitle": "A customer-support study measured a 15% average gain in issues resolved per hour. The gains varied substantially across workers.",
    "summary": "A customer-support study measured a 15% average gain in issues resolved per hour. The gains varied substantially across workers.",
    "category": "Work",
    "lead": "A support director deciding who gets the next seat license has a better question than how quickly an assistant writes. How many customer problems does an agent actually close in an hour, and whose performance changes?",
    "body": [
      {
        "heading": "Count the resolution",
        "paragraphs": [
          "Erik Brynjolfsson, Danielle Li, and Lindsey Raymond studied the rollout of an AI assistant to customer support workers. In their published analysis, agents with access resolved about 15% more issues per hour on average. Researchers traced the increase to shorter chats, more chats handled per hour, and a small improvement in the share resolved. [1]",
          "Those measures lead to different buying decisions. A system that only shortens conversations could leave another shift to finish the work. Counting resolutions brings the unit of measurement closer to what the customer came for."
        ]
      },
      {
        "heading": "Look beyond the average",
        "paragraphs": [
          "The gains varied by worker, with less experienced and lower-performing agents benefiting most. One interpretation is that a suggestion can put a useful response within reach of a newcomer who has yet to encounter that problem. The same suggestion can offer little to a colleague who already knows the answer. [1]",
          "For a buyer, the implication is to test where the team actually needs help. A pilot staffed exclusively by senior volunteers could miss a benefit to new hires. A trial restricted to onboarding could overstate the return on assigning a license to everyone."
        ]
      },
      {
        "heading": "Before buying the next seat",
        "paragraphs": [
          "Choose comparable queues and record tenure, case type, resolved cases per staffed hour, and repeat contacts over a stated follow-up period. Include the supervisor time spent correcting replies. A change in those numbers helps distinguish a faster first answer from a customer problem that stays solved.",
          "The study measured performance in a particular workplace. A team making a staffing decision still needs its own demand forecast, quality checks, and evidence about which cases the assistant can handle."
        ]
      }
    ],
    "sources": [
      {
        "title": "Brynjolfsson, Li, and Raymond, “Generative AI at Work,” Quarterly Journal of Economics, May 2025",
        "url": "https://doi.org/10.1093/qje/qjae044"
      }
    ],
    "status": "published",
    "shareImage": "/editorial/fold-email.png",
    "shareImageAlt": "FWD Fold wordmark",
    "imageAlt": "FWD Fold wordmark",
    "channels": {}
  },
  {
    "slug": "ai-agents-bank-run",
    "publishedAt": "2026-11-22",
    "deskRevision": 1,
    "markdownBody": "## The Fed’s warning\n\nOn November 16, Federal Reserve Governor Michael Barr described a risk for deposit-taking banks. Software monitoring rates or signs of distress could act on a customer’s standing instructions as soon as conditions change. If many agents react to the same signal, deposits could leave within minutes. Barr presented that speed as a possible outcome. His speech did not document an agent-driven run. [1]\n\n![Silver and blue payment routes converge on a black circuit grid.](/editorial/bank-run-desktop.png)\nCaption: Conceptual illustration of payment instructions converging. If many agents act at once, banks could have less time to verify permissions before funds move.\nCredit: Illustration by FWD\n\nConsider two customers with identical balances. One has to see the news, open an app, and decide where to move the money. The other made that decision last month when setting a rule. For the second account, a bank’s window to intervene depends on the time between the rule firing and the payment becoming final.\n\n## Singapore’s test\n\nOn November 19, the Monetary Authority of Singapore described a planned Agentic Money Sandbox for corporate treasury and payment services. One use case would let customer agents instruct payments using instruments such as tokenised deposits. That gives participating institutions a setting in which to examine who authorized a payment and what limits applied when the instruction arrived. [2]\n\nAn individual payment can satisfy its mandate even as many individually valid instructions create a liquidity problem. For a treasury team, those are two separate questions. Did this agent act within its customer’s authority? How much money would leave if every similar mandate fired in the same minute?\n\n## What would count as evidence?\n\nFWD would look for a test that records four times for each queued payment: authorization, revocation, the bank’s receipt of that revocation, and settlement. A customer pressing Cancel tells us little about the control unless we can see which instruction reached the bank first.\n\nThen run the same workload with and without a transfer limit. Count the total value released before review, legitimate payments delayed, and cancellations honored before settlement. Publish the distribution of delays alongside the largest outflow. That would let a reader judge the cost of buying the bank another minute. The proposed measurements are FWD’s questions for a test. Results from the sandbox remain to be seen.\n\n## Sources\n\n1. [Michael S. Barr, Federal Reserve Board, November 16, 2026](https://www.federalreserve.gov/newsevents/speech/barr20261116a.htm)\n2. [Chia Der Jiun, Monetary Authority of Singapore, November 19, 2026](https://www.mas.gov.sg/news/speeches/2026/keynote-address-by-md-at-the-singapore-fintech-festival-2026)",
    "title": "When AI Agents Can Move Money, What Slows a Bank Run?",
    "subtitle": "The Fed warns that autonomous transfers could compress a run into minutes. Singapore’s planned sandbox offers a way to test controls on delegated payments.",
    "summary": "The Fed warns that autonomous transfers could compress a run into minutes. Singapore’s planned sandbox offers a way to test controls on delegated payments.",
    "category": "AI & Finance",
    "lead": "A customer can authorize a transfer long before a bank comes under pressure. The question for a bank is what happens when thousands of those instructions become actionable at once.",
    "body": [
      {
        "heading": "The Fed’s warning",
        "paragraphs": [
          "On November 16, Federal Reserve Governor Michael Barr described a risk for deposit-taking banks. Software monitoring rates or signs of distress could act on a customer’s standing instructions as soon as conditions change. If many agents react to the same signal, deposits could leave within minutes. Barr presented that speed as a possible outcome. His speech did not document an agent-driven run. [1]",
          {
            "src": "/editorial/bank-run-desktop.png",
            "alt": "Silver and blue payment routes converge on a black circuit grid.",
            "width": 641,
            "height": 328,
            "caption": "Conceptual illustration of payment instructions converging. If many agents act at once, banks could have less time to verify permissions before funds move.",
            "credit": "Illustration by FWD"
          },
          "Consider two customers with identical balances. One has to see the news, open an app, and decide where to move the money. The other made that decision last month when setting a rule. For the second account, a bank’s window to intervene depends on the time between the rule firing and the payment becoming final."
        ]
      },
      {
        "heading": "Singapore’s test",
        "paragraphs": [
          "On November 19, the Monetary Authority of Singapore described a planned Agentic Money Sandbox for corporate treasury and payment services. One use case would let customer agents instruct payments using instruments such as tokenised deposits. That gives participating institutions a setting in which to examine who authorized a payment and what limits applied when the instruction arrived. [2]",
          "An individual payment can satisfy its mandate even as many individually valid instructions create a liquidity problem. For a treasury team, those are two separate questions. Did this agent act within its customer’s authority? How much money would leave if every similar mandate fired in the same minute?"
        ]
      },
      {
        "heading": "What would count as evidence?",
        "paragraphs": [
          "FWD would look for a test that records four times for each queued payment: authorization, revocation, the bank’s receipt of that revocation, and settlement. A customer pressing Cancel tells us little about the control unless we can see which instruction reached the bank first.",
          "Then run the same workload with and without a transfer limit. Count the total value released before review, legitimate payments delayed, and cancellations honored before settlement. Publish the distribution of delays alongside the largest outflow. That would let a reader judge the cost of buying the bank another minute. The proposed measurements are FWD’s questions for a test. Results from the sandbox remain to be seen."
        ]
      }
    ],
    "sources": [
      {
        "title": "Michael S. Barr, Federal Reserve Board, November 16, 2026",
        "url": "https://www.federalreserve.gov/newsevents/speech/barr20261116a.htm"
      },
      {
        "title": "Chia Der Jiun, Monetary Authority of Singapore, November 19, 2026",
        "url": "https://www.mas.gov.sg/news/speeches/2026/keynote-address-by-md-at-the-singapore-fintech-festival-2026"
      }
    ],
    "status": "published",
    "shareImage": "/editorial/ai-agents-bank-run-card.png",
    "shareImageAlt": "FWD report cover with the bank-run headline and converging payment routes.",
    "illustration": {
      "desktop": "/editorial/bank-run-desktop.png",
      "mobile": "/editorial/bank-run-mobile.png"
    },
    "imageAlt": "Silver payment routes and blue highlighted paths converge at a single node on a black circuit grid.",
    "channels": {}
  }
]
