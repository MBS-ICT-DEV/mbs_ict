import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { newsItems } from "@/lib/site";

export const metadata: Metadata = {
  title: "News & Events",
  description: "Stay up to date with the latest news, announcements, and events at Mercan Brilliant Schools.",
  openGraph: {
    title: "News & Events | Mercan Brilliant Schools",
    description: "Latest school news, updates, and events from Mercan Brilliant Schools.",
    url: "/news",
  },
};

const upcomingEvents = [
  { month: "JUN", day: "15", title: "Entrance Assessment Day", detail: "Placement assessments for new applicants for the 2027/2028 session.", category: "Admissions" },
  { month: "JUL", day: "04", title: "Parent Information Session", detail: "An open session for prospective parents to learn about MBS and tour the campus.", category: "Community" },
  { month: "JUL", day: "20", title: "Inter-House Sports Competition", detail: "A day of athletics, teamwork, and house spirit at the school grounds.", category: "Sports" },
  { month: "SEP", day: "07", title: "First Day of School", detail: "Resumption for the 2027/2028 academic session. Orientation for new students.", category: "Academic" },
];

export const instant = false;

export default function NewsPage() {
  const [featured, ...rest] = newsItems;

  return (
    <>
      <PageHero
        eyebrow="News & events"
        title="Stories and moments from our school community."
        description="Keep up with the latest announcements, achievements, and upcoming events at Mercan Brilliant Schools."
        image="/images/gallery/gallery-21.jpeg"
        imageAlt="Students at a school event"
      />

      {/* Featured */}
      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Featured news"
            title="The latest from MBS."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <Link href={`/news/${featured.slug}`} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden bg-mbs-canvas">
                <Image src={featured.image} alt={featured.title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" sizes="(min-width: 1024px) 55vw, 100vw" />
              </div>
              <div className="pt-6">
                <p className="text-sm font-semibold text-mbs-primary">
                  {featured.category} <span className="text-mbs-ink-soft font-normal">&bull; {featured.date}</span>
                </p>
                <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold text-mbs-ink leading-tight tracking-[-0.02em] group-hover:text-mbs-primary transition-colors">
                  {featured.title}
                </h2>
                <p className="mt-4 text-[0.97rem] leading-8 text-mbs-ink-muted max-w-2xl">{featured.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-mbs-primary">
                  Read story
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
              </div>
            </Link>

            <div className="divide-y divide-mbs-outline-soft border-y border-mbs-outline-soft">
              {rest.map((item) => (
                <Link key={item.slug} href={`/news/${item.slug}`} className="group flex gap-5 py-6">
                  <div className="relative w-28 sm:w-36 aspect-[4/3] shrink-0 overflow-hidden bg-mbs-canvas">
                    <Image src={item.image} alt={item.title} fill className="object-cover" sizes="144px" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wide uppercase text-mbs-primary">{item.category}</p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-mbs-ink leading-snug group-hover:text-mbs-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-mbs-ink-soft">{item.date}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming events */}
      <section className="section-pad bg-mbs-canvas">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow="Upcoming events"
              title="Mark your calendar."
              description="Important dates and activities coming up at Mercan Brilliant Schools."
            />
          </div>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div key={event.title} className="bg-white border border-mbs-outline-soft p-5 md:p-6 flex gap-5 items-start">
                <div className="shrink-0 w-14 text-center border border-mbs-outline-soft bg-mbs-mint-soft py-2">
                  <p className="text-[0.68rem] font-bold tracking-[0.12em] text-mbs-primary">{event.month}</p>
                  <p className="font-display text-2xl font-bold text-mbs-ink leading-none mt-1">{event.day}</p>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-display text-lg font-semibold text-mbs-ink">{event.title}</h3>
                    <span className="text-xs font-medium px-2 py-0.5 bg-mbs-mint-soft text-mbs-primary border border-mbs-primary-container">{event.category}</span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-mbs-ink-muted">{event.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category highlights */}
      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Around the school"
            title="More from our community."
            align="center"
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { title: "Academic Activities", description: "From science fairs to quiz competitions, our students are always learning and pushing boundaries.", image: "/images/gallery/gallery-12.jpeg", href: "/academics" },
              { title: "Sports News", description: "Inter-house competitions and sporting events that build teamwork and school spirit.", image: "/images/gallery/gallery-23.jpeg", href: "/student-life" },
              { title: "School Calendar", description: "Stay informed about term dates, assessments, events, and important school activities.", image: "/images/campus/campus-building-1.jpeg", href: "/contact" },
            ].map((card) => (
              <Link key={card.title} href={card.href} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-mbs-canvas">
                  <Image src={card.image} alt={card.title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-mbs-ink group-hover:text-mbs-primary transition-colors">{card.title}</h3>
                <p className="mt-2 text-[0.94rem] leading-7 text-mbs-ink-muted">{card.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Want to see MBS in person?"
        description="Visit our campus, meet our team, and learn more about what makes Mercan Brilliant Schools the right choice for your child."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Apply for Admission"
        secondaryHref="/admissions"
      />
    </>
  );
}
