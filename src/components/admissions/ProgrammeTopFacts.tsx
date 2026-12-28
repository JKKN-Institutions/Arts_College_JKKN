import { SANCTIONED_SEATS } from "@/data/admission-facts"
import { PROGRAMME_TOP_FACTS } from "@/data/programme-top-facts"
import { FEE_YEAR, SELF_FINANCE_FEES, mqFee } from "@/data/self-finance-fees"

// TN Directorate of Collegiate Education, college code 2180001: 1 = UG, 2 = PG, 4 = Ph.D.
const DCE = "https://tndce.tn.gov.in/Home/course_details/2180001/"
const DCE_LIST: Record<string, string> = { ug: "1", pg: "2", phd: "4" }

/**
 * Duration, eligibility, fee and sanctioned seats right under the heading of a programme page
 * (2026-12-28, user's OK). Before this they were spread over the page and the enquiry form sat 1.3-2.6
 * phone screens down. A fee or seat line shows only where the site holds an official number: an aided
 * programme has no fee line, M.Sc CS (Data Analytics) and Ph.D Chemistry have no seat line.
 */
export default function ProgrammeTopFacts({ path }: { path: string }) {
  const facts = PROGRAMME_TOP_FACTS[path]
  const seats = SANCTIONED_SEATS[path]
  const label = "font-bold text-brand-green"
  return (
    <ul className="rounded-2xl border border-brand-green/20 bg-white px-4 py-3 text-left text-[15px] leading-normal text-gray-900 sm:text-base">
      <li className="py-[3px]">
        <strong className={label}>Duration:</strong> {facts.duration}
      </li>
      <li className="py-[3px]">
        <strong className={label}>Eligibility 2026-27:</strong> {facts.eligibility}
      </li>
      {SELF_FINANCE_FEES[path] !== undefined && (
        <li className="py-[3px]">
          <strong className={label}>Management quota fee {FEE_YEAR}:</strong> {mqFee(path)} a year. Government quota: As
          Per Government Norm
        </li>
      )}
      {seats && (
        <li className="py-[3px]">
          <strong className={label}>Sanctioned seats:</strong> {seats.seats} (
          <a
            href={DCE + DCE_LIST[path.split("/")[1]]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-green underline"
          >
            TN Directorate of Collegiate Education
          </a>
          )
        </li>
      )}
    </ul>
  )
}
