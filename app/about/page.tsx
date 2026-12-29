import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { Gallery } from "@/components/gallery";
import { branches, galleryImages, leadership, site, values } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Mercan Brilliant Schools in Dopemu, Agege, Lagos — our mission, values, campuses, history, and leadership team.",
  openGraph: {
    title: "About Mercan Brilliant Schools",
    description: "Discover our story, values, leadership, and campuses in Dopemu and Ayobo, Lagos.",
    url: "/about",
  },
};

export const instant = false;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About our school"
        title="A place where character and excellence grow together."
        description="Mercan Brilliant Schools is committed to raising disciplined, confident learners who are prepared for academic success and life beyond the classroom."
        image="/images/campus/campus-building-2.jpeg"
        imageAlt="Mercan Brilliant Schools campus environment"
      />

      {/* Introduction */}
      <section className="section-pad bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="A Lagos school built on strong values and high expectations."
              description="Mercan Brilliant Schools is a private educational institution in Lagos, serving families in Dopemu, Agege and Ayobo. We provide quality education in a safe, structured, and caring environment where children are supported to excel."
            />
            <div className="mt-8 space-y-4 text-[0.97rem] leading-8 text-mbs-ink-muted">
              <p>
                Our classrooms are places of curiosity and discipline, where learners are encouraged to ask questions, work hard, and treat others with respect. We combine a solid Nigerian curriculum with practical learning experiences that make education meaningful.
              </p>
              <p>
                Known by our community for quality teaching and strong results, we focus on the whole child — academic achievement, moral development, and the life skills needed to thrive. As our community says, &ldquo;Oh great Mercan! Second to none.&rdquo;
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden bg-mbs-canvas">
              <Image src="/images/gallery/gallery-09.jpeg" alt="Students learning together at Mercan Brilliant Schools" fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
            <div className="hidden md:block absolute -bottom-5 -left-5 bg-mbs-mint-soft border border-mbs-outline-soft p-6 max-w-[280px]">
              <p className="font-display text-3xl font-bold text-mbs-primary">15+</p>
              <p className="mt-1 text-sm text-mbs-ink-muted leading-6">Years of shaping young minds with excellence and care.</p>
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="section-pad bg-mbs-canvas">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="relative aspect-[4/5] overflow-hidden bg-mbs-outline-soft">
            <Image src="/images/gallery/gallery-03.jpeg" alt="A school gathering at Mercan Brilliant Schools" fill className="object-cover" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
          <div>
            <SectionHeading
              eyebrow="Our story"
              title="Built on a vision to make quality education accessible in Lagos."
              description="Mercan Brilliant Schools began with a simple but powerful belief: every child deserves an education that brings out their best."
            />
            <div className="mt-8 space-y-4 text-[0.97rem] leading-8 text-mbs-ink-muted">
              <p>
                From our base in Dopemu, Agege, we have grown into a trusted school community known for disciplined learning, caring teachers, and a commitment to excellent results. Our learners are encouraged to aim high — and to carry strong character with their achievements.
              </p>
              <p>
                As our community has grown, Mercan Brilliant Schools has expanded to serve more families, including our Ayobo campus. While we continue to grow, our commitment remains the same: to provide an education that balances knowledge, character, and opportunity.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-mbs-outline pt-8">
              {[
                { value: "2", label: "Campuses in Lagos" },
                { value: "Quality", label: "Teaching & learning" },
                { value: "Safe", label: "Caring environment" },
                { value: "100%", label: "Commitment to every child" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-display text-2xl font-bold text-mbs-primary">{s.value}</p>
                  <p className="mt-1 text-sm text-mbs-ink-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Vision & mission"
            title="Guided by purpose, driven by excellence."
            align="center"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="bg-mbs-hero text-white p-8 md:p-10">
              <p className="text-sm font-bold tracking-[0.14em] uppercase text-mbs-hero-muted">Our Vision</p>
              <h3 className="mt-4 font-display text-2xl md:text-3xl font-semibold leading-snug">
                To be a leading Nigerian school recognised for academic excellence, strong character, and innovative learning.
              </h3>
              <p className="mt-5 text-white/75 leading-8">
                We envision a school where every learner is empowered to reach their full potential and become a positive force in their community and the world.
              </p>
            </div>
            <div className="bg-mbs-mint-soft border border-mbs-outline-soft p-8 md:p-10">
              <p className="text-sm font-bold tracking-[0.14em] uppercase text-mbs-primary">Our Mission</p>
              <h3 className="mt-4 font-display text-2xl md:text-3xl font-semibold leading-snug text-mbs-ink">
                To provide quality, holistic education that develops the mind, character, and potential of every child.
              </h3>
              <p className="mt-5 text-mbs-ink-muted leading-8">
                We achieve this through dedicated teaching, a supportive environment, strong partnerships with parents, and a commitment to discipline, integrity, and continuous improvement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-pad bg-mbs-canvas">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Our core values"
            title="The principles that shape our school."
            description="These values guide our decisions, our teaching, and the culture we build every day."
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {values.map((v, i) => (
              <div key={v.title} className="bg-white border border-mbs-outline-soft p-7">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-mbs-mint-soft text-mbs-primary font-display font-bold text-sm">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-mbs-ink">{v.title}</h3>
                <p className="mt-3 text-[0.94rem] leading-7 text-mbs-ink-muted">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principal's message */}
      <section className="section-pad bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden bg-mbs-canvas">
            <Image src="/images/leadership/principal.jpeg" alt="The Principal of Mercan Brilliant Schools" fill className="object-cover object-top" sizes="(min-width: 1024px) 38vw, 100vw" />
          </div>
          <div>
            <SectionHeading
              eyebrow="Principal's message"
              title="Every child deserves the chance to become their best self."
            />
            <div className="mt-8 space-y-4 text-[0.97rem] leading-8 text-mbs-ink-muted">
              <p>
                Welcome to {site.name}. It is our privilege to partner with you in your child&apos;s education. We understand the trust you place in us when you bring your child to our school, and we take that responsibility seriously.
              </p>
              <p>
                At MBS, we are committed to providing an environment where learners feel safe, valued, and challenged. Our teachers work with dedication to ensure that every student receives the support and guidance they need to succeed — not only in examinations, but in life.
              </p>
              <p>
                We believe that discipline, integrity, and hard work are the foundations of lasting success. Together with our parents, we are raising a generation of young people who will make a positive difference in Nigeria and beyond.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-mbs-outline-soft">
              <p className="font-display text-xl font-semibold text-mbs-ink">The Principal</p>
              <p className="text-mbs-ink-muted mt-1">{site.name}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-pad bg-mbs-canvas" id="leadership">
        <div className="container-shell">
          <SectionHeading
            eyebrow="School leadership"
            title="Dedicated leaders guiding our community."
            description="Our leadership team brings experience, passion, and a shared commitment to the success of every learner."
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((person) => (
              <div key={person.name}>
                <div className="relative aspect-[4/5] overflow-hidden bg-mbs-outline-soft">
                  <Image src={person.image} alt={person.name} fill className="object-cover object-top" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-mbs-ink">{person.name}</h3>
                <p className="mt-1 text-sm font-medium text-mbs-primary">{person.role}</p>
                <p className="mt-3 text-sm leading-7 text-mbs-ink-muted">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Educational philosophy */}
      <section className="section-pad bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Our philosophy"
              title="Education that develops the whole child."
              description="We believe that true education shapes both the mind and the character. Our approach combines academic rigour with values, creativity, and practical skills."
            />
            <div className="mt-8 space-y-5">
              {[
                { title: "Student-centred learning", text: "We recognise that every child learns differently and create supportive classrooms where each learner can grow." },
                { title: "Character before certificates", text: "We teach discipline, respect, and integrity alongside academics, because who a child becomes matters as much as what they achieve." },
                { title: "Partnership with parents", text: "We work hand-in-hand with families, keeping communication open and involving parents in their child's journey." },
              ].map((item) => (
                <div key={item.title} className="border-l-2 border-mbs-primary pl-5">
                  <h3 className="font-display text-lg font-semibold text-mbs-ink">{item.title}</h3>
                  <p className="mt-2 text-[0.94rem] leading-7 text-mbs-ink-muted">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden bg-mbs-canvas">
            <Image src="/images/gallery/gallery-16.jpeg" alt="Teacher engaging with students in class" fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-mbs-primary text-white">
        <div className="container-shell py-14 md:py-16">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="eyebrow !text-mbs-hero-muted before:!bg-mbs-hero-muted">Our achievements</p>
              <h2 className="mt-4 font-display text-3xl md:text-4xl leading-tight tracking-[-0.02em]">A record of results we are proud of.</h2>
              <p className="mt-4 text-white/78 leading-8">Our commitment to quality teaching and disciplined learning continues to produce outstanding outcomes.</p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "98%", label: "Pass rate in external exams" },
                { value: "15+", label: "Years of academic service" },
                { value: "50+", label: "Awards and recognitions" },
                { value: "1000+", label: "Successful graduates" },
              ].map((a) => (
                <div key={a.label} className="border border-white/15 p-6">
                  <p className="font-display text-3xl font-bold text-white">{a.value}</p>
                  <p className="mt-2 text-sm text-white/72 leading-6">{a.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Campus gallery */}
      <section className="section-pad bg-white" id="campus">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Campus gallery"
            title="Life at Mercan Brilliant Schools."
            description="A glimpse into our classrooms, activities, and the vibrant community that makes MBS special."
          />
          <div className="mt-12">
            <Gallery images={galleryImages} />
          </div>
        </div>
      </section>

      {/* Branches */}
      <section className="section-pad bg-mbs-canvas">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Our campuses"
            title="Serving families across Lagos."
            description="Mercan Brilliant Schools serves learners across Lagos with welcoming campuses in Dopemu, Agege and Ayobo."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {branches.map((branch) => (
              <div key={branch.name} className="bg-white border border-mbs-outline-soft p-8">
                <p className="text-sm font-bold tracking-[0.12em] uppercase text-mbs-primary">Campus</p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-mbs-ink">{branch.name}</h3>
                <p className="mt-4 text-[0.95rem] leading-7 text-mbs-ink-muted">{branch.note}</p>
                <div className="mt-6 space-y-3 text-sm text-mbs-ink-muted">
                  <p className="flex gap-3">
                    <span className="text-mbs-primary shrink-0" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s7-5.4 7-11.2A7 7 0 1 0 5 10.8C5 16.6 12 22 12 22Z"/><circle cx="12" cy="10" r="2.7"/></svg>
                    </span>
                    <span>{branch.address}</span>
                  </p>
                  <p className="flex gap-3">
                    <span className="text-mbs-primary shrink-0" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.09 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.09 10a16 16 0 0 0 5.91 5.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z"/></svg>
                    </span>
                    <a href={`tel:${branch.phone.replace(/\s/g, "")}`} className="hover:text-mbs-primary transition-colors">{branch.phone}</a>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Come and see what makes MBS different."
        description="We would love to welcome you to our campus. Book a visit or start your child's application today."
        primaryLabel="Apply for Admission"
        primaryHref="/admissions"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
