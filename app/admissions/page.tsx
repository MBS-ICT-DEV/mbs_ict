import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AdmissionForm } from "@/components/admission-form";
import { DownloadGuideButton } from "@/components/download-guide-button";
import { FaqList } from "@/components/faq";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { faqs, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Admissions & Admission Process",
  description: "Apply to Mercan Brilliant Schools for the 2027/2028 session. See admission requirements, process, fees guidance, timeline, FAQs, and apply online.",
  keywords: ["Mercan Brilliant Schools admission", "admission process", "school admission Lagos", "Agege school admission", "2027/2028 admission"],
  openGraph: {
    title: "Admissions & Admission Process | Mercan Brilliant Schools",
    description: "Apply for the 2027/2028 academic session at Mercan Brilliant Schools. View requirements, process, and apply online.",
    url: "/admissions",
  },
};

const steps = [
  { title: "Submit an application", description: "Complete the online application form below or visit the school office to obtain a form." },
  { title: "Assessment & interview", description: "Your child will take a placement assessment appropriate to their level. Parents may also meet with the admissions team." },
  { title: "Admission offer", description: "Successful applicants receive an offer letter with enrolment details and fee information." },
  { title: "Enrolment & resumption", description: "Complete the enrolment process, submit required documents, and get ready for the first day of school." },
];

const requirements = [
  "Completed application form (online or in person)",
  "Copy of child's birth certificate",
  "Two recent passport photographs",
  "Last school report / transcript (for transfer students)",
  "Transfer certificate (where applicable)",
  "Immunisation / health record (where available)",
];

export const instant = false;

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title="Begin your child's journey at MBS."
        description="We welcome applications from families who value academic excellence, discipline, and a supportive learning community. Admissions for the 2027/2028 session are now open."
        image="/images/campus/campus-building-3.jpeg"
        imageAlt="School building at Mercan Brilliant Schools"
      />

      {/* Intro */}
      <section className="section-pad bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Join our school"
              title="A warm welcome to every family."
              description="Choosing the right school is an important decision. At Mercan Brilliant Schools, we make the admission process clear, friendly, and supportive — from your first enquiry to your child's first day."
            />
            <div className="mt-8 space-y-4 text-[0.97rem] leading-8 text-mbs-ink-muted">
              <p>
                We admit students into Nursery, Primary, Junior Secondary, and Senior Secondary classes. Placement is based on age, previous school records, and a simple assessment to ensure each child is placed in the right class.
              </p>
              <p>
                Our admissions team is available to answer your questions and guide you through every step.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#apply" className="btn-primary">Apply now</a>
              <DownloadGuideButton />
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden bg-mbs-canvas">
            <Image src="/images/gallery/gallery-06.jpeg" alt="Students at Mercan Brilliant Schools" fill className="object-cover" sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      {/* Requirements & eligibility */}
      <section className="section-pad bg-mbs-canvas">
        <div className="container-shell grid gap-10 lg:grid-cols-2">
          <div className="bg-white border border-mbs-outline-soft p-8 md:p-10">
            <p className="eyebrow">Admission requirements</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-mbs-ink tracking-[-0.02em]">What you’ll need.</h2>
            <p className="mt-4 text-[0.95rem] leading-7 text-mbs-ink-muted">Please prepare the following documents for a smooth admission process.</p>
            <ul className="mt-8 space-y-4">
              {requirements.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.95rem] text-mbs-ink-muted">
                  <span className="mt-0.5 text-mbs-primary shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 7 9.5 17.5 4 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white border border-mbs-outline-soft p-8 md:p-10">
            <p className="eyebrow">Eligibility criteria</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-mbs-ink tracking-[-0.02em]">Who can apply.</h2>
            <p className="mt-4 text-[0.95rem] leading-7 text-mbs-ink-muted">We welcome applications for the following entry levels.</p>
            <div className="mt-8 space-y-5">
              {[
                { level: "Nursery & Primary", detail: "Children of appropriate age for the class level. A readiness assessment may be conducted for placement." },
                { level: "Junior Secondary (JSS 1–3)", detail: "Completion of primary education with evidence of academic record. Placement assessment required." },
                { level: "Senior Secondary (SSS 1–3)", detail: "Successful completion of JSS 3 / BECE or equivalent. Students select a pathway (Science, Arts, or Commercial)." },
                { level: "Transfer Students", detail: "Students transferring from other schools are welcome, subject to available spaces and assessment." },
              ].map((item) => (
                <div key={item.level} className="border-l-2 border-mbs-primary pl-5">
                  <h3 className="font-display text-lg font-semibold text-mbs-ink">{item.level}</h3>
                  <p className="mt-2 text-[0.93rem] leading-7 text-mbs-ink-muted">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Application process"
            title="Four simple steps to enrol."
            description="Our admission process is straightforward and designed to help you make the best decision for your child."
            align="center"
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.title} className="relative">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-mbs-primary text-white font-display font-bold">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-mbs-ink">{s.title}</h3>
                <p className="mt-3 text-[0.94rem] leading-7 text-mbs-ink-muted">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-mbs-mint-soft border-y border-mbs-outline-soft">
        <div className="container-shell py-14 md:py-16">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Admission timeline"
                title="Key dates for 2027/2028."
                description="We encourage families to apply early as spaces are limited."
              />
            </div>
            <div className="space-y-0">
              {[
                { period: "May – July 2027", activity: "Application window open. Forms available online and at the school office." },
                { period: "July – August 2027", activity: "Placement assessments and parent interviews." },
                { period: "August 2027", activity: "Admission offers issued and enrolment completed." },
                { period: "September 2027", activity: "New academic session begins. Orientation for new students and parents." },
              ].map((item, i) => (
                <div key={item.period} className={`flex gap-6 py-5 ${i !== 0 ? "border-t border-mbs-outline" : ""}`}>
                  <p className="w-36 sm:w-44 shrink-0 font-semibold text-mbs-primary text-sm">{item.period}</p>
                  <p className="text-[0.95rem] leading-7 text-mbs-ink-muted">{item.activity}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Application form */}
      <section className="section-pad bg-white" id="apply">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Apply now"
              title="Start your application."
              description="Complete the form and our admissions team will get in touch with the next steps. You can also visit the school office to apply in person."
            />
            <div className="mt-8 bg-mbs-canvas border border-mbs-outline-soft p-6">
              <h3 className="font-display text-lg font-semibold text-mbs-ink">Need help?</h3>
              <p className="mt-2 text-sm leading-7 text-mbs-ink-muted">Our admissions team is happy to assist you.</p>
              <div className="mt-4 space-y-2 text-sm">
                <p><span className="text-mbs-ink-soft">Phone:</span> <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-mbs-primary font-medium hover:underline">{site.phone}</a></p>
                <p><span className="text-mbs-ink-soft">Email:</span> <a href={`mailto:${site.admissionsEmail}`} className="text-mbs-primary font-medium hover:underline">{site.admissionsEmail}</a></p>
                <p><span className="text-mbs-ink-soft">Office hours:</span> <span className="text-mbs-ink-muted">{site.hours}</span></p>
              </div>
            </div>
          </div>
          <div className="bg-white border border-mbs-outline-soft p-6 md:p-8">
            <AdmissionForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-mbs-canvas" id="faq">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Frequently asked questions"
              title="Questions parents often ask."
              description="If you need more information, our team is always happy to help."
            />
            <Link href="/contact" className="btn-outline mt-8">Contact our team</Link>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>

      <CtaBand
        title="Your child’s future starts here."
        description="Secure a place at Mercan Brilliant Schools for the 2027/2028 academic session."
        primaryLabel="Apply Now"
        primaryHref="#apply"
        secondaryLabel="Schedule a Visit"
        secondaryHref="/contact"
      />
    </>
  );
}
