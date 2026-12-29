import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/ui";
import { newsItems } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return newsItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = newsItems.find((n) => n.slug === slug);
  if (!item) return { title: "News" };
  return { title: item.title, description: item.excerpt };
}

const bodyBySlug: Record<string, string[]> = {
  "2026-admissions-now-open": [
    "Mercan Brilliant Schools is pleased to announce that admissions are now open for the 2027/2028 academic session. We welcome applications from families seeking a school that combines academic excellence with strong moral values and a caring learning environment.",
    "We offer places across Nursery, Primary, Junior Secondary, and Senior Secondary classes. Our admission process is simple and supportive — from application to assessment, our team is ready to guide you every step of the way.",
    "Prospective parents are encouraged to visit the school, meet our team, and see our learning environment first-hand. Spaces are limited, so early application is advised.",
  ],
  "students-excel-in-science-fair": [
    "Students from Mercan Brilliant Schools delivered an outstanding performance at the recent Inter-School Science Fair, presenting projects that demonstrated creativity, scientific thinking, and practical problem-solving.",
    "The competition brought together schools from across the region, and our learners stood out for the quality of their research and the confidence of their presentations. Their success reflects the hands-on approach to science education at MBS.",
    "We congratulate our students and their teachers for this achievement. It is a proud moment for the entire school community and a reminder of what our learners can accomplish with the right support and encouragement.",
  ],
  "cultural-day-celebration": [
    "Mercan Brilliant Schools celebrated Cultural Day with colour, music, and joy as students showcased the rich diversity of Nigerian heritage. The event featured traditional attire, dance, drama, poetry, and displays representing cultures from across the country.",
    "Cultural Day is one of the highlights of our school calendar. It gives students the opportunity to learn about and appreciate different traditions while building confidence and a sense of belonging.",
    "We thank our parents, teachers, and students for making the day memorable. Events like this remind us that education is not only about books — it is also about identity, community, and pride in who we are.",
  ],
  "outstanding-waec-results": [
    "We are proud to celebrate the outstanding performance of our students in the recent WAEC and NECO examinations. The results reflect the hard work of our learners, the dedication of our teachers, and the supportive partnership of our parents.",
    "At Mercan Brilliant Schools, we prepare students thoroughly through structured lessons, regular assessments, mock examinations, and focused revision. Our goal is not only to help students pass, but to help them excel with confidence.",
    "We congratulate our graduating class and wish them continued success as they move on to higher education and future careers. Their achievement is an inspiration to the entire MBS community.",
  ],
};

export const instant = false;

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const item = newsItems.find((n) => n.slug === slug);
  if (!item) notFound();

  const body = bodyBySlug[item.slug] ?? [item.excerpt];
  const related = newsItems.filter((n) => n.slug !== item.slug).slice(0, 3);

  return (
    <>
      <section className="bg-mbs-canvas border-b border-mbs-outline-soft">
        <div className="container-shell py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="text-sm text-mbs-ink-soft flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-mbs-primary transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/news" className="hover:text-mbs-primary transition-colors">News &amp; Events</Link>
            <span aria-hidden="true">/</span>
            <span className="text-mbs-ink-muted">{item.title}</span>
          </nav>
          <div className="mt-8 max-w-4xl">
            <p className="text-sm font-semibold text-mbs-primary">
              {item.category} <span className="text-mbs-ink-soft font-normal">&bull; {item.date}</span>
            </p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl leading-[1.1] tracking-[-0.02em] text-mbs-ink text-balance">
              {item.title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-mbs-ink-muted max-w-3xl">{item.excerpt}</p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-[1fr_320px] lg:items-start">
          <article>
            <div className="relative aspect-[16/9] overflow-hidden bg-mbs-canvas">
              <Image src={item.image} alt={item.title} fill priority className="object-cover" sizes="(min-width: 1024px) 70vw, 100vw" />
            </div>
            <div className="mt-10 space-y-6 max-w-3xl">
              {body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-[1.02rem] leading-8 text-mbs-ink-muted">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-10 pt-8 border-t border-mbs-outline-soft flex flex-wrap gap-4">
              <Link href="/news" className="btn-outline">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 12H5m6 5-5-5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Back to news
              </Link>
              <Link href="/admissions" className="btn-primary">Apply for Admission</Link>
            </div>
          </article>

          <aside className="lg:sticky lg:top-24">
            <div className="bg-mbs-canvas border border-mbs-outline-soft p-6">
              <h2 className="font-display text-xl font-semibold text-mbs-ink">More news</h2>
              <div className="mt-5 divide-y divide-mbs-outline-soft">
                {related.map((r) => (
                  <Link key={r.slug} href={`/news/${r.slug}`} className="group block py-4 first:pt-0 last:pb-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-mbs-primary">{r.category}</p>
                    <p className="mt-2 font-display text-base font-semibold text-mbs-ink leading-snug group-hover:text-mbs-primary transition-colors">{r.title}</p>
                    <p className="mt-1 text-xs text-mbs-ink-soft">{r.date}</p>
                  </Link>
                ))}
              </div>
            </div>
            <div className="mt-6 bg-mbs-hero text-white p-6">
              <h2 className="font-display text-xl font-semibold">Admissions are open</h2>
              <p className="mt-3 text-sm leading-7 text-white/75">Start your child&apos;s journey at Mercan Brilliant Schools for the 2027/2028 session.</p>
              <Link href="/admissions" className="inline-flex mt-5 items-center gap-2 text-sm font-semibold text-mbs-hero-muted hover:text-white transition-colors">
                Apply now
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title="Stay connected with MBS."
        description="Have a question or want to visit our campus? We’d love to hear from you."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="About Our School"
        secondaryHref="/about"
      />
    </>
  );
}
