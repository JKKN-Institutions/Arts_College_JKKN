// The course buttons high on the homepage ("Which course are you looking for?").
//
// WHY (2026-12-26). GA4 371004015, 2026-11-13..12-24: the homepage had 1,023 views and 7 CRM leads. On a
// 375 px phone the first course link sat 10.9 screens down.
//
// WHICH COURSES. The seven most asked for in the CRM website leads of 2026 (read 2026-12-26). Every one is a
// Self-Finance course whose /admissions/<slug> page carries the enquiry form (lib/top-enquiry.ts); aided
// courses have no CRM row (DEP-60), so they are reached through "All courses".

export type HomeCourse = { label: string; href: string }

export const HOME_COURSES: ReadonlyArray<HomeCourse> = [
  { label: "Computer Science", href: "/admissions/bsc-computer-science-self-finance" },
  { label: "BCA", href: "/admissions/bca-self-finance" },
  { label: "BBA", href: "/admissions/bba-self-finance" },
  { label: "Cyber Security", href: "/admissions/bsc-cs-cyber-security-self-finance" },
  { label: "AI & Data Science", href: "/admissions/bsc-ai-ds-self-finance" },
  { label: "Microbiology", href: "/admissions/bsc-microbiology-self-finance" },
  { label: "Fashion", href: "/admissions/bsc-textile-fashion-designing-self-finance" },
]

export const ALL_COURSES_HREF = "/admissions"
