import Image from "next/image";
import Link from "next/link";
import { CtaBand, SectionHeading } from "@/components/ui";
import { HeroSlider } from "@/components/hero-slider";
import { newsItems, testimonials } from "@/lib/site";

export const instant = false;

const discoveryCards = [
  {
    eyebrow: "Our story",
    title: "Get to Know MBS",
    description: "Discover our history, educational philosophy, values, and the people who make our school community special.",
    image: "/images/leadership/principal.jpeg",
    alt: "Mercan Brilliant Schools leadership",
    href: "/about",
    action: "Discover our story",
  },
  {
    eyebrow: "Our locations",
    title: "MBS Campuses",
    description: "Explore our Dopemu and Ayobo campuses, learning spaces, and the communities we serve across Lagos.",
    image: "/images/campus/campus-building-1.jpeg",
    alt: "Mercan Brilliant Schools campus",
    href: "/about#campus",
    action: "Explore our campuses",
  },
  {
    eyebrow: "Learning in action",
    title: "Projects & Innovations",
    description: "See how practical activities, technology, creativity, and collaborative projects enrich learning at MBS.",
    image: "/images/gallery/gallery-19.jpeg",
    alt: "Students taking part in practical learning",
    href: "/student-life",
    action: "Explore student life",
  },
];

const pillars = [
  {
    number: "01",
    title: "Holistic Education",
    description: "We develop the whole child through strong academics, character formation, creativity, and meaningful relationships.",
  },
  {
    number: "02",
    title: "Future-Ready Learning",
    description: "Our learning approach builds curiosity, problem-solving, digital confidence, and the skills students need for the next stage of life.",
  },
  {
    number: "03",
    title: "A Safe, Caring Community",
    description: "We provide a structured and supportive environment where learners feel known, respected, encouraged, and ready to grow.",
  },
];

const popularLinks = [
  { title: "Management Team", href: "/about#leadership", image: "/images/leadership/principal.jpeg", description: "Meet the people guiding our school." },
  { title: "Students' Experience", href: "/student-life", image: "/images/gallery/gallery-02.jpeg", description: "Discover life beyond the classroom." },
  { title: "Media Gallery", href: "/student-life", image: "/images/gallery/gallery-15.jpeg", description: "Explore moments from the MBS community." },
  { title: "Co-curricular Activities", href: "/student-life", image: "/images/campus/band.jpeg", description: "See how students learn, create, and participate." },
  { title: "Our Curriculum", href: "/academics", image: "/images/gallery/gallery-07.jpeg", description: "Explore our academic programmes." },
  { title: "Our Facilities", href: "/about#campus", image: "/images/campus/campus-classroom-1.jpeg", description: "Discover our learning environments." },
];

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
            alt: "Students learning together",
            eyebrow: "Raising Future Leaders",
            title: "Building Brilliant Minds With Purpose.",
            description: "Experienced teachers, engaging learning, and strong values prepare our learners for success in school and life.",
          },
          {
            src: "/images/gallery/gallery-14.jpeg",
            alt: "Senior students at Mercan Brilliant Schools",
            eyebrow: "Academic Excellence",
            title: "Where Every Child Is Known and Supported.",
            description: "From our Dopemu and Ayobo campuses, we help learners grow in confidence, knowledge, and character.",
          },
        ]}
      />

      {/* High Flyers */}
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
              We celebrate learners who distinguish themselves through academic effort, personal growth, and co-curricular participation. With dedicated teachers and a supportive learning environment, our students are encouraged to aim high, keep improving, and take pride in their achievements.
            </p>
            <Link href="/news" className="btn-primary mt-8">Meet our high flyers</Link>
          </div>
        </div>
      </section>

      {/* School spotlight */}
      <section className="section-pad bg-mbs-canvas">
        <div className="container-shell grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="order-2 lg:order-1">
            <p className="eyebrow">MBS Spotlight</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl leading-tight tracking-[-0.02em] text-mbs-ink">
              Learning, discovery, and achievement in action.
            </h2>
            <p className="mt-6 text-[0.97rem] leading-8 text-mbs-ink-muted">
              From classroom learning and practical activities to cultural celebrations and student milestones, there is always something meaningful happening across our school community.
            </p>
            <p className="mt-4 text-[0.97rem] leading-8 text-mbs-ink-muted">
              We celebrate the effort behind every achievement and remain committed to helping each learner discover their strengths and reach their potential.
            </p>
            <Link href="/student-life" className="btn-outline mt-8">Explore school life</Link>
          </div>
          <div className="order-1 lg:order-2 relative aspect-[5/4] overflow-hidden bg-mbs-outline-soft">
            <Image src="/images/gallery/gallery-12.jpeg" alt="Students taking part in school activities" fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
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
                Mercan Brilliant Schools is a Lagos-based private school serving families in Dopemu, Agege, and Ayobo. We are committed to providing a high standard of education in a safe, structured, and caring environment.
              </p>
              <p>
                With experienced teachers, modern learning facilities, and a culture of discipline and excellence, we nurture students to achieve strong academic results and grow into confident, responsible young people.
              </p>
              <p>
                At MBS, every child matters. We partner with parents to build a foundation of knowledge, character, and purpose that prepares learners for the future.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/about" className="btn-primary">About MBS</Link>
              <Link href="/about#leadership" className="btn-outline">Management messages</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership with distinction */}
      <section className="section-pad bg-mbs-hero text-white">
        <div className="container-shell">
          <div className="max-w-3xl">
            <p className="eyebrow !text-mbs-hero-muted before:!bg-mbs-accent">Leadership with distinction</p>
            <h2 className="mt-4 font-display text-3xl md:text-5xl leading-tight tracking-[-0.025em]">
              Education that prepares every learner for a brighter future.
            </h2>
            <p className="mt-5 text-base md:text-lg leading-8 text-white/75">
              We focus on dynamic learning, whole-child development, and building a strong foundation for your child and our community.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {pillars.map((pillar) => (
              <article key={pillar.number} className="border-t border-white/25 pt-6">
                <p className="font-display text-sm font-bold tracking-[0.16em] text-mbs-hero-muted">{pillar.number}</p>
                <h3 className="mt-5 font-display text-2xl font-semibold text-white">{pillar.title}</h3>
                <p className="mt-4 text-[0.95rem] leading-8 text-white/72">{pillar.description}</p>
              </article>
            ))}
          </div>
          <Link href="/admissions" className="btn-primary !bg-mbs-accent !border-mbs-accent hover:!bg-[#d96d00] mt-10">Learn more about admissions</Link>
        </div>
      </section>

      {/* Discover MBS */}
      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Discover MBS"
            title="Get to know our school, campuses, and ideas."
            description="Explore our story, the places where learning happens, and the projects that help students put knowledge into practice."
          />
          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {discoveryCards.map((item) => (
              <article key={item.title} className="group">
                <Link href={item.href} className="block">
                  <div className="relative aspect-[5/4] overflow-hidden bg-mbs-canvas">
                    <Image src={item.image} alt={item.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
                  </div>
                  <div className="pt-6">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-mbs-primary">{item.eyebrow}</p>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-mbs-ink group-hover:text-mbs-primary transition-colors">{item.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-7 text-mbs-ink-muted">{item.description}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-mbs-primary">
                      {item.action}<span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              </article>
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
              title="The latest from our school community."
              description="Read about student achievements, school activities, announcements, and events at MBS."
            />
            <Link href="/news" className="btn-outline shrink-0 self-start md:self-auto">View all news</Link>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {latestNews.map((item) => (
              <Link key={item.slug} href={`/news/${item.slug}`} className="group block bg-white border border-mbs-outline-soft">
                <div className="relative aspect-[4/3] overflow-hidden bg-mbs-canvas">
                  <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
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

      {/* Popular links */}
      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Popular links"
            title="Explore more of MBS."
            description="Quick access to the people, programmes, and experiences that shape our school."
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popularLinks.map((item) => (
              <Link key={item.title} href={item.href} className="group relative min-h-[280px] overflow-hidden bg-mbs-canvas">
                <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-mbs-hero/90 via-mbs-hero/25 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="font-display text-2xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/80">{item.description}</p>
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
              Hear from our <span className="text-mbs-primary">parents</span>, <span className="text-mbs-primary">students</span>, and <span className="text-mbs-primary">alumni</span>.
            </h2>
            <p className="section-lead mt-5">The experiences of our school community reflect the care, commitment, and shared effort behind every learner's journey.</p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="bg-white border border-mbs-outline-soft p-7">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-mbs-primary/25" aria-hidden="true">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="mt-5 text-[0.97rem] leading-8 text-mbs-ink-muted">{testimonial.quote}</p>
                <div className="mt-6 pt-5 border-t border-mbs-outline-soft">
                  <p className="font-semibold text-mbs-ink">{testimonial.name}</p>
                  <p className="text-sm text-mbs-ink-soft mt-1">{testimonial.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Give your child a brilliant start."
        description="Admissions for the 2027/2028 academic session are open. Speak with our team or begin your child's application today."
        primaryLabel="Apply Now"
        primaryHref="/admissions"
        secondaryLabel="View Admission Process"
        secondaryHref="/admissions"
      />
    </>
  );
}
