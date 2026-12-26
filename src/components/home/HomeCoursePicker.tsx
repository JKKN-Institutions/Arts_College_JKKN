"use client"

import Link from "next/link"
import { ALL_COURSES_HREF, HOME_COURSES } from "@/lib/home-courses"
import { sendGaEvent } from "@/lib/ga-event"

// Course buttons right under the homepage H1 (lib/home-courses.ts says why). Plain links, so they work
// without JavaScript; the tap is counted in GA4 as course_pick (no name, no phone).

const CHIP =
  "inline-flex min-h-[44px] items-center justify-center rounded-full px-3 sm:px-4 text-[14px] font-bold leading-tight transition-colors touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"

export default function HomeCoursePicker() {
  const pick = (label: string) => () => sendGaEvent("course_pick", { program: label, button_text: label, event_label: "home" })
  return (
    <nav aria-label="Choose your course">
      <p className="mb-2 text-[14px] sm:text-[15px] font-semibold text-white">Which course are you looking for?</p>
      <ul className="flex flex-wrap gap-2">
        {HOME_COURSES.map(({ label, href }) => (
          <li key={href}>
            <Link href={href} onClick={pick(label)} className={`${CHIP} bg-white text-[#0b6d41] shadow-md hover:bg-brand-yellow active:bg-brand-yellow`}>
              {label}
            </Link>
          </li>
        ))}
        <li>
          <Link href={ALL_COURSES_HREF} onClick={pick("All courses")} className={`${CHIP} border-2 border-white/60 text-white hover:bg-white/15`}>
            All courses
          </Link>
        </li>
      </ul>
    </nav>
  )
}
