import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { Gallery } from "@/components/gallery";

export const metadata: Metadata = {
  title: "Student Life",
  description: "Discover life beyond the classroom at Mercan Brilliant Schools — clubs, sports, arts, leadership, and memorable experiences.",
  openGraph: {
    title: "Student Life | Mercan Brilliant Schools",
    description: "Explore clubs, sports, arts, culture, and student experiences at Mercan Brilliant Schools.",
    url: "/student-life",
  },
};

const studentLifeGallery = [
  { src: "/images/campus/band.jpeg", alt: "Students performing in the school band" },
  { src: "/images/gallery/gallery-02.jpeg", alt: "Students during a school activity" },
  { src: "/images/gallery/gallery-08.jpeg", alt: "Students in a learning session" },
  { src: "/images/gallery/gallery-15.jpeg", alt: "Students collaborating together" },
  { src: "/images/gallery/gallery-22.jpeg", alt: "A school community moment" },
  { src: "/images/gallery/gallery-01.jpeg", alt: "Students participating in a school event" },
];

export const instant = false;

export default function StudentLifePage() {
  return (
    <>
      <PageHero
        eyebrow="Student life"
        title="A vibrant community where students grow in every way."
        description="Life at MBS goes beyond academics. We create opportunities for students to explore their talents, build friendships, and develop the confidence to lead."
        image="/images/campus/band.jpeg"
        imageAlt="Students performing at a school event"
      />

      {/* Experience */}
      <section className="section-pad bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="The student experience"
              title="Every day is an opportunity to learn, connect, and grow."
              description="At Mercan Brilliant Schools, students are part of a warm, disciplined community where they feel safe to be themselves and inspired to do their best."
            />
            <div className="mt-8 space-y-4 text-[0.97rem] leading-8 text-mbs-ink-muted">
              <p>
                We believe that the best education happens when students are engaged both inside and outside the classroom. That&apos;s why we offer a rich mix of activities that help learners discover their interests and develop new skills.
              </p>
              <p>
                Whether it&apos;s on the sports field, in a club meeting, or on a cultural stage, our students learn teamwork, responsibility, and the joy of belonging.
              </p>
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden bg-mbs-canvas">
            <Image src="/images/gallery/gallery-11.jpeg" alt="Students engaged in a school activity" fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      {/* Clubs & Sports */}
      <section className="section-pad bg-mbs-canvas">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Clubs & activities"
            title="Something for every interest."
            description="Our co-curricular programmes give students the chance to explore passions, develop talents, and build lasting friendships."
            align="center"
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="bg-white border border-mbs-outline-soft overflow-hidden">
              <div className="relative aspect-[16/9] bg-mbs-outline-soft">
                <Image src="/images/gallery/gallery-17.jpeg" alt="Students participating in club activities" fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
              </div>
              <div className="p-7 md:p-8">
                <p className="eyebrow">Clubs & societies</p>
                <h3 className="mt-4 font-display text-2xl font-semibold text-mbs-ink">Curiosity encouraged, talents discovered.</h3>
                <p className="mt-3 text-[0.95rem] leading-7 text-mbs-ink-muted">Our clubs give students space to explore interests beyond the curriculum and develop practical skills.</p>
                <ul className="mt-6 grid sm:grid-cols-2 gap-3">
                  {["Science & STEM Club", "Debate & Literary Society", "Press Club", "Drama & Music Club", "JETS Club", "Entrepreneurship Club"].map((club) => (
                    <li key={club} className="flex items-center gap-2 text-sm text-mbs-ink-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-mbs-primary shrink-0" />
                      {club}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white border border-mbs-outline-soft overflow-hidden">
              <div className="relative aspect-[16/9] bg-mbs-outline-soft">
                <Image src="/images/gallery/gallery-23.jpeg" alt="Students during sports activities" fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
              </div>
              <div className="p-7 md:p-8">
                <p className="eyebrow">Sports & athletics</p>
                <h3 className="mt-4 font-display text-2xl font-semibold text-mbs-ink">Teamwork, fitness, and healthy competition.</h3>
                <p className="mt-3 text-[0.95rem] leading-7 text-mbs-ink-muted">Sports teach our students discipline, resilience, and how to work together toward a common goal.</p>
                <ul className="mt-6 grid sm:grid-cols-2 gap-3">
                  {["Football", "Athletics & Track", "Table Tennis", "Volleyball", "Inter-house Sports", "Physical Education"].map((sport) => (
                    <li key={sport} className="flex items-center gap-2 text-sm text-mbs-ink-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-mbs-primary shrink-0" />
                      {sport}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Arts & Culture */}
      <section className="section-pad bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden bg-mbs-canvas">
            <Image src="/images/campus/band.jpeg" alt="Students performing music at a school event" fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
          <div>
            <SectionHeading
              eyebrow="Arts & culture"
              title="Celebrating creativity and heritage."
              description="We encourage students to express themselves through music, drama, art, and cultural celebrations that reflect Nigeria's rich heritage."
            />
            <div className="mt-8 space-y-5">
              {[
                { title: "Music & Performance", text: "Students develop confidence through singing, instrumentals, and stage performances." },
                { title: "Cultural Day", text: "A colourful celebration of Nigeria's diverse cultures through dress, food, dance, and drama." },
                { title: "Creative Arts", text: "Opportunities to explore drawing, painting, and creative expression in and outside the classroom." },
              ].map((item) => (
                <div key={item.title} className="border-l-2 border-mbs-primary pl-5">
                  <h3 className="font-display text-lg font-semibold text-mbs-ink">{item.title}</h3>
                  <p className="mt-2 text-[0.94rem] leading-7 text-mbs-ink-muted">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership / Excursions */}
      <section className="section-pad bg-mbs-canvas">
        <div className="container-shell grid gap-8 lg:grid-cols-2">
          <div className="bg-white border border-mbs-outline-soft p-8 md:p-10">
            <p className="eyebrow">Leadership opportunities</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-mbs-ink tracking-[-0.02em]">Raising confident leaders.</h2>
            <p className="mt-4 text-[0.95rem] leading-7 text-mbs-ink-muted">
              We give students real responsibilities that build confidence, accountability, and the ability to lead with integrity.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Prefect and class captain roles",
                "Student assembly presentations",
                "Club leadership positions",
                "Community service and outreach",
                "Mentoring younger students",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.95rem] text-mbs-ink-muted">
                  <span className="mt-0.5 text-mbs-primary shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 7 9.5 17.5 4 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-mbs-hero text-white p-8 md:p-10">
            <p className="eyebrow !text-mbs-hero-muted before:!bg-mbs-hero-muted">Excursions & experiences</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-white tracking-[-0.02em]">Learning beyond the school gates.</h2>
            <p className="mt-4 text-[0.95rem] leading-7 text-white/75">
              Educational trips and excursions expose our students to the wider world, making learning practical and memorable.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Educational visits to museums and landmarks",
                "Industry and career exposure trips",
                "Inter-school competitions and events",
                "Nature and science excursions",
                "Community engagement outings",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.95rem] text-white/78">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-mbs-hero-muted shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Student achievements"
            title="Proud moments from our students."
            description="Our learners continue to shine in academics, sports, and co-curricular activities."
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0 1 16.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.003 6.003 0 0 1-2.52.952m2.52-.952a6.003 6.003 0 0 0 2.52-.952M9.48 9.728a6.003 6.003 0 0 0 2.52.952m-2.52-.952a6.003 6.003 0 0 1-2.52-.952", title: "Science Fair Winners", text: "Top honours at inter-school science competitions." },
              { icon: "M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342", title: "Excellent Exam Results", text: "Outstanding WAEC and NECO performance year after year." },
              { icon: "M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M6.75 7.5l3 2.25-1.5 2.25h4.5l-1.5-2.25 3-2.25", title: "Sports Champions", text: "Strong performances in inter-house and inter-school sports." },
              { icon: "M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z", title: "Cultural Excellence", text: "Recognised for creative performances and cultural displays." },
            ].map((item) => (
              <div key={item.title} className="border border-mbs-outline-soft p-7 text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-mbs-mint-soft text-mbs-primary mx-auto">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={item.icon} />
                  </svg>
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-mbs-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-mbs-ink-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-pad bg-mbs-canvas">
        <div className="container-shell">
          <SectionHeading
            eyebrow="School gallery"
            title="Moments that make MBS special."
            description="A glimpse into the everyday life, events, and experiences of our students."
          />
          <div className="mt-12">
            <Gallery images={studentLifeGallery} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Give your child a school experience they'll love."
        description="At MBS, students learn, grow, and belong. Start your application today."
        primaryLabel="Apply for Admission"
        primaryHref="/admissions"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
