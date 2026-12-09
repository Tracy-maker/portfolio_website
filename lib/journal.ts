export const site = {
  name: "Lesley Chu", linkedin: "https://www.linkedin.com/in/lesley-chu-334a93a0/",
  portrait: "/archive/avatar.jpeg", aboutPortrait: "/archive/about.jpeg", location: "Sydney, Australia",
  focus: "CPA · Insurance · InsurTech", currentRole: "Senior FP&A Analyst",
  currentCompany: "Tokio Marine Management Australasia",
} as const;

export const chapters = [
  {
    "period": "2010–2013",
    "title": "Finding my feet",
    "place": "The University of Queensland · Bachelor of Commerce",
    "text": "I came to Australia from China and began building a foundation in accounting and finance. University was also a place to look beyond textbooks: through AIESEC, UQ BEST and student ambassador activities, I explored teamwork, communication and different cultures.",
    "scene": "graduation",
    "milestone": "A foundation for the future"
  },
  {
    "period": "2013–2014",
    "title": "From classroom to workplace",
    "place": "Claim Central · Internship",
    "text": "My internship was the bridge between university and professional life. It marked the beginning of putting my accounting education into practice and learning how a business operates beyond the classroom.",
    "scene": "intern",
    "milestone": "Turning knowledge into practice"
  },
  {
    "period": "Nov 2014 – May 2015",
    "title": "Taking my first steps",
    "place": "M Equals · Junior Accountant",
    "text": "My first junior accounting role gave me the opportunity to build on that foundation. This was a transition from learning about a profession to taking responsibility within it.",
    "scene": "junior",
    "milestone": "Building professional confidence"
  },
  {
    "period": "Jun 2015 – Dec 2016",
    "title": "Learning to take ownership",
    "place": "Claim Central Consolidated · Accounts Payable Analyst",
    "text": "I began looking after payments and supplier accounts across multiple group entities. Resolving discrepancies and supporting my team taught me how accuracy, communication and reliable processes fit together.",
    "scene": "payments",
    "milestone": "From individual tasks to team responsibility"
  },
  {
    "period": "Jan 2017 – Mar 2019",
    "title": "A bigger world of finance",
    "place": "Claim Central Consolidated · Assistant Accountant",
    "text": "My work expanded across Australia, New Zealand and the United States. I moved into month-end accounting, reconciliations and financial analysis while supporting colleagues and training junior employees. My perspective grew from individual transactions to the relationships between businesses.",
    "scene": "global",
    "milestone": "Seeing the bigger picture"
  },
  {
    "period": "Apr 2019 – Mar 2022",
    "title": "Making numbers meaningful",
    "place": "Claim Central Consolidated · Accountant",
    "text": "I moved closer to business decision-making through management reporting, revenue and cost analysis, cash-flow forecasting and budgeting support. Instead of simply recording what happened, my work increasingly helped explain why it happened and what might come next.",
    "scene": "analysis",
    "milestone": "Connecting finance with business decisions"
  },
  {
    "period": "Mar 2022 – Nov 2024",
    "title": "A new chapter in insurance",
    "place": "Hollard Insurance Australia · Financial Accountant",
    "text": "Moving into insurance broadened my experience through financial consolidation, year-end accounting and regulatory reporting. It was another opportunity to apply the foundations I had built in a different business environment.",
    "scene": "insurance",
    "milestone": "Adapting to a new industry"
  },
  {
    "period": "Mar 2023 – Nov 2024",
    "title": "Looking towards the future",
    "place": "Hollard Insurance Australia · Senior Financial Planning Analyst",
    "text": "My responsibilities extended into financial planning, profit and loss analysis and internal process improvement. The focus shifted further towards understanding performance and supporting forward-looking decisions.",
    "scene": "planning",
    "milestone": "From reporting to planning"
  },
  {
    "period": "Nov 2024 – Present",
    "title": "Still learning, still growing",
    "place": "Tokio Marine Management Australasia · Senior FP&A Analyst",
    "text": "Today I continue my journey in financial planning and analysis. From university to accounting and then financial planning, each chapter has added another layer to my professional experience. There is still more to discover.",
    "scene": "today",
    "milestone": "A story that continues"
  }
] as const;

export const beyondWork = [
  { period: "2011", title: "Community & culture", place: "Queensland Government", text: "I volunteered at the 2011 Multicultural Festival." },
  { period: "Aug 2012 – Oct 2013", title: "Exchange Participant Manager", place: "AIESEC UQ", text: "I supported exchange participants, interviews, information sessions and team planning." },
  { period: "Professional qualification", title: "CPA", place: "CPA Australia", text: "I am a Certified Practising Accountant." },
] as const;

export type Entry = { id: string; title: string; date: string; body: string; media?: { kind: "photo" | "video"; src: string; alt: string } };
export const entries: readonly Entry[] = [];
