export const site = {
  name: "Lesley Chu", linkedin: "https://www.linkedin.com/in/lesley-chu-334a93a0/",
  portrait: "/archive/avatar.jpeg", aboutPortrait: "/archive/about.jpeg", location: "Sydney, Australia",
  focus: "CPA · Insurance · InsurTech", currentRole: "Senior FP&A Analyst",
  currentCompany: "Tokio Marine Management Australasia",
} as const;

export const chapters = [
  { period: "2010–2013", title: "Bachelor of Commerce", place: "The University of Queensland", text: "Accounting and finance, alongside AIESEC UQ, UQ BEST and CPA Australia student ambassador activities." },
  { period: "Oct 2013 – Feb 2014", title: "Intern", place: "Claim Central Holdings · Sydney", text: "The first professional chapter, as dated in the supplied LinkedIn profile." },
  { period: "Nov 2014 – May 2015", title: "Junior Accountant", place: "M Equals · Sydney", text: "An early accounting role recorded on the original website." },
  { period: "Jun 2015 – Dec 2016", title: "Accounts Payable Analyst", place: "Claim Central Consolidated", text: "Accounts payable, supplier reconciliations, payment runs, reporting and team support." },
  { period: "Jan 2017 – Mar 2019", title: "Assistant Accountant", place: "Claim Central Consolidated", text: "Month-end reporting, intercompany balances, fixed assets and financial processes across Australian, New Zealand and US entities." },
  { period: "Apr 2019 – Mar 2022", title: "Accountant", place: "Claim Central Consolidated", text: "Management reporting, variance analysis, revenue and COGS, cash-flow forecasting, audit support, tax and process improvement. LinkedIn consolidates the 2015–2022 tenure under Accountant; the original site supplies the individual stages." },
  { period: "Mar 2022 – Nov 2024", title: "Financial Accountant", place: "Hollard Insurance Australia", text: "Financial consolidation, year-end accounting and APRA-related experience. The supplied profile lists this role through November 2024, overlapping with the senior planning role." },
  { period: "Mar 2023 – Nov 2024", title: "Senior Financial Planning Analyst", place: "Hollard Insurance Australia", text: "Financial planning, P&L analysis and internal process development." },
  { period: "Nov 2024 – Present", title: "Senior FP&A Analyst", place: "Tokio Marine Management Australasia", text: "The latest career chapter listed in the supplied LinkedIn profile, as of December 2026." },
] as const;

export const beyondWork = [
  { period: "2011", title: "Community & culture", place: "Queensland Government", text: "Volunteered at the 2011 Multicultural Festival. The profile lists an ongoing affiliation, but later volunteering activities are not documented." },
  { period: "Aug 2012 – Oct 2013", title: "Exchange Participant Manager", place: "AIESEC UQ", text: "Supported exchange participants, interviews, information sessions and team planning." },
  { period: "Professional qualification", title: "CPA", place: "CPA Australia", text: "Certified Practising Accountant. The qualification date is not supplied." },
] as const;

export type Entry = { id: string; title: string; date: string; body: string; media?: { kind: "photo" | "video"; src: string; alt: string } };
export const entries: readonly Entry[] = [];
export const archiveNote = "Career chronology combines the November 2023 website archive with LinkedIn information supplied in December 2026. LinkedIn dates take precedence for the internship and Hollard tenure; overlapping roles are retained as listed. Early Claim Central promotions and M Equals are preserved from the archive. No private life events are inferred.";
