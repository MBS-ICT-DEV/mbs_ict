import Image from "next/image";
import Link from "next/link";
import { CtaBand, SectionHeading } from "@/components/ui";
import { HeroSlider } from "@/components/hero-slider";

export const dynamic = "force-dynamic";

const discovery = [
  { title: "Get to Know MBS", eyebrow: "ABOUT OUR SCHOOL", description: "Learn about Mercan Brilliant School, our purpose, and the learning community at 6 Ogunjobi Street, Dopemu, Lagos.", image: "/images/leadership/education-secretary.jpeg", alt: "Mercan Brilliant School education secretary", href: "/about", action: "About the school" },
  { title: "Our Learning Environment", eyebrow: "SCHOOL LIFE", description: "See real moments from lessons, teacher support, student activities, and everyday school life.", image: "/images/gallery/gallery-15.jpeg", alt: "Students gathered in the school courtyard", href: "/student-life", action: "Explore school life" },
  { title: "Our Mission & Vision", eyebrow: "OUR PURPOSE", description: "We aim to raise morally and academically independent, self-sufficient adults who contribute responsibly to the global community.", image: "/images/gallery/gallery-22.jpeg", alt: "Mercan Brilliant School mission and vision graphic", href: "/about#mission-vision", action: "Read our mission" },
];

const schoolLinks = [
  { title: "Parent Portal", detail: "Parents and guardians can access fees, payments, results, attendance, school announcements, and communication with teachers.", href: "https://portal.mercanbrilliantschools.com.ng", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80", alt: "Parent using a laptop to access school information" },
  { title: "Students Portal", detail: "Registered students can access lesson notes, assignments, homework, projects, CBT practice, timetables, and school updates.", href: "https://portal.mercanbrilliantschools.com.ng", image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80", alt: "Student studying with learning materials" },
  { title: "Pay School Fees", detail: "Pay your fees conveniently via the school portal.", href: "https://portal.mercanbrilliantschools.com.ng", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80", alt: "Online payment with card and laptop" },
  { title: "Curriculum Resources", detail: "The school's online curriculum area provides documents and printable learning resources.", href: "https://mbsonline.schoolsfocus.net/page/curriculum", image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80", alt: "Books and study materials on a desk" },
];

const popularLinks = [
  { title: "School E-Portals", href: "https://portal.mercanbrilliantschools.com.ng", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80" },
  { title: "Curriculum", href: "https://mbsonline.schoolsfocus.net/page/curriculum", image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80" },
  { title: "School Gallery", href: "/student-life", image: "/images/gallery/gallery-05.jpeg" },
  { title: "Contact the School", href: "/contact", image: "https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1200&q=80" },
  { title: "Admissions Enquiries", href: "/admissions", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80" },
  { title: "Our Mission & Vision", href: "/about#mission-vision", image: "/images/gallery/gallery-22.jpeg" },
];

export default function Home() {
  return (
    <>
      <HeroSlider
        slides={[
          {
            src: "/images/campus/campus-classroom-1.jpeg",
            alt: "Students learning at Mercan Brilliant School",
            eyebrow: "Welcome to Mercan Brilliant School",
            title: "Quality Education. Strong Character. Bright Future.",
            description: "A Lagos school committed to academic excellence, discipline, and a nurturing environment where every child can thrive.",
          },
          {
            src: "/images/gallery/gallery-04.jpeg",
            alt: "Students in class at Mercan Brilliant School",
            eyebrow: "Raising Future Leaders",
            title: "Building Brilliant Minds With Purpose.",
            description: "Experienced teachers, supportive learning, and strong values that prepare learners for success in school and life.",
          },
          {
            src: "/images/gallery/gallery-14.jpeg",
            alt: "Students learning together",
            eyebrow: "Academic Excellence",
            title: "Where Every Child Is Known and Supported.",
            description: "From our Dopemu and Ayobo campuses, we help learners grow in confidence, knowledge, and character.",
          },
        ]}
      />

      {/* Admission notice — no unverified session or deadline is advertised. */}
      <section className="bg-mbs-primary text-white">
        <div className="container-shell py-8 md:py-10 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/75">Admissions & enquiries</p>
            <h1 className="mt-2 font-display text-2xl md:text-3xl font-bold leading-tight">Take the next step with Mercan Brilliant School.</h1>
            <p className="mt-3 max-w-3xl text-sm md:text-base leading-7 text-white/85">Contact the school to ask about available classes, admission requirements, and the application process.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admissions" className="inline-flex items-center justify-center bg-white px-6 py-3.5 text-sm font-semibold !text-mbs-primary hover:bg-mbs-mint-soft transition-colors">Admission enquiries</Link>
            <Link href="/contact" className="inline-flex items-center justify-center border border-white/60 px-6 py-3.5 text-sm font-semibold !text-white hover:bg-white/10 transition-colors">Contact the school</Link>
          </div>
        </div>
      </section>

      {/* High Flyers / student excellence */}
      <section className="section-pad bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[5/4] overflow-hidden bg-mbs-canvas">
            <Image src="/images/gallery/gallery-05.jpeg" alt="Mercan Brilliant School pupils raising their hands" fill priority className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div>
            <p className="eyebrow">Celebrating Learning</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-[1.08] tracking-[-0.025em] text-mbs-ink">Meet the <span className="text-mbs-primary">Brilliant Minds</span></h2>
            <p className="mt-3 font-display text-xl text-mbs-ink-muted">Every learner has room to grow.</p>
            <p className="mt-6 text-[0.97rem] leading-8 text-mbs-ink-muted">At Mercan Brilliant School, learning is supported through classroom teaching, teacher guidance, study resources, assignments, and opportunities to practise. We celebrate the curiosity and effort pupils bring to each stage of their learning journey.</p>
            <Link href="/academics" className="btn-primary mt-8">Explore learning at MBS</Link>
          </div>
        </div>
      </section>

      {/* School spotlight */}
      <section className="section-pad bg-mbs-canvas">
        <div className="container-shell grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="order-2 lg:order-1">
            <p className="eyebrow">School Spotlight</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl leading-tight tracking-[-0.02em] text-mbs-ink">Personal attention is part of the learning experience.</h2>
            <p className="mt-6 text-[0.97rem] leading-8 text-mbs-ink-muted">Our school photographs show pupils learning with teachers, taking part in group activities, and sharing everyday moments as a school community.</p>
            <p className="mt-4 text-[0.97rem] leading-8 text-mbs-ink-muted">The school’s digital portals also support learning and communication beyond the classroom, with resources for parents, students, and staff.</p>
            <Link href="https://portal.mercanbrilliantschools.com.ng" className="btn-outline mt-8">Explore the school portals</Link>
          </div>
          <div className="order-1 lg:order-2 relative aspect-[5/4] overflow-hidden bg-mbs-outline-soft">
            <Image src="/images/gallery/gallery-18.jpeg" alt="A teacher assisting a pupil with schoolwork" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </div>
      </section>

      {/* Welcome / school profile */}
      <section className="section-pad bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden bg-mbs-canvas">
            <Image src="/images/campus/campus-classroom-2.jpeg" alt="Pupils moving through the school building" fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-[0.14em] uppercase text-mbs-primary">Welcome to</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl leading-[1.08] tracking-[-0.02em] text-mbs-ink">MERCAN BRILLIANT SCHOOL</h2>
            <p className="mt-7 text-[0.97rem] leading-8 text-mbs-ink-muted">Mercan Brilliant School is located at 6 Ogunjobi Street, Dopemu–Agege, Lagos State. The school provides an online information and e-portal service for members of its community, helping parents, students, and staff access relevant school services.</p>
            <p className="mt-4 text-[0.97rem] leading-8 text-mbs-ink-muted">Parents can use the portal to follow fees, payments, results, attendance, and school announcements. Students can access learning materials, assignments, projects, CBT practice, and timetable information.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/about" className="btn-primary">About the School</Link>
              <Link href="/contact" className="btn-outline">Contact MBS</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership with distinction — MBS mission and vision, not invented leadership claims. */}
      <section className="section-pad bg-mbs-hero text-white">
        <div className="container-shell">
          <div className="max-w-3xl">
            <p className="eyebrow !text-mbs-hero-muted before:!bg-mbs-accent">Our purpose</p>
            <h2 className="mt-4 font-display text-3xl md:text-5xl leading-tight tracking-[-0.025em]">Raising independent, self-sufficient adults.</h2>
            <p className="mt-5 text-base md:text-lg leading-8 text-white/75">The school’s published mission and vision place moral development, academic growth, independence, and responsible participation in the global community at the centre of its purpose.</p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <article className="border-t border-white/25 pt-6">
              <p className="font-display text-sm font-bold tracking-[0.16em] text-mbs-hero-muted">OUR VISION</p>
              <h3 className="mt-5 font-display text-2xl font-semibold text-white">Morally and academically independent adults.</h3>
              <p className="mt-4 text-[0.95rem] leading-8 text-white/75">To transform our nation by raising students to become morally and academically independent and self-sufficient adults.</p>
            </article>
            <article className="border-t border-white/25 pt-6">
              <p className="font-display text-sm font-bold tracking-[0.16em] text-mbs-hero-muted">OUR MISSION</p>
              <h3 className="mt-5 font-display text-2xl font-semibold text-white">Skills, independence, and global responsibility.</h3>
              <p className="mt-4 text-[0.95rem] leading-8 text-white/75">To assist each student in developing the skills to become independent and self-sufficient adults who will excel and contribute responsibly in a global community.</p>
            </article>
          </div>
          <Link href="/about#mission-vision" className="btn-primary !bg-mbs-accent !border-mbs-accent hover:!bg-[#d96d00] mt-10">Read our mission and vision</Link>
        </div>
      </section>

      {/* Discover MBS */}
      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading eyebrow="Discover MBS" title="Get to know our school and what guides us." description="Explore the school, its learning community, and the mission and vision that shape its educational purpose." />
          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {discovery.map((item) => (
              <article key={item.title} className="group">
                <Link href={item.href} className="block">
                  <div className="relative aspect-[5/4] overflow-hidden bg-mbs-canvas">
                    <Image src={item.image} alt={item.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
                  </div>
                  <div className="pt-6">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-mbs-primary">{item.eyebrow}</p>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-mbs-ink group-hover:text-mbs-primary transition-colors">{item.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-7 text-mbs-ink-muted">{item.description}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-mbs-primary">{item.action}<span aria-hidden="true">→</span></span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* News and school updates — uses verifiable live school information, not invented dated stories. */}
      <section className="section-pad bg-mbs-canvas">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <SectionHeading eyebrow="School information" title="Stay connected with MBS." description="Useful information and online services published for the Mercan Brilliant School community." />
            <Link href="/contact" className="btn-outline shrink-0 self-start md:self-auto">Contact the school</Link>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {schoolLinks.map((item) => (
              <a key={item.title} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined} className="group block bg-white border border-mbs-outline-soft">
                <div className="relative aspect-[4/3] overflow-hidden bg-mbs-canvas">
                  <Image src={item.image} alt={item.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-mbs-primary">MBS resources</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-mbs-ink leading-snug group-hover:text-mbs-primary transition-colors">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-mbs-ink-muted">{item.detail}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-mbs-primary">Explore resource <span aria-hidden="true">→</span></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Popular links */}
      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading eyebrow="Popular links" title="Quick access to MBS." description="Go directly to school information, online services, and resources." align="center" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popularLinks.map((item) => (
              <Link key={item.title} href={item.href} className="group relative min-h-[260px] overflow-hidden bg-mbs-canvas">
                <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-mbs-hero/90 via-mbs-hero/25 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6"><h3 className="font-display text-2xl font-semibold text-white">{item.title}</h3></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Community connection — avoids publishing invented testimonials or attributed quotes. */}
      <section className="section-pad bg-mbs-canvas">
        <div className="container-shell">
          <div className="max-w-3xl">
            <p className="eyebrow">Our school community</p>
            <h2 className="section-title mt-4">A connected experience for parents, students, and staff.</h2>
            <p className="section-lead mt-5">MBS provides online tools that help members of the school community stay informed and take care of important school activities.</p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <article className="bg-white border border-mbs-outline-soft p-7"><p className="text-xs font-bold tracking-[0.14em] uppercase text-mbs-primary">Parents & guardians</p><h3 className="mt-3 font-display text-2xl font-semibold text-mbs-ink">Stay informed</h3><p className="mt-4 text-sm leading-7 text-mbs-ink-muted">View fees, payments, results, attendance, announcements, and communicate with teachers through the parent portal.</p></article>
            <article className="bg-white border border-mbs-outline-soft p-7"><p className="text-xs font-bold tracking-[0.14em] uppercase text-mbs-primary">Students</p><h3 className="mt-3 font-display text-2xl font-semibold text-mbs-ink">Keep learning</h3><p className="mt-4 text-sm leading-7 text-mbs-ink-muted">Access lesson notes, assignments, homework, projects, CBT practice, and timetable information through the student portal.</p></article>
            <article className="bg-white border border-mbs-outline-soft p-7"><p className="text-xs font-bold tracking-[0.14em] uppercase text-mbs-primary">Staff</p><h3 className="mt-3 font-display text-2xl font-semibold text-mbs-ink">Support school operations</h3><p className="mt-4 text-sm leading-7 text-mbs-ink-muted">The school describes digital tools for teachers and staff to support their work and communication with parents.</p></article>
          </div>
        </div>
      </section>

      <CtaBand title="Find out more about Mercan Brilliant School." description="Speak with the school about admissions, class availability, curriculum information, and the services available to parents and students." primaryLabel="Contact the School" primaryHref="/contact" secondaryLabel="Admission Enquiries" secondaryHref="/admissions" />
    </>
  );
}
