import { existsSync, readFileSync, readdirSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { PROGRAMME_TOP_FACTS } from "@/data/programme-top-facts"
import { SELF_FINANCE_FEES } from "@/data/self-finance-fees"
import { crmCanRecord } from "./top-enquiry"

const root = "src/app/programmes"
const all = ["aided", "self-finance"].flatMap((s) =>
  readdirSync(`${root}/${s}`).flatMap((l) =>
    readdirSync(`${root}/${s}/${l}`)
      .filter((c) => existsSync(`${root}/${s}/${l}/${c}/page.tsx`))
      .map((c) => `${s}/${l}/${c}`)
  )
)
/** Proposed programmes and Clinical Lab Technology keep their own top (programme-top-facts.ts says why). */
const KEPT = ["bcom-ai", "bsc-textile-fashion-designing-ai", "bsc-visual-communication-ai", "bsc-clinical-lab-technology"].map(
  (c) => `self-finance/ug/${c}`
)

describe("facts and enquiry card at the top of the programme pages", () => {
  it("covers every programme page except the four that keep their own top", () => {
    expect(Object.keys(PROGRAMME_TOP_FACTS).sort()).toEqual(all.filter((p) => !KEPT.includes(p)).sort())
  })

  it("each page shows its own facts beside its own enquiry card, once", () => {
    for (const path of Object.keys(PROGRAMME_TOP_FACTS)) {
      const page = readFileSync(`${root}/${path}/page.tsx`, "utf8")
      const [stream, , course] = path.split("/")
      expect(page.split(`<ProgrammeTopFacts path="${path}" />`).length, path).toBe(2)
      const cards = page.match(/<ProgrammeEnquirySection [^\n]*/g) ?? []
      expect(cards.length, path).toBe(1)
      expect(cards[0], path).toContain("inHero")
      expect(cards[0], path).toContain(`category="${stream === "aided" ? "Aided" : "Self-Finance"}"`)
      expect(cards[0], path).toMatch(new RegExp(`slug="(phd-)?${course}-${stream}"`))
    }
  })

  it("a fee shows for every self-finance course the CRM can record, and for no aided one", () => {
    for (const path of Object.keys(PROGRAMME_TOP_FACTS)) {
      const [stream, , course] = path.split("/")
      const category = stream === "aided" ? ("Aided" as const) : ("Self-Finance" as const)
      expect(SELF_FINANCE_FEES[path] !== undefined, path).toBe(category === "Self-Finance")
      expect(crmCanRecord({ slug: `${course}-${stream}`, category }), path).toBe(category === "Self-Finance")
    }
  })
})
