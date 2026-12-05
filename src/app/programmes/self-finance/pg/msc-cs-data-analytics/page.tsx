'use client';

import ProgrammeEnquirySection from "@/components/lead/ProgrammeEnquirySection";
import { FEE_YEAR, mqFee } from "@/data/self-finance-fees";
import BrochureWhatsAppLink from "@/components/lead/BrochureWhatsAppLink";
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { BookOpen, Users, Award, DollarSign, Briefcase, Library, GraduationCap, Building2, Lightbulb, CheckCircle2, Clock, FileText, Globe, ChevronDown, ArrowRight, Sparkles, Target, Code, Cpu, Database, Brain, BarChart3, Cloud } from 'lucide-react';
import CountUp from '@/components/ui/CountUp';
import Marquee from '@/components/ui/Marquee';

/* ─── Scroll-reveal hook ─── */
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

/* ─── Reveal wrapper ─── */
function RevealSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ─── GlassCard component ─── */
function GlassCard({ children, className = '', hover = true }: { children: React.ReactNode; className?: string; hover?: boolean }) {
  return (
    <div className={`bg-white/40 backdrop-blur-xl rounded-2xl shadow-[0_8px_32px_rgba(11,109,65,0.08)] border border-white/60 ${hover ? 'hover:bg-white/60 hover:shadow-[0_8px_32px_rgba(11,109,65,0.15)] hover:-translate-y-2' : ''} transition-all duration-300 ${className}`}>
      {children}
    </div>
  );
}

/* ─── Section badge ─── */
function SectionBadge({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center gap-2 bg-brand-green/10 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-semibold border border-brand-green/15 text-brand-green mb-4">
      <Sparkles className="w-3.5 h-3.5" />
      {text}
    </span>
  );
}

export default function MScCSDataAnalyticsPage() {
  const [activeYear, setActiveYear] = useState(1);
  const [activeFAQ, setActiveFAQ] = useState(0);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden py-12" style={{ backgroundColor: '#eaf1e2' }}>
        <div className="container mx-auto px-4 relative z-10">
          <RevealSection>
            <div className="max-w-4xl mx-auto text-center">
              <span className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md px-5 py-2 rounded-full text-sm font-semibold mb-6 border border-white/90 text-gray-900">
                <GraduationCap className="w-4 h-4 text-brand-green" />
                UGC 2(f) & 12(B) Recognised College
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-brand-green">
                Master of Science in{' '}
                <span className="text-brand-green">
                  Computer Science
                </span>
              </h1>
              <p className="text-xl md:text-2xl font-medium mb-6 text-gray-700">
                Specialization in Data Analytics & Machine Learning
              </p>

              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/80 text-gray-900">
                  <Clock className="w-5 h-5 text-brand-green" />
                  <span>2 Years Duration</span>
                </div>
                <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/80 text-gray-900">
                  <FileText className="w-5 h-5 text-brand-green" />
                  <span>4 Semesters</span>
                </div>
                <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/80 text-gray-900">
                  <Users className="w-5 h-5 text-brand-green" />
                  <span>Full-Time Programme</span>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=cas.jkkn.ac.in&utm_campaign=programmes-self-finance-pg-msc-cs-data-analytics" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green/90 text-white px-7 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                  Apply Now
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a href="#curriculum" className="inline-flex items-center gap-2 bg-white/70 hover:bg-brand-green text-gray-900 hover:text-white border-2 border-white/80 hover:border-brand-green px-7 py-3 rounded-lg font-semibold backdrop-blur-sm transition-all">
                  View Learning Framework
                </a>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Quick Info Cards */}
      <section className="relative z-10 -mt-12 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {[
              { icon: <DollarSign className="w-7 h-7" />, stat: mqFee('self-finance/pg/msc-cs-data-analytics'), title: 'Annual Fee (MQ)', desc: `${FEE_YEAR} · GQ: As Per Government Norm` },
              { icon: <GraduationCap className="w-7 h-7" />, stat: 'NAAC', title: 'Accredited, Grade B', desc: 'Quality assured education' },
              { icon: <Cpu className="w-7 h-7" />, stat: 'Advanced', title: 'Data Science Labs', desc: 'GPU-powered computing' },
              { icon: <Award className="w-7 h-7" />, stat: 'Industry', title: 'Live Projects', desc: 'Real-world data experience' },
            ].map((card, idx) => (
              <RevealSection key={idx} delay={idx * 100}>
                <GlassCard className="p-6 text-center">
                  <div className="w-14 h-14 mx-auto mb-4 bg-brand-green/10 backdrop-blur-sm rounded-lg flex items-center justify-center border border-brand-green/15 text-brand-green group-hover:text-emerald-600 transition-colors">
                    {card.icon}
                  </div>
                  <span className="block text-3xl font-bold text-brand-green mb-1">{card.stat}</span>
                  <h3 className="font-bold text-brand-green mb-1">{card.title}</h3>
                  <p className="text-sm text-gray-600">{card.desc}</p>
                </GlassCard>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry form high on the page (DEP-109, 2026-11-13) */}
      <ProgrammeEnquirySection slug="msc-cs-data-analytics-self-finance" name={"M.Sc. CS (Data Analytics)"} category="Self-Finance" />

      {/* Programme Overview */}
      <section className="py-16 bg-brand-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-8 items-center">
            <RevealSection className="lg:col-span-3">
              <SectionBadge text="About the Programme" />
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Programme{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-500">
                  Overview
                </span>
              </h2>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                The Master of Science in Computer Science with specialization in Data Analytics is a comprehensive two-year postgraduate programme designed to transform Learners into skilled data professionals. Taught at a UGC 2(f) & 12(B) recognised autonomous college, this programme offers an intensive blend of advanced computer science concepts, statistical analysis, machine learning algorithms, and cutting-edge big data technologies, preparing graduates for leadership roles in the rapidly evolving field of data science.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Our progressive education philosophy emphasizes experiential learning through industry projects, research dissertations, and hands-on work with real-world datasets. The curriculum integrates theoretical foundations with practical applications using Python, R, SQL, TensorFlow, and cloud platforms like AWS and Azure, equipping graduates with the analytical skills demanded by leading technology companies, consulting firms, and research organizations worldwide.
              </p>

              <div className="grid sm:grid-cols-2 gap-3">
                {['Industry-Aligned Learning Framework', 'Expert Senior Learners', 'GPU-Powered Lab Infrastructure', 'Industry Internship Programme'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </RevealSection>

            <RevealSection className="lg:col-span-2" delay={200}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/illustrations/ai-data.webp"
                  alt="Data Analytics Lab"
                  className="w-full h-auto"
                />
                <span className="absolute top-4 right-4 bg-gradient-to-r from-brand-green to-emerald-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                  Since 1952
                </span>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Eligibility & Admission Criteria */}
      <section className="py-16 bg-white" id="eligibility">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <RevealSection>
              <div className="text-center mb-12">
                <SectionBadge text="Admissions" />
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Eligibility &{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-500">
                    Admission Criteria
                  </span>
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Requirements for joining the M.Sc Computer Science (Data Analytics) programme, as set by the{' '}
                  <a href="https://www.periyaruniversity.ac.in/Documents/2026/CDC/pg.pdf" target="_blank" rel="noopener noreferrer" className="text-brand-green underline">Periyar University eligibility list for 2026-27</a>
                </p>
              </div>
            </RevealSection>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: <GraduationCap className="w-8 h-8 text-white" />,
                  title: 'Academic Qualification',
                  items: ['A pass in a B.Sc or BCA degree in one of the computing disciplines listed', 'Or a degree of another university accepted by the Periyar University Syndicate as equivalent', 'No minimum percentage in the regulation']
                },
                {
                  icon: <FileText className="w-8 h-8 text-white" />,
                  title: 'Accepted Disciplines',
                  items: ['B.Sc Computer Science, Computer Technology, Information Science or Information Technology', 'BCA', 'B.Sc Data Analytics or Data Science', 'B.Sc CS (AI & ML), CS (AI & DS), Cyber Security, Internet of Things or Digital and Cyber Forensic Science']
                },
                {
                  icon: <BookOpen className="w-8 h-8 text-white" />,
                  title: 'Documents Required',
                  items: ['UG Degree Certificate & Mark Sheets', 'Transfer Certificate', 'Migration Certificate', 'Community Certificate', 'Passport Size Photographs', 'Aadhaar Card Copy']
                }
              ].map((card, idx) => (
                <RevealSection key={idx} delay={idx * 150}>
                  <GlassCard className="p-8 h-full">
                    <div className="w-16 h-16 bg-gradient-to-br from-brand-green to-emerald-500 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-brand-green/20">
                      {card.icon}
                    </div>
                    <h3 className="text-xl font-bold text-brand-green mb-4">{card.title}</h3>
                    <ul className="space-y-2 text-gray-700">
                      {card.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-emerald-500 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programme Learning Framework */}
      <section className="py-16 bg-brand-cream" id="curriculum">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <RevealSection>
              <div className="text-center mb-12">
                <SectionBadge text="Learning Framework" />
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Programme{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-500">
                    Learning Framework
                  </span>
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Comprehensive learning pathway designed to build expertise in data analytics and machine learning
                </p>
              </div>
            </RevealSection>

            <RevealSection>
              <div className="flex justify-center gap-2 mb-8">
                {[1, 2].map((year) => (
                  <button
                    key={year}
                    onClick={() => setActiveYear(year)}
                    className={`px-6 py-3 rounded-lg font-semibold transition-all ${activeYear === year
                        ? 'bg-gradient-to-r from-brand-green to-emerald-500 text-white shadow-lg shadow-brand-green/25'
                        : 'bg-white text-brand-green hover:bg-brand-green/5'
                      }`}
                  >
                    Year {year}
                  </button>
                ))}
              </div>
            </RevealSection>

            {activeYear === 1 && (
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: 'Learning Period I',
                    subjects: [
                      '25PDAC01 – Descriptive Statistics',
                      '25PDAC02 – Foundations of Data Science',
                      '25PDAC03 – Linear Algebra',
                      '25PDACP01 – Oracle and SQL Lab',
                      '25PDACP02 – Data Analytics Lab I (R, SPSS, SciLab)',
                      '25PDAE01 / 25PDAE02 – Data Structures / Information Retrieval',
                      '25PDAE03 / 25PDAE04 – RDBMS and SQL / Information Security',
                    ]
                  },
                  {
                    title: 'Learning Period II',
                    subjects: [
                      '25PDAC04 – Machine Learning',
                      '25PDAC05 – Big Data Framework',
                      '25PDACP03 – Data Analytics Lab II (Hadoop, Map Reduce & R, SPSS)',
                      '25PDACP04 – Machine Learning and Python Lab',
                      '25PDAE05 / 25PDAE06 – Data Science with Python / Web Data Analytics',
                      '25PDAE07 / 25PDAE08 – Social Media Analytics / Customer Analytics',
                      'Extra Disciplinary Course [EDC] – I',
                      '25PHR001 – Fundamental Study of Human Rights',
                    ]
                  }
                ].map((sem, idx) => (
                  <RevealSection key={idx} delay={idx * 150}>
                    <GlassCard className="overflow-hidden" hover={false}>
                      <div className="bg-gradient-to-r from-brand-green to-emerald-500 text-white px-6 py-4">
                        <h4 className="text-xl font-bold">{sem.title}</h4>
                      </div>
                      <div className="p-6">
                        <ul className="space-y-3">
                          {sem.subjects.map((subject, i) => (
                            <li key={i} className="flex items-start gap-2 text-gray-700">
                              <span className="text-emerald-500 mt-1">•</span>
                              <span>{subject}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </GlassCard>
                  </RevealSection>
                ))}
              </div>
            )}

            {activeYear === 2 && (
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: 'Learning Period III',
                    subjects: [
                      '23PDA07 – Core 7: Big Data with Spark and Hive',
                      '23PDA08 – Core 8: Applied Statistics',
                      '23PDA09 – Core 9: Data Mining',
                      '23PDA10 – Core 10: Research Methodology',
                      '23PDAE – Elective V',
                      '23PDAP05 – Lab 5: Data Analytics Lab III (Spark, Hive)',
                      '23PDAP06 – Lab 6: Data Mining and Visualization Lab',
                      '23PDASP – NME / Skill Enhancement Course (SEC)',
                      '23PDAIT1 – Internship / Industrial Activity',
                    ]
                  },
                  {
                    title: 'Learning Period IV',
                    subjects: [
                      '23PDA11 – Core 11: Cloud Computing',
                      '23PDA12 – Core 12: Cyber Security',
                      '23PDAPR1 – Project Work and Viva-Voce',
                      '23PDAE – Elective VI',
                      '23PDASP – Skill Enhancement Course – III / Professional Competency Skill',
                      '23PDAEX01 – Extension Activity',
                    ]
                  }
                ].map((sem, idx) => (
                  <RevealSection key={idx} delay={idx * 150}>
                    <GlassCard className="overflow-hidden" hover={false}>
                      <div className="bg-gradient-to-r from-brand-green to-emerald-500 text-white px-6 py-4">
                        <h4 className="text-xl font-bold">{sem.title}</h4>
                      </div>
                      <div className="p-6">
                        <ul className="space-y-3">
                          {sem.subjects.map((subject, i) => (
                            <li key={i} className="flex items-start gap-2 text-gray-700">
                              <span className="text-emerald-500 mt-1">•</span>
                              <span>{subject}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </GlassCard>
                  </RevealSection>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Programme Learning Outcomes */}
      <section className="py-16 bg-white" id="outcomes">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <RevealSection>
              <div className="text-center mb-12">
                <SectionBadge text="Outcomes" />
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Programme Learning{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-500">
                    Outcomes
                  </span>
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Skills and competencies you will develop through this programme
                </p>
              </div>
            </RevealSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: <Database className="w-6 h-6 text-white" />, title: 'Data Engineering Expertise', description: 'Design and implement robust data pipelines, ETL processes, and data warehousing solutions using modern big data technologies like Hadoop, Spark, and cloud platforms.' },
                { icon: <Brain className="w-6 h-6 text-white" />, title: 'Machine Learning Proficiency', description: 'Build, train, and deploy machine learning models for classification, regression, clustering, and predictive analytics using scikit-learn, TensorFlow, and PyTorch frameworks.' },
                { icon: <BarChart3 className="w-6 h-6 text-white" />, title: 'Statistical Analysis Skills', description: 'Apply advanced statistical methods, hypothesis testing, regression analysis, and probability theory to derive actionable insights from complex datasets.' },
                { icon: <Target className="w-6 h-6 text-white" />, title: 'Data Visualization Mastery', description: 'Create compelling visualizations and interactive dashboards using Tableau, Power BI, Matplotlib, and D3.js to communicate insights effectively to stakeholders.' },
                { icon: <Cpu className="w-6 h-6 text-white" />, title: 'Deep Learning Capabilities', description: 'Implement deep neural networks, CNNs for computer vision, RNNs for sequence modeling, and transformers for NLP applications using cutting-edge frameworks.' },
                { icon: <Users className="w-6 h-6 text-white" />, title: 'Professional Communication', description: 'Effectively communicate analytical findings through technical reports, executive presentations, and data storytelling while collaborating in cross-functional teams.' }
              ].map((outcome, idx) => (
                <RevealSection key={idx} delay={idx * 100}>
                  <GlassCard className="relative p-6 group h-full">
                    <div className="w-12 h-12 bg-gradient-to-br from-brand-green to-emerald-500 rounded-lg flex items-center justify-center mb-4 shadow-lg shadow-brand-green/20 group-hover:shadow-brand-green/30 transition-shadow">
                      {outcome.icon}
                    </div>
                    <h3 className="text-lg font-bold text-brand-green mb-2">{outcome.title}</h3>
                    <p className="text-gray-600 text-sm">{outcome.description}</p>
                  </GlassCard>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Career Opportunities */}
      <section className="py-16 bg-brand-cream" id="careers">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <RevealSection>
              <div className="text-center mb-12">
                <SectionBadge text="Careers" />
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Career{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-500">
                    Opportunities
                  </span>
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Diverse career pathways await M.Sc Data Analytics graduates
                </p>
              </div>
            </RevealSection>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {[
                { icon: <Cloud className="w-6 h-6" />, title: 'Data Scientist', desc: 'Build predictive models and derive insights at tech giants and startups' },
                { icon: <Code className="w-6 h-6" />, title: 'ML Engineer', desc: 'Design and deploy machine learning systems at scale' },
                { icon: <BarChart3 className="w-6 h-6" />, title: 'Business Intelligence Analyst', desc: 'Transform data into strategic business decisions' },
                { icon: <Database className="w-6 h-6" />, title: 'Data Engineer', desc: 'Build robust data pipelines and infrastructure' },
                { icon: <Lightbulb className="w-6 h-6" />, title: 'Research Scientist', desc: 'Advance AI research at labs and universities' },
                { icon: <Globe className="w-6 h-6" />, title: 'Analytics Consultant', desc: 'Strategic consulting at Big 4 and tech consultancies' },
                { icon: <Briefcase className="w-6 h-6" />, title: 'Product Analyst', desc: 'Drive product decisions with data at tech companies' },
                { icon: <Brain className="w-6 h-6" />, title: 'AI Specialist', desc: 'Develop cutting-edge AI solutions for enterprises' }
              ].map((career, idx) => (
                <RevealSection key={idx} delay={idx * 80}>
                  <GlassCard className="p-6 group h-full">
                    <div className="w-12 h-12 bg-gradient-to-br from-brand-green to-emerald-500 rounded-lg flex items-center justify-center mb-4 text-white group-hover:shadow-lg group-hover:shadow-brand-green/20 transition-all">
                      {career.icon}
                    </div>
                    <h3 className="font-bold text-brand-green mb-2">{career.title}</h3>
                    <p className="text-sm text-gray-600">{career.desc}</p>
                  </GlassCard>
                </RevealSection>
              ))}
            </div>

            <RevealSection>
              <GlassCard className="p-8" hover={false}>
                <h3 className="text-2xl font-bold text-brand-green mb-6 text-center">Key Employment Sectors</h3>
                <div className="flex flex-wrap justify-center gap-3">
                  {[
                    'Information Technology', 'Banking & Finance', 'Healthcare & Pharma', 'E-commerce & Retail',
                    'Consulting Firms', 'Telecommunications', 'Insurance & Actuarial', 'Manufacturing & Supply Chain',
                    'Media & Entertainment', 'Government & Public Sector', 'Research & Academia', 'Startups & Unicorns'
                  ].map((sector, idx) => (
                    <span key={idx} className="px-4 py-2 bg-brand-green/5 hover:bg-gradient-to-r hover:from-brand-green hover:to-emerald-500 hover:text-white text-brand-green rounded-full text-sm font-medium transition-all cursor-default border border-brand-green/15">
                      {sector}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Learning Facilities */}
      <section className="py-16 bg-white" id="facilities">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <RevealSection>
              <div className="text-center mb-12">
                <SectionBadge text="Infrastructure" />
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Department{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-500">
                    Facilities
                  </span>
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  State-of-the-art infrastructure supporting world-class data science education
                </p>
              </div>
            </RevealSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'High-Performance Computing Lab', description: 'GPU-powered workstations with NVIDIA Tesla cards, 128GB RAM systems, and high-speed SSD storage for deep learning and big data processing.', image: '/images/illustrations/ai-data.webp' },
                { title: 'Cloud Computing Infrastructure', description: 'Access to AWS, Azure, and Google Cloud Platform with dedicated educational credits for Learners to deploy and scale analytics solutions.', image: '/images/illustrations/computers.webp' },
                { title: 'Big Data Analytics Cluster', description: 'Dedicated Hadoop and Spark cluster for processing terabytes of data, enabling hands-on experience with distributed computing frameworks.', image: '/images/illustrations/ai-data.webp' },
                { title: 'Enterprise Software Suite', description: 'Licensed access to Tableau, Power BI, SAS, SPSS, MATLAB, and industry-standard analytics tools for comprehensive learning experience.', image: '/images/illustrations/computers.webp' },
                { title: 'Research & Innovation Center', description: 'Dedicated space for dissertation work, industry collaborations, and research projects with mentorship from industry experts and Senior Learners.', image: '/images/illustrations/research.webp' },
                { title: 'Digital Learning Commons & Resources', description: 'Access to IEEE, ACM, Springer, and other academic databases with thousands of research papers, journals, and e-books on data science topics.', image: '/images/illustrations/digital-library.webp' }
              ].map((facility, idx) => (
                <RevealSection key={idx} delay={idx * 100}>
                  <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-brand-cream group">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={facility.image}
                        alt={facility.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-green/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-brand-green mb-2">{facility.title}</h3>
                      <p className="text-gray-600 text-sm">{facility.description}</p>
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-brand-cream" id="why-choose">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <RevealSection>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[500px]">
                <Image
                  src="/images/programmes/Campus Life.png"
                  alt="Campus Life at JKKN"
                  fill
                  className="object-cover"
                />
              </div>
            </RevealSection>

            <RevealSection delay={200}>
              <SectionBadge text="Why Us" />
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Why Choose Our M.Sc{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-500">
                  Data Analytics Programme?
                </span>
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Our progressive education approach ensures holistic development, preparing you for success in the data science industry.
              </p>

              <div className="space-y-4">
                {[
                  { title: 'UGC 2(f) & 12(B) Recognised, NAAC Accredited (B)', description: 'Quality-assured education meeting national standards with excellent academic reputation.' },
                  { title: 'Industry-Ready Learning Framework', description: 'Aligned with industry trends covering Python, R, machine learning, big data, and cloud computing.' },
                  { title: 'Advanced Lab Infrastructure', description: 'GPU-powered computing labs with access to AWS, Azure, and Google Cloud Platform.' },
                  { title: 'Expert Senior Learners', description: 'Highly qualified faculty with doctoral degrees and industry experience in data science.' },
                  { title: 'Strong Industry Connections', description: 'Partnerships with leading tech companies, ensuring internships and placement opportunities.' }
                ].map((reason, idx) => (
                  <div key={idx} className="flex gap-4 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-white/80 hover:shadow-lg hover:-translate-y-0.5 transition-all">
                    <div className="w-11 h-11 bg-gradient-to-br from-brand-green to-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-md shadow-brand-green/15">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-green mb-1">{reason.title}</h4>
                      <p className="text-sm text-gray-600">{reason.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="py-16 bg-white" id="faculty">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <RevealSection>
              <div className="text-center mb-12">
                <SectionBadge text="Senior Learners" />
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Our Senior{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-500">
                    Learners
                  </span>
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Meet our experienced and dedicated department team
                </p>
              </div>
            </RevealSection>

            <Marquee pauseOnHover draggable speed={30} className="[--gap:1.5rem]">
              {[
                { name: 'Dr. Rajesh Kumar', designation: 'Head of Department', qualification: 'Ph.D. in Data Science & ML' },
                { name: 'Dr. Priya Shankar', designation: 'Associate Professor', qualification: 'Ph.D. in Artificial Intelligence' },
                { name: 'Mr. Arun Prakash', designation: 'Assistant Professor', qualification: 'M.Tech in Big Data Analytics' },
                { name: 'Ms. Kavitha Raman', designation: 'Assistant Professor', qualification: 'M.Sc CS, Data Science Specialist' }
              ].map((faculty, idx) => (
                <div key={idx} className="w-[260px] flex-shrink-0 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-brand-cream group flex flex-col h-[340px]">
                  <div className="relative h-56 overflow-hidden flex-shrink-0">
                    <Image
                      src="/images/faculties/placeholder-avatar.jpg"
                      alt={faculty.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-green/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-5 text-center flex-1 flex flex-col justify-center">
                    <h4 className="text-lg font-bold text-brand-green mb-1">{faculty.name}</h4>
                    <p className="text-sm font-semibold text-emerald-500 mb-1">{faculty.designation}</p>
                    <p className="text-xs text-gray-600">{faculty.qualification}</p>
                  </div>
                </div>
              ))}
            </Marquee>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-brand-cream" id="faq">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <RevealSection>
              <div className="text-center mb-12">
                <SectionBadge text="FAQ" />
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Frequently Asked{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-500">
                    Questions
                  </span>
                </h2>
                <p className="text-lg text-gray-600">
                  Find answers to common queries about the M.Sc Data Analytics programme
                </p>
              </div>
            </RevealSection>

            <div className="space-y-4">
              {[
                { question: 'What is the duration of the M.Sc Computer Science (Data Analytics) programme?', answer: 'The M.Sc Computer Science (Data Analytics) programme is a 2-year full-time postgraduate degree comprising four semesters with extensive practical laboratory sessions, industry projects, and dissertation work.' },
                { question: 'What are the career opportunities after M.Sc Computer Science Data Analytics?', answer: 'Graduates can pursue careers as Data Scientists, Machine Learning Engineers, Business Intelligence Analysts, Data Engineers, AI Specialists, Research Scientists, Analytics Consultants, and Big Data Architects in IT companies, startups, financial institutions, healthcare, e-commerce, and research organizations.' },
                { question: 'What is the eligibility criteria for M.Sc Computer Science Data Analytics admission?', answer: 'Periyar University\'s 2026-27 eligibility for M.Sc Computer Science (Data Analytics) is a pass in B.Sc Computer Science, BCA, B.Sc Computer Technology, Information Science, Information Technology, Data Analytics, Data Science, CS (AI & ML), CS (AI & DS), Cyber Security, Internet of Things or Digital and Cyber Forensic Science, or an equivalent degree accepted by the University Syndicate. The list sets no minimum percentage.' },
                { question: 'What programming languages are taught in this programme?', answer: 'The programme covers Python, R, SQL, Java, Scala, and exposure to cloud platforms like AWS, Azure, and Google Cloud. Learners also gain proficiency in data science libraries including NumPy, Pandas, Scikit-learn, TensorFlow, and PyTorch.' },
                { question: 'What decides the salary for M.Sc Data Analytics graduates?', answer: 'Pay depends on the role, the employer and the skills a learner builds. Data analyst roles are the usual entry point; specialising in machine learning or AI and gaining experience lead to senior data science and ML engineering roles.' },
                { question: 'Does the programme include internships?', answer: 'Yes, the programme includes a mandatory industry internship in Semester IV. Learners gain hands-on experience working on real-world data science projects at leading companies, startups, or research organizations. The department assists in securing internship placements.' },
                { question: 'What kind of projects do learners work on?', answer: 'Learners work on diverse projects including predictive analytics, machine learning model development, natural language processing, computer vision applications, recommendation systems, time series forecasting, and big data analytics using real-world datasets from various domains.' },
                { question: 'Is this programme suitable for non-computer science graduates?', answer: 'Periyar University\'s 2026-27 list for this programme names computing degrees only: B.Sc Computer Science, BCA, Computer Technology, Information Science, Information Technology, Data Analytics, Data Science, CS (AI & ML), CS (AI & DS), Cyber Security, Internet of Things or Digital and Cyber Forensic Science, or an equivalent degree accepted by the University Syndicate. B.Sc Mathematics, Statistics and Physics are not on the list.' }
              ].map((faq, idx) => (
                <RevealSection key={idx} delay={idx * 60}>
                  <div className="bg-white/60 backdrop-blur-sm rounded-xl border border-white/80 hover:border-brand-green/20 transition-all overflow-hidden">
                    <button
                      onClick={() => setActiveFAQ(activeFAQ === idx ? -1 : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-brand-green/5 transition-colors"
                    >
                      <span className="font-semibold text-brand-green">{faq.question}</span>
                      <ChevronDown className={`w-5 h-5 text-brand-green flex-shrink-0 transition-transform duration-300 ${activeFAQ === idx ? 'rotate-180' : ''}`} />
                    </button>
                    <div className={`transition-all duration-300 ${activeFAQ === idx ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                      <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Admission CTA */}
      <section className="py-16 bg-white relative overflow-hidden" id="admission">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-green/5 via-transparent to-emerald-500/5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <RevealSection>
            <div className="max-w-3xl mx-auto text-center">
              <SectionBadge text="Enroll Now" />
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Begin Your Journey in{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-500">
                  Data Science
                </span>
              </h2>
              <p className="text-lg mb-8 text-gray-600">
                Join our M.Sc Data Analytics programme and unlock exciting career opportunities in the world of data science and artificial intelligence.
              </p>

              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=cas.jkkn.ac.in&utm_campaign=programmes-self-finance-pg-msc-cs-data-analytics" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-green to-emerald-500 hover:from-brand-green/90 hover:to-emerald-500/90 text-white px-8 py-4 rounded-lg font-semibold shadow-xl shadow-brand-green/25 hover:shadow-2xl transition-all hover:-translate-y-1">
                  Apply for Admission
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a href="/pdf/brochure.pdf" download className="inline-flex items-center gap-2 bg-transparent hover:bg-brand-green text-brand-green hover:text-white border-2 border-brand-green px-8 py-4 rounded-lg font-semibold transition-all">
                  Download Brochure
                </a>
                <BrochureWhatsAppLink className="inline-flex items-center gap-2 bg-transparent hover:bg-brand-green text-brand-green hover:text-white border-2 border-brand-green px-8 py-4 rounded-lg font-semibold transition-all" />
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Related Programmes */}
      <section className="py-16 bg-brand-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <RevealSection>
              <div className="text-center mb-12">
                <SectionBadge text="Explore More" />
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Explore Related{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-500">
                    Programmes
                  </span>
                </h2>
                <p className="text-lg text-gray-600">
                  Discover other computer science and technology programmes at our college
                </p>
              </div>
            </RevealSection>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'B.Sc Computer Science', description: 'Comprehensive undergraduate programme in computer science fundamentals', duration: '3 Years', image: '/images/illustrations/computers.webp' },
                { title: 'BCA', description: 'Bachelor of Computer Applications with focus on software development', duration: '3 Years', image: '/images/illustrations/computers.webp' },
                { title: 'B.Sc Mathematics', description: 'Advanced mathematics with computational and analytical focus', duration: '3 Years', image: '/images/illustrations/maths.webp' }
              ].map((programme, idx) => (
                <RevealSection key={idx} delay={idx * 150}>
                  <a href="#" className="block bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-brand-cream group">
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={programme.image}
                        alt={programme.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-green/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-brand-green mb-2 group-hover:text-emerald-500 transition-colors">{programme.title}</h3>
                      <p className="text-gray-600 text-sm mb-4">{programme.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{programme.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>Full-time</span>
                        </div>
                      </div>
                    </div>
                  </a>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
