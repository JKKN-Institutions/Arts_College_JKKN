// Self-finance management-quota (MQ) annual fees, in rupees, keyed by programme path.
// ONE copy for every page that prints a self-finance fee from code: /admissions/<course>
// (lib/admission-defaults.ts), the self-finance programme pages and the /erode FAQ.
// Government quota fees are "As Per Government Norm".
//
// Source: https://cas.jkkn.ac.in/fee-structure - all 21 rows read live 2026-12-05 and equal to
// the values below. /fee-structure and the /admissions fee table still hold their own copy of
// the table, so a fee change is made in all three places.

/** The academic year these fees are for. */
export const FEE_YEAR = "2026-27";

/** Shown under every fee table until the college announces the next fees (2026-12-23). */
export const NEXT_YEAR_FEE_NOTE = "Fees for 2027-28 will be added here when they are announced.";

export const SELF_FINANCE_FEES: Readonly<Record<string, number>> = {
  "self-finance/ug/ba-english": 24500,
  "self-finance/ug/bba": 25500,
  "self-finance/ug/bca": 33000,
  "self-finance/ug/bcom-ca": 34000,
  "self-finance/ug/bcom-ai": 34000,
  "self-finance/ug/bsc-ai-ds": 34000,
  "self-finance/ug/bsc-computer-science": 34000,
  "self-finance/ug/bsc-cs-cyber-security": 32000,
  "self-finance/ug/bsc-microbiology": 34000,
  "self-finance/ug/bsc-clinical-lab-technology": 32000,
  "self-finance/ug/bsc-maths": 26000,
  "self-finance/ug/bsc-physics": 25000,
  "self-finance/ug/bsc-textile-fashion-designing": 32000,
  "self-finance/ug/bsc-textile-fashion-designing-ai": 34000,
  "self-finance/ug/bsc-visual-communication": 32000,
  "self-finance/ug/bsc-visual-communication-ai": 34000,
  "self-finance/pg/ma-english": 20000,
  "self-finance/pg/mcom": 24000,
  "self-finance/pg/msc-computer-science": 25000,
  "self-finance/pg/msc-cs-data-analytics": 21000,
  "self-finance/pg/msc-mathematics": 20000,
};

/** The MQ fee of one programme as the pages print it, e.g. "₹33,000". Throws for a path with no fee. */
export function mqFee(path: string): string {
  const fee = SELF_FINANCE_FEES[path];
  if (fee === undefined) throw new Error(`No self-finance fee for ${path}`);
  return `₹${fee.toLocaleString("en-IN")}`;
}
