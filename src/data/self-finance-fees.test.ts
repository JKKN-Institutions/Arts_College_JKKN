import { describe, expect, it } from "vitest"
import { getAllProgrammes } from "@/data/programme-metadata"
import { SELF_FINANCE_FEES, mqFee } from "./self-finance-fees"

describe("self-finance fees", () => {
  it("has a fee for every self-finance programme", () => {
    const missing = getAllProgrammes()
      .filter(({ info }) => info.category === "Self-Finance")
      .map(({ path }) => path)
      .filter((path) => SELF_FINANCE_FEES[path] === undefined)
    expect(missing).toEqual([])
  })

  it("prints a fee the way the programme pages show it", () => {
    for (const path of Object.keys(SELF_FINANCE_FEES)) {
      expect(mqFee(path)).toMatch(/^₹\d{2},\d{3}$/)
    }
  })

  it("fails loudly for a path with no fee, so a typo cannot print an empty card", () => {
    expect(() => mqFee("self-finance/ug/no-such-course")).toThrow()
  })
})
