/**
 * Admission-cycle wording for blog posts on cas.jkkn.ac.in (2026-12-23), same idea as the Dental, Pharmacy, Nursing,
 * AHS and Engineering sites.
 *
 * The posts live in MyJKKN, so their wording is corrected when a post is read. Only exact phrases that name the
 * admission cycle or the job market of the coming year move to 2027. Post dates ("Published 28 July 2026"), dated
 * facts, market forecasts ("$28 billion by 2027"), event names and web addresses stay as they are.
 * Posts published from this day on are left alone: their writers already know the cycle.
 *
 * Runs after withoutPlacementFigures(), whose rules match the original wording.
 */
type Pair = readonly [from: string, to: string]

const WRITTEN_BEFORE = '2026-12-23'
const NO_DATES_YET = 'The 2027-28 dates are not announced yet.'

/** Titles end in a topic word and the year: "... Fees, Scope & Careers 2026". Event titles are not in this list. */
const TITLE_YEAR = /\b(Scope|Careers|Guide|Pathway|Salary|Jobs) 2026(?!\d|-\d)/g

/** The application timelines the posts print: last cycle's dates, now said as last cycle's dates. */
export const ARTS_BLOG_TIMELINES: readonly Pair[] = [
  [
    'Applications for 2026-27 open in March 2026. Last date is around June 2026. Apply as early as possible',
    `For 2026-27, applications opened in March 2026 and the last date was around June 2026. ${NO_DATES_YET} Apply as early as possible`,
  ],
  [
    'Applications open in March 2026, last date around June 2026, classes begin August 2026. Both',
    `For 2026-27, applications opened in March 2026, the last date was around June 2026 and classes began in August 2026. ${NO_DATES_YET} Both`,
  ],
  [
    'Applications for 2026-27 open in March 2026, with the last date around June 2026. Merit list is announced in late June, counselling happens in early July, and classes begin in August 2026.',
    `For 2026-27, applications opened in March 2026, with the last date around June 2026. The merit list came in late June, counselling in early July, and classes began in August 2026. ${NO_DATES_YET}`,
  ],
  [
    'The 2026-27 admission cycle opens in March 2026 with the last application date around June 2026. Counselling happens in early July and classes begin in August 2026. Both',
    `The 2026-27 admission cycle opened in March 2026 with the last application date around June 2026. Counselling was in early July and classes began in August 2026. ${NO_DATES_YET} Both`,
  ],
  [
    'The admission cycle for 2026-27 follows this timeline: applications open in <strong>March 2026</strong>, last date is around <strong>June 2026</strong>, the merit list is released in <strong>late June</strong>, counselling happens in <strong>early July</strong>, and classes begin in <strong>August 2026</strong>. Both',
    `The admission cycle for 2026-27 followed this timeline: applications opened in <strong>March 2026</strong>, the last date was around <strong>June 2026</strong>, the merit list came in <strong>late June</strong>, counselling was in <strong>early July</strong>, and classes began in <strong>August 2026</strong>. ${NO_DATES_YET} Both`,
  ],
]

export const ARTS_BLOG_YEAR_PHRASES: readonly Pair[] = [
  ...ARTS_BLOG_TIMELINES,
  ['Apply Online for 2026-27', 'Enquire for 2027-28'],
  ['for the 2026 intake', 'for the 2027 intake'],
  // section headings: "Why study BBA in 2026?", "BBA Career Opportunities & Salary in 2026"
  [' in 2026?</', ' in 2027?</'],
  ['Salary in 2026</', 'Salary in 2027</'],
  ['for 2026 commerce students', 'for 2027 commerce students'],
  // job-market lines
  ['The 2026 job market', 'The 2027 job market'],
  ['the actual 2026 job market', 'the actual 2027 job market'],
  ['The 2026 IT job market', 'The 2027 IT job market'],
  ['hiring for in 2026,', 'hiring for in 2027,'],
  ['especially valuable in 2026:', 'especially valuable in 2027:'],
  ['In 2026, this exact combination', 'In 2027, this exact combination'],
  ['what 2026 employers', 'what 2027 employers'],
  ['BCA jobs in 2026', 'BCA jobs in 2027'],
  ['campuses in 2026, with', 'campuses in 2027, with'],
  ['realistic 2026 entry-level', 'realistic 2027 entry-level'],
]

interface YearPost {
  title: string
  excerpt: string | null
  published_at: string | null
  content: string
  seo: { title: string; description: string | null }
}

const fixText = (text: string): string =>
  ARTS_BLOG_YEAR_PHRASES.reduce((out, [from, to]) => out.split(from).join(to), text)
const fixTitle = (text: string): string => fixText(text).replace(TITLE_YEAR, '$1 2027')

/** The same post with its admission wording moved to 2027. Slug and canonical address are never touched. */
export function withArtsAdmissionYear<T extends YearPost>(post: T): T {
  if (post.published_at && post.published_at >= WRITTEN_BEFORE) return post
  return {
    ...post,
    title: fixTitle(post.title),
    excerpt: post.excerpt === null ? null : fixTitle(post.excerpt),
    content: fixText(post.content),
    seo: {
      ...post.seo,
      title: fixTitle(post.seo.title),
      description: post.seo.description === null ? null : fixTitle(post.seo.description),
    },
  }
}
