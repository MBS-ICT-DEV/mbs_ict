import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Academics & Our Curriculum",
  description: "Explore our curriculum and academic programmes from Nursery to Senior Secondary at Mercan Brilliant Schools, built on the Nigerian curriculum with WAEC, NECO, and BECE preparation.",
  keywords: ["Mercan Brilliant Schools curriculum", "academics", "Nigerian curriculum school", "WAEC NECO BECE Lagos"],
  openGraph: {
    title: "Academics & Our Curriculum | Mercan Brilliant Schools",
    description: "Discover the Mercan Brilliant Schools curriculum, teaching approach, and academic programmes.",
    url: "/academics",
  },
};

const levels = [
  {
    id: "primary",
    eyebrow: "Nursery & Primary",
    title: "Building strong foundations for lifelong learning.",
    description:
      "Our nursery and primary programme nurtures curiosity and confidence in young learners. We focus on literacy, numeracy, science, and social skills through engaging lessons that make learning enjoyable.",
    points: ["Phonics and reading development", "Numeracy and problem-solving", "Creative arts and moral instruction", "Safe, caring classroom environment"],
    image: "/images/gallery/gallery-04.jpeg",
    alt: "Primary school pupils in class",
  },
  {
    id: "junior",
    eyebrow: "Junior Secondary (JSS 1–3)",
    title: "Developing confident, independent thinkers.",
    description:
      "Our junior secondary programme builds on the primary foundation with a broad curriculum that prepares students for the Basic Education Certificate Examination (BECE). Students are encouraged to think critically and take responsibility for their learning.",
    points: ["Broad Nigerian junior secondary curriculum", "BECE preparation and mock examinations", "Practical science and ICT exposure", "Study skills and personal development"],
    image: "/images/gallery/gallery-10.jpeg",
    alt: "Junior secondary students learning",
  },
  {
    id: "senior",
    eyebrow: "Senior Secondary (SSS 1–3)",
    title: "Preparing students for success in exams and beyond.",
    description:
      "Our senior secondary programme equips students for the West African Senior School Certificate Examination (WAEC) and NECO. With focused teaching across science, arts, and commercial pathways, we help every student pursue their goals.",
    points: ["WAEC and NECO focused preparation", "Science, Arts, and Commercial pathways", "Experienced subject teachers and mentoring", "Career guidance and university readiness"],
    image: "/images/gallery/gallery-14.jpeg",
    alt: "Senior secondary students in a classroom",
  },
];

export const instant = false;

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="A curriculum that challenges, supports, and inspires."
        description="We deliver a strong Nigerian curriculum enriched with practical learning, moral instruction, and the support every student needs to succeed."
        image="/images/gallery/gallery-07.jpeg"
        imageAlt="Students engaged in learning"
      />

      {/* Overview */}
      <section className="section-pad bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Academic overview"
              title="High standards, caring support, real results."
              description="At Mercan Brilliant Schools, academics are built on structure, consistency, and genuine care for every learner. We follow the Nigerian national curriculum and prepare students for key examinations including BECE, WAEC, and NECO."
            />
            <div className="mt-8 space-y-4 text-[0.97rem] leading-8 text-mbs-ink-muted">
              <p>
                Our teachers use clear lesson plans, regular assessments, and practical activities to make sure students understand what they learn — not just memorise it. We track progress closely and provide extra support where needed.
              </p>
              <p>
                Beyond the core subjects, we teach our students to think critically, communicate clearly, and act with integrity — skills that matter in school and in life.
              </p>
            </div>
            <Link href="/admissions" className="btn-primary mt-8">Apply for Admission</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden bg-mbs-canvas">
              <Image src="/images/gallery/gallery-13.jpeg" alt="Students focused in class" fill className="object-cover" sizes="(min-width: 1024px) 22vw, 50vw" />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden bg-mbs-canvas mt-8">
              <Image src="/images/gallery/gallery-18.jpeg" alt="Students during a lesson" fill className="object-cover" sizes="(min-width: 1024px) 22vw, 50vw" />
            </div>
          </div>
        </div>
      </section>

      {/* Levels */}
      {levels.map((level, index) => (
        <section key={level.id} id={level.id} className={`section-pad ${index % 2 === 0 ? "bg-mbs-canvas" : "bg-white"}`}>
          <div className="container-shell grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className={index % 2 === 1 ? "lg:order-2" : ""}>
              <div className="relative aspect-[5/4] overflow-hidden bg-mbs-outline-soft">
                <Image src={level.image} alt={level.alt} fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
              </div>
            </div>
            <div className={index % 2 === 1 ? "lg:order-1" : ""}>
              <SectionHeading eyebrow={level.eyebrow} title={level.title} description={level.description} />
              <ul className="mt-8 space-y-3">
                {level.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[0.95rem] text-mbs-ink-muted">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-mbs-primary-container text-mbs-primary shrink-0">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 7 9.5 17.5 4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      {/* Curriculum */}
      <section className="section-pad bg-mbs-hero text-white">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeading
                eyebrow="Our curriculum"
                title="A well-rounded Nigerian curriculum."
                description="We offer a broad, balanced curriculum aligned with national standards, designed to develop knowledge, skills, and character."
                light
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { title: "Core Subjects", items: ["English Language", "Mathematics", "Basic Science / Sciences", "Social Studies / Civic Education"] },
                { title: "Sciences & Technology", items: ["Physics, Chemistry, Biology", "Agricultural Science", "Computer Studies / ICT", "Practical laboratory work"] },
                { title: "Arts & Humanities", items: ["Literature in English", "Government & History", "Christian Religious Studies", "Languages"] },
                { title: "Commercial & Vocational", items: ["Economics & Commerce", "Business Studies", "Financial Accounting", "Entrepreneurship"] },
              ].map((group) => (
                <div key={group.title} className="border border-white/15 p-6">
                  <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
                  <ul className="mt-4 space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="text-sm text-white/72 flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-mbs-hero-muted shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Teaching methodology */}
      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Teaching methodology"
            title="How we teach makes the difference."
            description="Our approach combines structured instruction with practical engagement so students truly understand and can apply what they learn."
            align="center"
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Structured Lessons", description: "Clear objectives, well-planned lessons, and consistent classroom routines that keep learners focused." },
              { title: "Practical Learning", description: "Hands-on activities, experiments, and real-life examples that bring subjects to life." },
              { title: "Continuous Assessment", description: "Regular tests, assignments, and feedback to track progress and close learning gaps early." },
              { title: "Individual Support", description: "Teachers who know their students and provide extra guidance to help every learner succeed." },
            ].map((item, i) => (
              <div key={item.title} className="border-t-2 border-mbs-primary pt-6">
                <p className="text-sm font-bold text-mbs-primary">0{i + 1}</p>
                <h3 className="mt-3 font-display text-xl font-semibold text-mbs-ink">{item.title}</h3>
                <p className="mt-3 text-[0.94rem] leading-7 text-mbs-ink-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exam preparation */}
      <section className="section-pad bg-mbs-canvas">
        <div className="container-shell grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[5/4] overflow-hidden bg-mbs-outline-soft">
            <Image src="/images/gallery/gallery-20.jpeg" alt="Students preparing for examinations" fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
          <div>
            <SectionHeading
              eyebrow="Examination preparation"
              title="Prepared with confidence for BECE, WAEC, and NECO."
              description="We take exam preparation seriously. Our structured revision programmes, mock examinations, and focused coaching give students the confidence to perform at their best."
            />
            <div className="mt-8 space-y-5">
              {[
                { title: "BECE Preparation", text: "Comprehensive coverage of the junior secondary curriculum with regular mock exams and targeted revision for JSS 3 students." },
                { title: "WAEC & NECO Readiness", text: "Intensive subject coaching, past question practice, and exam techniques for SSS 3 students sitting for WAEC and NECO." },
                { title: "Progress Monitoring", text: "Regular assessments and parent feedback so everyone stays informed about each student's readiness." },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-mbs-primary text-white shrink-0">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 7 9.5 17.5 4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-mbs-ink">{item.title}</h3>
                    <p className="mt-1 text-[0.94rem] leading-7 text-mbs-ink-muted">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements / Resources */}
      <section className="section-pad bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-2">
          <div className="bg-mbs-mint-soft border border-mbs-outline-soft p-8 md:p-10">
            <p className="eyebrow">Academic achievements</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-mbs-ink tracking-[-0.02em]">Results that speak for themselves.</h2>
            <p className="mt-4 text-[0.95rem] leading-7 text-mbs-ink-muted">Our students consistently perform strongly in internal and external examinations, reflecting the quality of teaching and the dedication of our learners.</p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              {[
                { value: "98%", label: "External exam pass rate" },
                { value: "Top 10", label: "In regional competitions" },
                { value: "100%", label: "BECE completion rate" },
                { value: "A+", label: "WAEC distinctions yearly" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-display text-2xl font-bold text-mbs-primary">{s.value}</p>
                  <p className="mt-1 text-sm text-mbs-ink-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white border border-mbs-outline-soft p-8 md:p-10">
            <p className="eyebrow">Learning resources</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-mbs-ink tracking-[-0.02em]">Resources that support every learner.</h2>
            <p className="mt-4 text-[0.95rem] leading-7 text-mbs-ink-muted">We provide the tools and spaces students need to learn effectively and explore their interests.</p>
            <ul className="mt-8 space-y-4">
              {[
                "Well-equipped science laboratories for practical experiments",
                "ICT lab with computers for digital literacy",
                "Library and reading resources for research and study",
                "Spacious, well-ventilated classrooms",
                "Teaching aids and learning materials for all levels",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.95rem] text-mbs-ink-muted">
                  <span className="mt-0.5 text-mbs-primary shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 7 9.5 17.5 4 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Give your child the academic advantage they deserve."
        description="Enroll at Mercan Brilliant Schools and join a community committed to excellence, discipline, and results."
        primaryLabel="Apply for Admission"
        primaryHref="/admissions"
        secondaryLabel="Talk to Us"
        secondaryHref="/contact"
      />
    </>
  );
}
