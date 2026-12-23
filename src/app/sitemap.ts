import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";
import { getAllAdmissionSlugs } from "@/data/programme-metadata";
import { getCollegeJobs } from "@/lib/careers/api";
import { blogFromMyJkkn, listAllPosts } from "@/lib/blog/myjkkn";

const SITE_URL = "https://cas.jkkn.ac.in";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const s = (url: string, changeFrequency: "weekly" | "monthly" | "yearly", priority: number) =>
    ({ url, changeFrequency, priority });

  // Admission wording moved to 2027-28 on this day.
  const YEAR_SWITCH = "2026-12-23";

  const staticRoutes: MetadataRoute.Sitemap = [
    // Homepage
    { ...s(SITE_URL, "weekly", 1.0), lastModified: YEAR_SWITCH },

    // About
    s(`${SITE_URL}/about`, "monthly", 0.7),
    s(`${SITE_URL}/about/our-institution`, "monthly", 0.7),
    s(`${SITE_URL}/about/our-management`, "monthly", 0.7),
    s(`${SITE_URL}/about/our-trust`, "monthly", 0.7),
    s(`${SITE_URL}/about/vision-mission`, "monthly", 0.7),

    // Admissions, Contact, Placements, Library, Gallery, IQAC
    { ...s(`${SITE_URL}/admissions`, "monthly", 0.8), lastModified: YEAR_SWITCH },
    { ...s(`${SITE_URL}/admissions/courses`, "monthly", 0.85), lastModified: YEAR_SWITCH },
    // Fee table for every programme (2026-12-05): it was in no sitemap, so Google and AI crawlers
    // had to find the page through links alone.
    s(`${SITE_URL}/fee-structure`, "monthly", 0.8),
    // The proposed TFD (AI) admission page is noindex until approval (GL6-379), so it is not listed.
    ...getAllAdmissionSlugs()
      .filter((slug) => !["bsc-textile-fashion-designing-ai-self-finance", "bsc-visual-communication-ai-self-finance", "bcom-ai-self-finance"].includes(slug))
      .map((slug) => ({ ...s(`${SITE_URL}/admissions/${slug}`, "monthly", 0.85), lastModified: YEAR_SWITCH })),
    s(`${SITE_URL}/contact`, "yearly", 0.6),
    s(`${SITE_URL}/placements`, "monthly", 0.8),
    s(`${SITE_URL}/library`, "monthly", 0.6),
    s(`${SITE_URL}/gallery`, "monthly", 0.6),

    // IQAC
    s(`${SITE_URL}/iqac`, "yearly", 0.5),
    s(`${SITE_URL}/iqac/naac`, "yearly", 0.5),
    s(`${SITE_URL}/iqac/objectives-functions`, "yearly", 0.5),
    s(`${SITE_URL}/iqac/role-responsibilities`, "yearly", 0.5),
    s(`${SITE_URL}/iqac/vision-mission`, "yearly", 0.5),
    s(`${SITE_URL}/iqac/minutes-of-meeting`, "yearly", 0.5),

    // NIRF / Others
    s(`${SITE_URL}/approvals`, "monthly", 0.7),
    s(`${SITE_URL}/nirf`, "yearly", 0.5),
    s(`${SITE_URL}/nirf/nirf-2025`, "yearly", 0.5),
    s(`${SITE_URL}/others`, "yearly", 0.4),
    s(`${SITE_URL}/others/academic-calendar`, "monthly", 0.6),
    s(`${SITE_URL}/others/privacy-policy`, "yearly", 0.3),

    // Blog (parent + static posts)
    s(`${SITE_URL}/blog`, "weekly", 0.7),
    // The two B.Ed posts are NOT listed here, on purpose. Both 301 to JKKN College of
    // Education (next.config, commit 85de03c, 2026-08-05):
    //   /blog/bed-admission-2026-tamil-nadu        -> edu.jkkn.ac.in/admissions
    //   /blog/top-10-career-options-after-bed-2026 -> edu.jkkn.ac.in/blog/...
    // Re-verified live 2026-08-17: both answer 308, both targets answer 200.
    //
    // Listing a 301'd URL in a sitemap gives Google two contradicting instructions -
    // the sitemap says "index this", the server says "it moved" - which slows the very
    // migration the redirect exists to finish. Measured over the 10 days after the
    // redirect went live: edu /admissions rose 63 -> 1,164 impressions and 2 -> 17
    // clicks, while the Arts page fell 12,139 -> 9,547 and 377 -> 266. The transfer is
    // real but roughly a fifth done, and this entry was pulling against it throughout.

    // Events parent
    s(`${SITE_URL}/events`, "weekly", 0.7),

    // Key PDF assets — auto-discovered from public/ folder
    // changefreq: yearly, priority: by document type
    s(`${SITE_URL}/pdf/brochure.pdf`, "yearly", 0.6),
    s(`${SITE_URL}/documents/examinations/Autonomous_Semester-Timetable_AprilMay-_2025.pdf`, "yearly", 0.5),

    // NIRF Rankings (high SEO value — searched by prospective students)
    s(`${SITE_URL}/documents/nirf/NIRF-2025-COLLEGE.pdf`, "yearly", 0.7),
    s(`${SITE_URL}/documents/nirf/NIRF-2025-OVER-All.pdf`, "yearly", 0.7),
    s(`${SITE_URL}/documents/nirf/NIRF-2025-SDG.pdf`, "yearly", 0.7),
    s(`${SITE_URL}/documents/nirf/J.K.K-Nataraja-College-of-Arts-Science20240313-.pdf`, "yearly", 0.5),

    // AICTE Compliance
    s(`${SITE_URL}/documents/aicte/LOA_EOA_Report_23-24.pdf`, "yearly", 0.6),
    s(`${SITE_URL}/documents/aicte/MANDATORY-DISCLOSURE-23-24.pdf`, "yearly", 0.6),

    // RTI
    s(`${SITE_URL}/documents/rti/RTI-2024.pdf`, "yearly", 0.5),

    // IQAC — AQAR (Annual Quality Assurance Reports)
    s(`${SITE_URL}/documents/iqac/aqar/aqar-2018-2019.pdf`, "yearly", 0.5),
    s(`${SITE_URL}/documents/iqac/aqar/aqar-2019-2020.pdf`, "yearly", 0.5),
    s(`${SITE_URL}/documents/iqac/aqar/aqar-2020-2021.pdf`, "yearly", 0.5),
    s(`${SITE_URL}/documents/iqac/aqar/aqar-2021-2022.pdf`, "yearly", 0.5),
    s(`${SITE_URL}/documents/iqac/aqar/aqar-2022-2023.pdf`, "yearly", 0.5),

    // IQAC — Best Practices
    s(`${SITE_URL}/documents/iqac/best-practices/best-practice-2018-2019.pdf`, "yearly", 0.4),
    s(`${SITE_URL}/documents/iqac/best-practices/best-practice-2019-2020.pdf`, "yearly", 0.4),
    s(`${SITE_URL}/documents/iqac/best-practices/best-practice-2020-2021.pdf`, "yearly", 0.4),
    s(`${SITE_URL}/documents/iqac/best-practices/best-practice-2021-2022.pdf`, "yearly", 0.4),
    s(`${SITE_URL}/documents/iqac/best-practices/best-practice-2022-2023.pdf`, "yearly", 0.4),

    // IQAC — College Calendar / Magazine / IIQA / SSR
    s(`${SITE_URL}/documents/iqac/college-calendar/2022-2023.pdf`, "yearly", 0.4),
    s(`${SITE_URL}/documents/iqac/college-magazine/magazine-2020-2021.pdf`, "yearly", 0.4),
    s(`${SITE_URL}/documents/iqac/college-magazine/magazine-2022-2023.pdf`, "yearly", 0.4),
    s(`${SITE_URL}/documents/iqac/iiqa/cycle-1.pdf`, "yearly", 0.5),
    s(`${SITE_URL}/documents/iqac/ssr/cycle-1-2013-2018.pdf`, "yearly", 0.5),

    // IQAC Minutes of Meeting
    s(`${SITE_URL}/documents/Minutes-IQAC-Meeting/Minutes-of-IQAC-Meetings-2019-2020.pdf`, "yearly", 0.3),
    s(`${SITE_URL}/documents/Minutes-IQAC-Meeting/Minutes-of-Meeting-2018-2019.pdf`, "yearly", 0.3),
    s(`${SITE_URL}/documents/Minutes-IQAC-Meeting/Minutes-of-Meeting-2019-2020.pdf`, "yearly", 0.3),
    s(`${SITE_URL}/documents/Minutes-IQAC-Meeting/Minutes-of-Meeting-2022-2023.pdf`, "yearly", 0.3),
    s(`${SITE_URL}/documents/Minutes-IQAC-Meeting/Minutes-of-Meetings-2020-2021.pdf`, "yearly", 0.3),

    // Committees (latest cycle — clean filenames)
    s(`${SITE_URL}/documents/committees/Anti_Ragging-committee-2024.pdf`, "yearly", 0.4),
    s(`${SITE_URL}/documents/committees/Grievance-Redressal-Cell-2024.pdf`, "yearly", 0.4),
    s(`${SITE_URL}/documents/committees/Institution-Industry-Cell-2024.pdf`, "yearly", 0.4),
    s(`${SITE_URL}/documents/committees/Internal-committee-2024.pdf`, "yearly", 0.4),
    s(`${SITE_URL}/documents/committees/Internal-Quality-Assurance-Cell-2024.pdf`, "yearly", 0.4),
    s(`${SITE_URL}/documents/committees/SC-ST-Committee-2024.pdf`, "yearly", 0.4),
    s(`${SITE_URL}/documents/committees/4-ICC-Merged.pdf`, "yearly", 0.4),
    s(`${SITE_URL}/documents/committees/6-iqac.pdf`, "yearly", 0.4),
    s(`${SITE_URL}/documents/committees/28-LOA_EOA_merged_2026.pdf`, "yearly", 0.5),

    // Programmes parent
    s(`${SITE_URL}/programmes`, "monthly", 0.8),

    // Programmes — Aided UG
    s(`${SITE_URL}/programmes/aided/ug/ba-history`, "monthly", 0.9),
    s(`${SITE_URL}/programmes/aided/ug/bcom`, "monthly", 0.9),
    s(`${SITE_URL}/programmes/aided/ug/bsc-chemistry`, "monthly", 0.9),
    s(`${SITE_URL}/programmes/aided/ug/bsc-zoology`, "monthly", 0.9),

    // Programmes — Aided PG
    s(`${SITE_URL}/programmes/aided/pg/ma-history`, "monthly", 0.9),
    s(`${SITE_URL}/programmes/aided/pg/mca`, "monthly", 0.9),
    s(`${SITE_URL}/programmes/aided/pg/msc-chemistry`, "monthly", 0.9),
    s(`${SITE_URL}/programmes/aided/pg/msc-zoology`, "monthly", 0.9),

    // Programmes — Aided PhD
    s(`${SITE_URL}/programmes/aided/phd/chemistry`, "monthly", 0.9),
    s(`${SITE_URL}/programmes/aided/phd/tamil`, "monthly", 0.9),
    s(`${SITE_URL}/programmes/aided/phd/zoology`, "monthly", 0.9),

    // Programmes — Self-Finance UG
    s(`${SITE_URL}/programmes/self-finance/ug/ba-english`, "monthly", 0.9),
    s(`${SITE_URL}/programmes/self-finance/ug/bba`, "monthly", 0.9),
    s(`${SITE_URL}/programmes/self-finance/ug/bca`, "monthly", 0.9),
    s(`${SITE_URL}/programmes/self-finance/ug/bcom-ca`, "monthly", 0.9),
    // lastModified set 2026-10-02 (GL6-383); the proposed B.Com (AI) page is noindex until approval and not listed.
    { ...s(`${SITE_URL}/programmes/self-finance/ug/bsc-ai-ds`, "monthly", 0.9), lastModified: "2026-10-02" },
    { ...s(`${SITE_URL}/bsc-ai-data-science-colleges-in-tamil-nadu`, "monthly", 0.8), lastModified: "2026-10-02" },
    // lastModified set 2026-10-01 (GL6-363): this page was "URL is unknown to Google".
    { ...s(`${SITE_URL}/programmes/self-finance/ug/bsc-computer-science`, "monthly", 0.9), lastModified: "2026-10-01" },
    { ...s(`${SITE_URL}/bsc-computer-science-colleges-in-tamil-nadu`, "monthly", 0.8), lastModified: "2026-10-01" },
    // lastModified set 2026-10-01 (GL6-375): rewritten after the cyber keyword family was lost in the relaunch.
    { ...s(`${SITE_URL}/programmes/self-finance/ug/bsc-cs-cyber-security`, "monthly", 0.9), lastModified: "2026-10-01" },
    { ...s(`${SITE_URL}/bsc-cyber-security-colleges-in-tamil-nadu`, "monthly", 0.8), lastModified: "2026-10-01" },
    // lastModified set 2026-10-02 (GL6-384).
    { ...s(`${SITE_URL}/programmes/self-finance/ug/bsc-microbiology`, "monthly", 0.9), lastModified: "2026-10-02" },
    { ...s(`${SITE_URL}/bsc-microbiology-colleges-in-tamil-nadu`, "monthly", 0.8), lastModified: "2026-10-02" },
    // lastModified set 2026-09-30 (GL6-356) so Google re-reads the rewritten physics pages.
    { ...s(`${SITE_URL}/programmes/self-finance/ug/bsc-physics`, "monthly", 0.9), lastModified: "2026-09-30" },
    s(`${SITE_URL}/programmes/self-finance/ug/bsc-maths`, "monthly", 0.9),
    { ...s(`${SITE_URL}/bsc-physics-colleges-in-tamil-nadu`, "monthly", 0.8), lastModified: "2026-09-30" },
    s(`${SITE_URL}/programmes/self-finance/ug/bsc-clinical-lab-technology`, "monthly", 0.9),
    // lastModified set 2026-10-01 (GL6-379); the proposed TFD (AI) page is noindex until approval and not listed.
    { ...s(`${SITE_URL}/programmes/self-finance/ug/bsc-textile-fashion-designing`, "monthly", 0.9), lastModified: "2026-10-01" },
    { ...s(`${SITE_URL}/bsc-fashion-designing-colleges-in-tamil-nadu`, "monthly", 0.8), lastModified: "2026-10-01" },
    // lastModified set 2026-10-02 (GL6-380); the proposed VisCom (AI) page is noindex until approval and not listed.
    { ...s(`${SITE_URL}/programmes/self-finance/ug/bsc-visual-communication`, "monthly", 0.9), lastModified: "2026-10-02" },
    { ...s(`${SITE_URL}/bsc-visual-communication-colleges-in-tamil-nadu`, "monthly", 0.8), lastModified: "2026-10-02" },

    // Programmes — Self-Finance PG
    s(`${SITE_URL}/programmes/self-finance/pg/ma-english`, "monthly", 0.9),
    s(`${SITE_URL}/programmes/self-finance/pg/mcom`, "monthly", 0.9),
    s(`${SITE_URL}/programmes/self-finance/pg/msc-computer-science`, "monthly", 0.9),
    s(`${SITE_URL}/programmes/self-finance/pg/msc-cs-data-analytics`, "monthly", 0.9),
    s(`${SITE_URL}/programmes/self-finance/pg/msc-mathematics`, "monthly", 0.9),

    // Departments parent
    s(`${SITE_URL}/departments`, "monthly", 0.7),

    // Departments — Aided
    s(`${SITE_URL}/departments/aided/chemistry`, "monthly", 0.8),
    s(`${SITE_URL}/departments/aided/commerce`, "monthly", 0.8),
    s(`${SITE_URL}/departments/aided/computer-science`, "monthly", 0.8),
    s(`${SITE_URL}/departments/aided/economics`, "monthly", 0.8),
    s(`${SITE_URL}/departments/aided/english`, "monthly", 0.8),
    s(`${SITE_URL}/departments/aided/geography`, "monthly", 0.8),
    s(`${SITE_URL}/departments/aided/history`, "monthly", 0.8),
    s(`${SITE_URL}/departments/aided/library`, "monthly", 0.8),
    s(`${SITE_URL}/departments/aided/mathematics`, "monthly", 0.8),
    s(`${SITE_URL}/departments/aided/physical-education`, "monthly", 0.8),
    s(`${SITE_URL}/departments/aided/physics`, "monthly", 0.8),
    s(`${SITE_URL}/departments/aided/tamil`, "monthly", 0.8),
    s(`${SITE_URL}/departments/aided/zoology`, "monthly", 0.8),

    // Departments — Self-Finance
    { ...s(`${SITE_URL}/departments/self-finance/ai-data-science`, "monthly", 0.8), lastModified: "2026-10-02" },
    s(`${SITE_URL}/departments/self-finance/business-administration`, "monthly", 0.8),
    s(`${SITE_URL}/departments/self-finance/commerce`, "monthly", 0.8),
    s(`${SITE_URL}/departments/self-finance/computer-applications`, "monthly", 0.8),
    { ...s(`${SITE_URL}/departments/self-finance/computer-science`, "monthly", 0.8), lastModified: "2026-10-01" },
    { ...s(`${SITE_URL}/departments/self-finance/cyber-security`, "monthly", 0.8), lastModified: "2026-10-01" },
    s(`${SITE_URL}/departments/self-finance/english`, "monthly", 0.8),
    s(`${SITE_URL}/departments/self-finance/mathematics`, "monthly", 0.8),
    { ...s(`${SITE_URL}/departments/self-finance/microbiology`, "monthly", 0.8), lastModified: "2026-10-02" },
    { ...s(`${SITE_URL}/departments/self-finance/physics`, "monthly", 0.8), lastModified: "2026-09-30" },
    s(`${SITE_URL}/departments/self-finance/tamil`, "monthly", 0.8),
    { ...s(`${SITE_URL}/departments/self-finance/textile-fashion-designing`, "monthly", 0.8), lastModified: "2026-10-01" },
    { ...s(`${SITE_URL}/departments/self-finance/visual-communication`, "monthly", 0.8), lastModified: "2026-10-02" },

    // Faculty parent
    s(`${SITE_URL}/faculty`, "monthly", 0.7),

    // Careers (openings live from MyJKKN)
    s(`${SITE_URL}/careers`, "weekly", 0.6),

    // Facilities
    s(`${SITE_URL}/facilities`, "monthly", 0.7),
    s(`${SITE_URL}/facilities/auditorium`, "yearly", 0.7),
    s(`${SITE_URL}/facilities/bank-post-office`, "yearly", 0.7),
    s(`${SITE_URL}/facilities/classroom`, "yearly", 0.7),
    s(`${SITE_URL}/facilities/food-court`, "yearly", 0.7),
    s(`${SITE_URL}/facilities/hostel`, "yearly", 0.7),
    s(`${SITE_URL}/facilities/labs`, "yearly", 0.7),
    s(`${SITE_URL}/facilities/seminar-hall`, "yearly", 0.7),
    s(`${SITE_URL}/facilities/sports-club`, "yearly", 0.7),
    s(`${SITE_URL}/facilities/transport`, "yearly", 0.7),

    // City landing pages
    { ...s(`${SITE_URL}/erode`, "monthly", 0.8), lastModified: YEAR_SWITCH },
    { ...s(`${SITE_URL}/namakkal`, "monthly", 0.8), lastModified: YEAR_SWITCH },
    { ...s(`${SITE_URL}/salem`, "monthly", 0.8), lastModified: YEAR_SWITCH },
    { ...s(`${SITE_URL}/tiruppur`, "monthly", 0.8), lastModified: YEAR_SWITCH },
    { ...s(`${SITE_URL}/coimbatore`, "monthly", 0.8), lastModified: YEAR_SWITCH },
    { ...s(`${SITE_URL}/komarapalayam`, "monthly", 0.8), lastModified: YEAR_SWITCH },
    { ...s(`${SITE_URL}/tiruchengode`, "monthly", 0.8), lastModified: YEAR_SWITCH },
    { ...s(`${SITE_URL}/bhavani`, "monthly", 0.8), lastModified: YEAR_SWITCH },
    { ...s(`${SITE_URL}/sankagiri`, "monthly", 0.8), lastModified: YEAR_SWITCH },
    { ...s(`${SITE_URL}/pallipalayam`, "monthly", 0.8), lastModified: YEAR_SWITCH },
    { ...s(`${SITE_URL}/rasipuram`, "monthly", 0.8), lastModified: YEAR_SWITCH },
    { ...s(`${SITE_URL}/perundurai`, "monthly", 0.8), lastModified: YEAR_SWITCH },
    { ...s(`${SITE_URL}/gobichettipalayam`, "monthly", 0.8), lastModified: YEAR_SWITCH },
  ];

  // Dynamic routes from Supabase
  let dynamicRoutes: MetadataRoute.Sitemap = [];

  try {
    const supabase = await createClient();
    const collegeId = process.env.NEXT_PUBLIC_COLLEGE_ID ?? "arts-science";

    // BLOG_SOURCE=myjkkn: the published posts come from MyJKKN (never throws; empty on an outage).
    const blogRows = blogFromMyJkkn()
      ? listAllPosts().then((posts) => ({
          data: posts
            .filter((p) => !p.seo.noindex)
            .map((p) => ({ slug: p.slug, updated_at: p.updated_at, created_at: p.created_at })),
        }))
      : supabase
          .from("blogs")
          .select("slug, updated_at, created_at")
          .eq("college_id", collegeId)
          .eq("is_published", true);

    const [{ data: blogs }, { data: events }, { data: faculty }] = await Promise.all([
      blogRows,
      supabase
        .from("events")
        .select("slug, event_date, created_at")
        .eq("college_id", collegeId)
        .eq("is_published", true),
      supabase
        .from("faculty")
        .select("id, slug, updated_at, created_at")
        .eq("college_id", collegeId)
        .eq("is_active", true)
        .eq("synced_from_api", true),
    ]);

    if (blogs) {
      dynamicRoutes = dynamicRoutes.concat(
        blogs.map((blog) => ({
          url: `${SITE_URL}/blog/campus/${blog.slug}`,
          lastModified: blog.updated_at ?? blog.created_at ?? undefined,
          changeFrequency: "weekly" as const,
          priority: 0.7,
        }))
      );
    }

    if (events) {
      dynamicRoutes = dynamicRoutes.concat(
        events.map((event) => ({
          url: `${SITE_URL}/events/${event.slug}`,
          lastModified: event.event_date ?? event.created_at ?? undefined,
          changeFrequency: "weekly" as const,
          priority: 0.6,
        }))
      );
    }

    if (faculty) {
      dynamicRoutes = dynamicRoutes.concat(
        faculty
          .filter((f) => f.slug || f.id)
          .map((f) => ({
            url: `${SITE_URL}/faculty/${f.slug ?? f.id}`,
            lastModified: f.updated_at ?? f.created_at ?? undefined,
            changeFrequency: "monthly" as const,
            priority: 0.6,
          }))
      );
    }
  } catch (err) {
    console.error("[sitemap] Supabase fetch failed:", err);
  }

  // Open job postings from MyJKKN (empty if the API is unreachable)
  const { jobs } = await getCollegeJobs();
  const careerRoutes: MetadataRoute.Sitemap = jobs.map((job) => ({
    url: `${SITE_URL}/careers/${job.id}`,
    lastModified: job.posted_at ?? undefined,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...dynamicRoutes, ...careerRoutes];
}
