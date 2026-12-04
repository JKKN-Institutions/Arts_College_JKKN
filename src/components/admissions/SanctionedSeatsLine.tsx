import { SANCTIONED_SEATS } from "@/data/admission-facts";

// TN Directorate of Collegiate Education, college code 2180001, UG course list ("Sanction Strength").
const DCE_UG_URL = "https://tndce.tn.gov.in/Home/course_details/2180001/1";

/**
 * One sourced line on a self-finance UG programme page: the seats the TN Directorate of Collegiate
 * Education has sanctioned. The number comes from SANCTIONED_SEATS (src/data/admission-facts.ts),
 * the same record the /admissions/<course> pages use; the DCE UG list was re-read live on
 * 2026-12-05 and matched it. Renders nothing for a programme with no DCE number (Clinical Lab
 * Technology reads 0 there, proposed programmes are not listed).
 */
export default function SanctionedSeatsLine({ path }: { path: string }) {
  const record = SANCTIONED_SEATS[path];
  if (!record) return null;
  return (
    <div className="container mx-auto px-4">
      <p className="max-w-6xl mx-auto py-2 text-center text-sm text-gray-600">
        Sanctioned seats (
        <a href={DCE_UG_URL} target="_blank" rel="noopener noreferrer" className="text-brand-green underline">
          TN Directorate of Collegiate Education
        </a>
        ): <strong className="text-gray-900">{record.seats}</strong>
      </p>
    </div>
  );
}
