export const site = {
  name: "Lesley Chu", linkedin: "https://www.linkedin.com/in/lesley-chu-334a93a0/",
  portrait: "/archive/avatar.jpeg", aboutPortrait: "/archive/about.jpeg", location: "Sydney, Australia",
  focus: "CPA · Insurance · InsurTech", currentRole: "Senior FP&A Analyst",
  currentCompany: "Tokio Marine Management Australasia",
} as const;

export const chapters = [
  { period: "2010–2013", title: "Bachelor of Commerce", place: "The University of Queensland", text: "I studied accounting and finance, alongside my involvement in AIESEC UQ, UQ BEST and CPA Australia student ambassador activities." },
  { period: "Oct 2013 – Feb 2014", title: "Intern", place: "Claim Central Holdings · Sydney", text: "I began my professional journey with an internship in Sydney." },
  { period: "Nov 2014 – May 2015", title: "Junior Accountant", place: "M Equals · Sydney", text: "I took on an early accounting role at M Equals." },
  { period: "Jun 2015 – Dec 2016", title: "Accounts Payable Analyst", place: "Claim Central Consolidated", text: "I worked on accounts payable, supplier reconciliations, payment runs, reporting and team support." },
  { period: "Jan 2017 – Mar 2019", title: "Assistant Accountant", place: "Claim Central Consolidated", text: "I supported month-end reporting, intercompany balances, fixed assets and financial processes across Australia, New Zealand and the US." },
  { period: "Apr 2019 – Mar 2022", title: "Accountant", place: "Claim Central Consolidated", text: "I developed my experience in management reporting, variance analysis, revenue and COGS, cash-flow forecasting, audit support, tax and process improvement." },
  { period: "Mar 2022 – Nov 2024", title: "Financial Accountant", place: "Hollard Insurance Australia", text: "I worked on financial consolidation, year-end accounting and APRA-related reporting." },
  { period: "Mar 2023 – Nov 2024", title: "Senior Financial Planning Analyst", place: "Hollard Insurance Australia", text: "I focused on financial planning, P&L analysis and internal process development." },
  { period: "Nov 2024 – Present", title: "Senior FP&A Analyst", place: "Tokio Marine Management Australasia", text: "I continue my career in financial planning and analysis at Tokio Marine Management Australasia." },
] as const;

export const beyondWork = [
  { period: "2011", title: "Community & culture", place: "Queensland Government", text: "I volunteered at the 2011 Multicultural Festival." },
  { period: "Aug 2012 – Oct 2013", title: "Exchange Participant Manager", place: "AIESEC UQ", text: "I supported exchange participants, interviews, information sessions and team planning." },
  { period: "Professional qualification", title: "CPA", place: "CPA Australia", text: "I am a Certified Practising Accountant." },
] as const;

export type Entry = { id: string; title: string; date: string; body: string; media?: { kind: "photo" | "video"; src: string; alt: string } };
export const entries: readonly Entry[] = [];
