import { describe, expect, it } from 'vitest';
import { ARTS_BLOG_TIMELINES, ARTS_BLOG_YEAR_PHRASES, withArtsAdmissionYear } from './admission-year';

const post = (over: { title?: string; content?: string; published_at?: string } = {}) => ({
  slug: 'bba-course-details-fees-salary-career-scope-2026-a-practical-guide',
  title: 'BBA Course Details, Fees, Salary & Career Scope 2026 — A Practical Guide',
  excerpt: null as string | null,
  published_at: '2026-05-02T00:00:00+00:00',
  content: '<h2><strong>Why study BBA in 2026?</strong></h2><p>Published 28 July 2026</p>',
  seo: { title: 'BBA Course Details, Fees & Career Scope 2026', description: null as string | null, canonical_url: 'https://cas.jkkn.ac.in/blog/campus/x-2026' },
  ...over,
});

describe('Arts blog admission year (user choice 2026-12-23)', () => {
  it('moves the title, the SEO title and the headings to 2027', () => {
    const p = withArtsAdmissionYear(post());
    expect(p.title).toBe('BBA Course Details, Fees, Salary & Career Scope 2027 — A Practical Guide');
    expect(p.seo.title).toBe('BBA Course Details, Fees & Career Scope 2027');
    expect(p.content).toContain('Why study BBA in 2027?');
  });

  it('never changes the address, a post date or an event title', () => {
    const p = withArtsAdmissionYear(post());
    expect(p.slug).toContain('2026');
    expect(p.seo.canonical_url).toContain('2026');
    expect(p.content).toContain('Published 28 July 2026');
    const title = 'PULSE 2K26 – New Year Cultural Celebration 2026';
    expect(withArtsAdmissionYear(post({ title })).title).toBe(title);
  });

  it('says the printed dates are the 2026-27 dates and that 2027-28 is not announced', () => {
    for (const [from, to] of ARTS_BLOG_TIMELINES) {
      const out = withArtsAdmissionYear(post({ content: `<p>${from} x</p>` })).content;
      expect(out).toBe(`<p>${to} x</p>`);
      expect(out).toContain('The 2027-28 dates are not announced yet.');
      expect(out).not.toMatch(/(March|June|August) 2027/);
    }
  });

  it('gives the same text when it runs twice', () => {
    const once = withArtsAdmissionYear(post({ content: ARTS_BLOG_YEAR_PHRASES.map(([f]) => f).join('\n') }));
    expect(withArtsAdmissionYear(once)).toEqual(once);
  });

  it('leaves a post written after the switch alone', () => {
    const p = post({ published_at: '2026-12-24T00:00:00+00:00' });
    expect(withArtsAdmissionYear(p)).toBe(p);
  });
});
