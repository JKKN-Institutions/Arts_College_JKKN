"use client"

import Link from "next/link"
import { BrainCircuit, Briefcase, Calculator, CodeXml, LayoutGrid, Microscope, Monitor, Scissors, ShieldCheck, type LucideIcon } from "lucide-react"
import { ALL_COURSES_HREF, HOME_COURSES, type HomeCourseIcon } from "@/lib/home-courses"
import { sendGaEvent } from "@/lib/ga-event"

// Course cards right under the homepage H1 (lib/home-courses.ts says why). White icon cards = the user's
// pick of 6 designs, 2026-12-26; the same card is on the www, Dental and Engineering homepages. Plain links,
// so they work without JavaScript; the tap is counted in GA4 as course_pick (no name, no phone).

const ICONS: Record<HomeCourseIcon, LucideIcon> = {
  monitor: Monitor,
  code: CodeXml,
  briefcase: Briefcase,
  shield: ShieldCheck,
  brain: BrainCircuit,
  microscope: Microscope,
  scissors: Scissors,
  calculator: Calculator,
}

export default function HomeCoursePicker() {
  const cards: { label: string; hint: string; href: string; Icon: LucideIcon }[] = [
    ...HOME_COURSES.map(({ icon, ...course }) => ({ ...course, Icon: ICONS[icon] })),
    { label: "All courses", hint: "UG and PG", href: ALL_COURSES_HREF, Icon: LayoutGrid },
  ]
  return (
    <nav aria-label="Choose your course">
      <p className="mb-3 text-base font-semibold text-white">Which course are you looking for?</p>
      <ul className="grid grid-cols-3 gap-2.5">
        {cards.map(({ label, hint, href, Icon }) => (
          <li key={href} className="min-w-0">
            <Link
              href={href}
              onClick={() => sendGaEvent("course_pick", { program: label, button_text: label, event_label: "home" })}
              className="group flex h-full flex-col gap-[7px] rounded-[14px] bg-white p-2.5 shadow-[0_1px_2px_rgba(3,40,22,0.08),0_6px_16px_rgba(3,40,22,0.07)] transition-colors hover:bg-[#0b6d41] active:bg-[#0b6d41] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffde59] touch-manipulation sm:flex-row sm:items-center sm:gap-3 sm:px-3"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-[#dff1e6] text-[#0b6d41] transition-colors group-hover:bg-[#ffde59] group-hover:text-[#032816] sm:h-10 sm:w-10">
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] sm:text-[14px] font-bold leading-[1.2] text-[#032816] transition-colors group-hover:text-white group-active:text-white">{label}</span>
                <span className="mt-0.5 block text-xs leading-[1.35] text-[#53625a] transition-colors group-hover:text-white group-active:text-white">{hint}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
