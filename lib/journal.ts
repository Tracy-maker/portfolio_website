export const site = { name: "Lesley Chu", linkedin: "https://www.linkedin.com/in/lesley-chu-334a93a0/", portrait: "https://i.ibb.co/QK7YJhQ/about.jpg" } as const;
export const chapters = [
 { period: "2010–2013", title: "Where the story begins", place: "The University of Queensland", text: "Studied commerce in Queensland." },
 { period: "2013–2015", title: "A first step into the world", place: "Sydney", text: "An internship at Claim Central Consolidated and a junior accounting role at M Equals." },
 { period: "2015–2022", title: "Learning through experience", place: "Claim Central Consolidated", text: "Progressed through accounts payable, assistant accountant and accountant roles." },
 { period: "2022–2023", title: "A new chapter", place: "Hollard Insurance", text: "Moved from financial accounting into senior financial planning analysis in March 2023." },
] as const;
export type Entry = { id: string; title: string; date: string; body: string; media?: { kind: "photo" | "video"; src: string; alt: string } };
export const entries: readonly Entry[] = [];
export const archiveNote = "Historical milestones from the original site, last updated in November 2023. Later chapters are awaiting confirmation.";
