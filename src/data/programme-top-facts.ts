// The short facts under the heading of each /programmes/<path> page (ProgrammeTopFacts, 2026-12-28).
// Seats and fees are NOT repeated here: they come from admission-facts.ts and self-finance-fees.ts.
//
// Eligibility = the subject rule of the longer text on the /admissions/<course> page, in one line. Source:
// Periyar University eligibility 2026-27 and Ph.D. Regulations 2024 (admission-facts.ts names the documents,
// read 2026-11-02). Change the long text and this line together.
// Not listed on purpose: the 3 proposed programmes and Clinical Lab Technology (0 seats on the DCE list).

const UG = "3 years, 6 semesters, full-time"
const PG = "2 years, 4 semesters, full-time"
const PHD = "3-5 years, full-time or part-time"

const COMPUTING =
  "+2 with Maths, Computer Science, Computer Applications, IT, Computer Technology, Business Maths or Statistics"
const COMMERCE =
  "+2 with Commerce, Accountancy, Maths, Business Maths, Statistics, Corporate Secretaryship or a computer subject"
const ANY_GROUP = "+2 pass, any group"
const DOCTORAL = "Master's degree with 55% marks (50% for reserved categories), and NET or the Periyar University entrance test"

export type ProgrammeTopFact = { duration: string; eligibility: string }

export const PROGRAMME_TOP_FACTS: Readonly<Record<string, ProgrammeTopFact>> = {
  "aided/ug/ba-history": { duration: UG, eligibility: ANY_GROUP },
  "aided/ug/bcom": { duration: UG, eligibility: COMMERCE },
  "aided/ug/bsc-chemistry": { duration: UG, eligibility: "+2 with Chemistry and Physics, plus Maths, Botany, Zoology or Biology" },
  "aided/ug/bsc-zoology": { duration: UG, eligibility: "+2 with Biology (Botany / Zoology / Chemistry)" },
  "aided/pg/ma-history": { duration: PG, eligibility: "Any Bachelor's degree" },
  "aided/pg/mca": { duration: PG, eligibility: "Any Bachelor's degree with 50% marks (45% for reserved categories)" },
  "aided/pg/msc-chemistry": { duration: PG, eligibility: "B.Sc Chemistry or B.Sc B.Ed Chemistry" },
  "aided/pg/msc-zoology": { duration: PG, eligibility: "B.Sc Zoology, Animal Science or a related Life Sciences degree approved by the university" },
  "aided/phd/chemistry": { duration: PHD, eligibility: DOCTORAL },
  "aided/phd/tamil": { duration: PHD, eligibility: DOCTORAL },
  "aided/phd/zoology": { duration: PHD, eligibility: DOCTORAL },
  "self-finance/ug/ba-english": { duration: UG, eligibility: ANY_GROUP },
  "self-finance/ug/bba": { duration: UG, eligibility: `${ANY_GROUP} (Commerce and Accountancy preferred)` },
  "self-finance/ug/bca": { duration: UG, eligibility: COMPUTING },
  "self-finance/ug/bcom-ca": { duration: UG, eligibility: COMMERCE },
  "self-finance/ug/bsc-ai-ds": { duration: UG, eligibility: COMPUTING },
  "self-finance/ug/bsc-computer-science": { duration: UG, eligibility: COMPUTING },
  "self-finance/ug/bsc-cs-cyber-security": { duration: UG, eligibility: COMPUTING },
  "self-finance/ug/bsc-maths": { duration: UG, eligibility: "+2 with Maths, Statistics or Business Maths" },
  "self-finance/ug/bsc-microbiology": { duration: UG, eligibility: "+2 with Botany, Zoology or Biology" },
  "self-finance/ug/bsc-physics": { duration: UG, eligibility: "+2 with Maths, Physics and Chemistry" },
  "self-finance/ug/bsc-textile-fashion-designing": { duration: UG, eligibility: ANY_GROUP },
  "self-finance/ug/bsc-visual-communication": { duration: UG, eligibility: ANY_GROUP },
  "self-finance/pg/ma-english": { duration: PG, eligibility: "B.A. English, B.Lit., or a degree with English as the Part II language" },
  "self-finance/pg/mcom": { duration: PG, eligibility: "B.Com, BBA or another degree on the university's M.Com list (BCA is not on it)" },
  "self-finance/pg/msc-computer-science": { duration: PG, eligibility: "B.Sc Computer Science, BCA or a related computing degree" },
  "self-finance/pg/msc-cs-data-analytics": { duration: PG, eligibility: "B.Sc Computer Science, BCA or a related computing degree" },
  "self-finance/pg/msc-mathematics": { duration: PG, eligibility: "B.Sc Mathematics, B.Sc Mathematics (CA) or B.Sc B.Ed Mathematics" },
}
