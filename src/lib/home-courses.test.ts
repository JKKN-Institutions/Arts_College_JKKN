import { describe, expect, it } from "vitest"
import { getAllProgrammes } from "@/data/programme-metadata"
import { HOME_COURSES } from "./home-courses"
import { crmCanRecord } from "./top-enquiry"

const all = getAllProgrammes().map((p) => p.info)

describe("homepage course buttons", () => {
  it("every button opens a real course page that carries the enquiry form, and none is a proposed course", () => {
    for (const { href, label } of HOME_COURSES) {
      const course = all.find((p) => `/admissions/${p.slug}` === href)
      expect(course, label).toBeDefined()
      expect(crmCanRecord(course!), label).toBe(true)
      expect(course!.proposed, label).toBeFalsy()
    }
  })

  it("no label or address twice", () => {
    expect(new Set(HOME_COURSES.map((c) => c.label)).size).toBe(HOME_COURSES.length)
    expect(new Set(HOME_COURSES.map((c) => c.href)).size).toBe(HOME_COURSES.length)
  })
})
