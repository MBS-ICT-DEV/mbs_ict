import Image from "next/image";
import Link from "next/link";
import { CtaBand, SectionHeading } from "@/components/ui";
import { HeroSlider } from "@/components/hero-slider";
import { newsItems, stats, testimonials } from "@/lib/site";

export const instant = false;

export default function Home() {
  const latestNews = newsItems.slice(0, 4);

  return (
    <>
      <HeroSlider
        slides={[
          {
            src: "/images/campus/campus-classroom-1.jpeg",
            alt: "Students learning at Mercan Brilliant Schools",
            eyebrow: "Welcome to Mercan Brilliant Schools",
            title: "Quality Education. Strong Character. Bright Future.",
            description: "A Lagos school committed to academic excellence, discipline, and a nurturing environment where every child can thrive.",
          },
          {
            src: "/images/gallery/gallery-10.jpeg",
            alt: "Students in class",
            eyebrow: "Raising Future Leaders",
            title: "Building Brilliant Minds With Purpose.",
            description: "Experienced teachers, modern learning, and strong values that prepare learners for success in school and life.",
          },
          {
            src: "/images/gallery/gallery-14.jpeg",
            alt: "Senior students learning",
            eyebrow: "Academic Excellence",
            title: "Where Every Child Is Known and Supported.",
            description: "From our Dopemu and Ayobo campuses, we help learners grow in confidence, knowledge, and character.",
          },
        ]}
      />

      {/* Celebrating Excellence / High Flyers */}
      <section className="section-pad bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[5/4] overflow-hidden bg-mbs-canvas">
            <Image src="/images/gallery/gallery-21.jpeg" alt="Mercan Brilliant Schools students celebrating excellence" fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
          <div>
            <p className="eyebrow">Celebrating Excellence</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-[1.08] tracking-[-0.02em] text-mbs-ink">
              Meet Our <span className="text-mbs-primary">Stars</span>
            </h2>
            <p className="mt-3 font-display text-xl text-mbs-ink-muted">Mercan Brilliant Schools High Flyers</p>
            <p className="mt-6 text-[0.97rem] leading-8 text-mbs-ink-muted">
              Mercan Brilliant Schools takes pride in its high flyers — learners who excel in academics, character, and co-curricular activities. With dedicated teachers, a supportive environment, and a strong Nigerian curriculum, our students are prepared to achieve outstanding results and become confident leaders.
            </p>
            <Link href="/news" className="btn-primary mt-8">Learn more</Link>
          </div>
        </div>
      </section>

      {/* Spotlight */}
      <section className="section-pad bg-mbs-canvas">
        <div className="container-shell grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="order-2 lg:order-1">
            <p className="eyebrow">Spotlight</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl leading-tight tracking-[-0.02em] text-mbs-ink">
              A community known for quality learning and strong results.
            </h2>
            <p className="mt-6 text-[0.97rem] leading-8 text-mbs-ink-muted">
              From our Dopemu and Ayobo campuses in Lagos, Mercan Brilliant Schools continues to nurture learners who stand out for their discipline, confidence, and academic growth. This is the vision we live out every day — to raise excellent children with strong values.
            </p>
            <p className="mt-4 text-[0.97rem] leading-8 text-mbs-ink-muted">
              We give thanks for every milestone and remain committed to giving every child the support they need to shine.
            </p>
            <Link href="/about" className="btn-outline mt-8">Learn more</Link>
          </div>
          <div className="order-1 lg:order-2 relative aspect-[5/4] overflow-hidden bg-mbs-outline-soft">
            <Image src="/images/gallery/gallery-12.jpeg" alt="Students at Mercan Brilliant Schools" fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="section-pad bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden bg-mbs-canvas">
            <Image src="/images/leadership/principal.jpeg" alt="Mercan Brilliant Schools leadership" fill className="object-cover object-top" sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-[0.14em] uppercase text-mbs-primary">Welcome to</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl leading-[1.08] tracking-[-0.02em] text-mbs-ink">
              MERCAN BRILLIANT<br />SCHOOLS
            </h2>
            <div className="mt-8 space-y-4 text-[0.97rem] leading-8 text-mbs-ink-muted">
              <p>
                Mercan Brilliant Schools is a Lagos-based private school serving families in Dopemu, Agege and Ayobo. We are committed to providing a high standard of education in a safe, structured, and caring environment.
              </p>
              <p>
                With experienced teachers, modern learning facilities, and a culture of discipline and excellence, we nurture students to achieve strong academic results and grow into confident, responsible young people.
              </p>
              <p>
                At MBS, every child matters. We partner with parents to build a foundation of knowledge, character, and purpose that prepares learners for the future.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/about" className="btn-primary">About Us</Link>
              <Link href="/about#leadership" className="btn-outline">Management Messages</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-mbs-primary text-white">
        <div className="container-shell py-12 md:py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <p className="font-display text-3xl md:text-4xl font-bold tracking-[-0.02em]">{stat.value}</p>
                <p className="mt-2 text-sm md:text-[0.95rem] text-white/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News & Updates */}
      <section className="section-pad bg-mbs-canvas">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <SectionHeading
              eyebrow="News & updates"
              title="Latest from Mercan Brilliant Schools."
              description="Stories, achievements, and updates from our school community."
            />
            <Link href="/news" className="btn-outline shrink-0 self-start md:self-auto">View all news</Link>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {latestNews.map((item) => (
              <Link key={item.slug} href={`/news/${item.slug}`} className="group block bg-white border border-mbs-outline-soft">
                <div className="relative aspect-[4/3] overflow-hidden bg-mbs-canvas">
                  <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-mbs-primary">{item.category}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-mbs-ink leading-snug group-hover:text-mbs-primary transition-colors">{item.title}</h3>
                  <p className="mt-3 text-sm text-mbs-ink-soft">{item.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Links */}
      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Popular links"
            title="Discover more about MBS."
            description="Quick access to the areas families and students visit most."
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Management Team", href: "/about#leadership", image: "/images/leadership/principal.jpeg", desc: "Meet the leaders guiding our school." },
              { title: "Students' Experience", href: "/student-life", image: "/images/gallery/gallery-02.jpeg", desc: "Life beyond the classroom at MBS." },
              { title: "Media Gallery", href: "/about#campus", image: "/images/campus/campus-building-1.jpeg", desc: "Photos and moments from our campus." },
              { title: "Co-curricular Activities", href: "/student-life", image: "/images/campus/band.jpeg", desc: "Clubs, sports, arts, and culture." },
              { title: "Our Curriculum", href: "/academics", image: "/images/gallery/gallery-07.jpeg", desc: "A strong Nigerian curriculum for every stage." },
              { title: "Our Campuses", href: "/contact", image: "/images/campus/campus-building-3.jpeg", desc: "Visit our Dopemu and Ayobo campuses." },
            ].map((item) => (
              <Link key={item.title} href={item.href} className="group relative min-h-[260px] overflow-hidden bg-mbs-canvas">
                <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-mbs-hero/85 via-mbs-hero/25 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="font-display text-2xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-white/78">{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-pad bg-mbs-canvas" id="testimonials">
        <div className="container-shell">
          <div className="max-w-3xl">
            <p className="eyebrow">Testimonials</p>
            <h2 className="section-title mt-4">
              Hear what our <span className="text-mbs-primary">Parents</span> &amp; <span className="text-mbs-primary">Students</span> have to say about MBS
            </h2>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white border border-mbs-outline-soft p-7">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-mbs-primary/25" aria-hidden="true">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="mt-5 text-[0.97rem] leading-8 text-mbs-ink-muted">{t.quote}</p>
                <div className="mt-6 pt-5 border-t border-mbs-outline-soft">
                  <p className="font-semibold text-mbs-ink">{t.name}</p>
                  <p className="text-sm text-mbs-ink-soft mt-1">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission CTA */}
      <CtaBand
        title="Apply Now: Admission for 2027/2028 Academic Session is Ongoing"
        description="This is to notify parents and guardians that admission applications for the 2027/2028 Academic Session are now open. Interested families are encouraged to apply and secure a place for their child."
        primaryLabel="Apply Now"
        primaryHref="/admissions"
        secondaryLabel="View Admission Process"
        secondaryHref="/admissions"
      />
    </>
  );
}
