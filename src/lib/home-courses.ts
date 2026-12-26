// The course buttons high on the homepage ("Which course are you looking for?").
//
// WHY (2026-12-26). GA4 371004015, 2026-11-13..12-24: the homepage had 1,023 views and 7 CRM leads. On a
// 375 px phone the first course link sat 10.9 screens down.
//
// WHICH COURSES. The eight most asked for in the CRM website leads of 2026 (read 2026-12-26). Every one is a
// Self-Finance course whose /admissions/<slug> page carries the enquiry form (lib/top-enquiry.ts); aided
// courses have no CRM row (DEP-60), so they are reached through "All courses".

export type HomeCourseIcon = "monitor" | "code" | "briefcase" | "shield" | "brain" | "microscope" | "scissors" | "calculator"
export type HomeCourse = { label: string; hint: string; href: string; icon: HomeCourseIcon }

export const HOME_COURSES: ReadonlyArray<HomeCourse> = [
  { label: "Computer Science", hint: "B.Sc", href: "/admissions/bsc-computer-science-self-finance", icon: "monitor" },
  { label: "BCA", hint: "UG", href: "/admissions/bca-self-finance", icon: "code" },
  { label: "BBA", hint: "UG", href: "/admissions/bba-self-finance", icon: "briefcase" },
  { label: "Cyber Security", hint: "B.Sc", href: "/admissions/bsc-cs-cyber-security-self-finance", icon: "shield" },
  { label: "AI & Data Science", hint: "B.Sc", href: "/admissions/bsc-ai-ds-self-finance", icon: "brain" },
  { label: "Microbiology", hint: "B.Sc", href: "/admissions/bsc-microbiology-self-finance", icon: "microscope" },
  { label: "Fashion", hint: "B.Sc", href: "/admissions/bsc-textile-fashion-designing-self-finance", icon: "scissors" },
  { label: "M.Com", hint: "PG", href: "/admissions/mcom-self-finance", icon: "calculator" },
]

export const ALL_COURSES_HREF = "/admissions"
