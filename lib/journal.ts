export const site = { name: "Lesley Chu", linkedin: "https://www.linkedin.com/in/lesley-chu-334a93a0/", portrait: "https://i.ibb.co/QK7YJhQ/about.jpg" } as const;

// Transcribed from the original site's lib/data.tsx. The last historical
// snapshot is November 2023; it is not evidence of current employment.
export const chapters = [
  { period: "2010–2013", title: "Bachelor of Commerce", place: "The University of Queensland · Queensland, Australia", text: "Studied commerce, laying the foundation for a career in finance." },
  { period: "Jun 2013 – May 2014", title: "Internship", place: "Claim Central Consolidated · Sydney, Australia", text: "Entered the professional world through an internship." },
  { period: "Nov 2014 – May 2015", title: "Junior Accountant", place: "M Equals · Sydney, Australia", text: "Took on a junior accounting role." },
  { period: "Jun 2015 – Dec 2016", title: "Accounts Payable Analyst", place: "Claim Central Consolidated", text: "Worked across accounts payable, supplier reconciliations, payment runs, reporting and team support." },
  { period: "Jan 2017 – Mar 2019", title: "Assistant Accountant", place: "Claim Central Consolidated", text: "Expanded into month-end reporting, intercompany balances, fixed assets and financial processes across Australian, New Zealand and US entities." },
  { period: "Apr 2019 – Mar 2022", title: "Accountant", place: "Claim Central Consolidated", text: "Took on financial performance reporting, cash flow forecasting, budgeting support, audit preparation and compliance." },
  { period: "Mar 2022 – Feb 2023", title: "Financial Accountant", place: "The Hollard Insurance Company Australia", text: "Moved into financial accounting in the insurance industry." },
  { period: "From Mar 2023 · recorded Nov 2023", title: "Senior Financial Planning Analyst", place: "The Hollard Insurance Company Australia", text: "The original website records this transition into financial planning and analysis. The end date has not been confirmed." },
  { period: "2024–2026", title: "The next chapter", place: "Awaiting an update", text: "More recent milestones have not yet been verified." },
] as const;

export type Entry = { id: string; title: string; date: string; body: string; media?: { kind: "photo" | "video"; src: string; alt: string } };
export const entries: readonly Entry[] = [];
export const archiveNote = "Source: the original website's November 2023 career record. Current employment and 2024–2026 milestones have not been independently verified.";
