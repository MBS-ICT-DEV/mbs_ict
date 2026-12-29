import type { Metadata } from "next";
import { CampusMap } from "@/components/campus-map";
import { ContactForm } from "@/components/contact-form";
import { PageHero, SectionHeading } from "@/components/ui";
import { branches, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us & Visit Our Campus",
  description: "Contact Mercan Brilliant Schools or visit our campuses in Dopemu, Agege and Ayobo, Lagos. Call, email, or send a message to our team.",
  keywords: ["visit Mercan Brilliant Schools campus", "contact Mercan Brilliant Schools", "Dopemu school", "Ayobo school campus"],
  openGraph: {
    title: "Contact Us & Visit Our Campus | Mercan Brilliant Schools",
    description: "Visit Mercan Brilliant Schools in Dopemu, Agege or Ayobo, Lagos. Get directions and contact our team.",
    url: "/contact",
  },
};

export const instant = false;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="We’d love to hear from you."
        description="Whether you have a question about admissions, academics, or school life, our team is here to help. Reach out or plan a visit to our campus."
        image="/images/campus/campus-building-3.jpeg"
        imageAlt="Mercan Brilliant Schools campus"
      />

      <section className="section-pad bg-white">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow="Get in touch"
              title="Let’s start a conversation."
              description="Contact us by phone, email, or visit the school office. We look forward to welcoming you."
            />

            <div className="mt-10 space-y-6">
              <div className="flex gap-4">
                <span className="mt-1 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-mbs-mint-soft text-mbs-primary shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 22s7-5.4 7-11.2A7 7 0 1 0 5 10.8C5 16.6 12 22 12 22Z"/><circle cx="12" cy="10" r="2.7"/></svg>
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-mbs-ink">School address</h3>
                  <p className="mt-1 text-[0.95rem] leading-7 text-mbs-ink-muted">{site.address}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="mt-1 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-mbs-mint-soft text-mbs-primary shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.09 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.09 10a16 16 0 0 0 5.91 5.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z"/></svg>
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-mbs-ink">Phone numbers</h3>
                  <p className="mt-1 text-[0.95rem] leading-7 text-mbs-ink-muted">
                    <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-mbs-primary transition-colors">{site.phone}</a><br />
                    <a href={`tel:${site.phone2.replace(/\s/g, "")}`} className="hover:text-mbs-primary transition-colors">{site.phone2}</a>
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="mt-1 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-mbs-mint-soft text-mbs-primary shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M22 6l-10 7L2 6"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-mbs-ink">Email address</h3>
                  <p className="mt-1 text-[0.95rem] leading-7 text-mbs-ink-muted">
                    <a href={`mailto:${site.email}`} className="hover:text-mbs-primary transition-colors">{site.email}</a><br />
                    <a href={`mailto:${site.admissionsEmail}`} className="hover:text-mbs-primary transition-colors">{site.admissionsEmail}</a>
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="mt-1 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-mbs-mint-soft text-mbs-primary shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-mbs-ink">Office hours</h3>
                  <p className="mt-1 text-[0.95rem] leading-7 text-mbs-ink-muted">
                    {site.hours}<br />
                    <span className="text-mbs-ink-soft">Closed on weekends and public holidays.</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-mbs-outline-soft">
              <p className="font-display text-lg font-semibold text-mbs-ink">Follow us</p>
              <div className="mt-4 flex items-center gap-3">
                {[
                  { label: "Facebook", href: site.socials.facebook, icon: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
                  { label: "Instagram", href: site.socials.instagram, icon: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zm1.5-4.87h.01M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2z" },
                  { label: "X", href: site.socials.x, icon: "M4 4l11.5 16H20L8.5 4H4zm0 16 6.5-6.5M13.5 10.5 20 4" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-mbs-outline text-mbs-ink-muted hover:border-mbs-primary hover:text-mbs-primary hover:bg-mbs-mint-soft transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={s.icon} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-mbs-outline-soft">
              <p className="font-display text-lg font-semibold text-mbs-ink">Our campuses</p>
              <div className="mt-5 space-y-5">
                {branches.map((branch) => (
                  <div key={branch.name}>
                    <p className="font-semibold text-mbs-ink">{branch.name}</p>
                    <p className="mt-1 text-sm leading-7 text-mbs-ink-muted">{branch.address}</p>
                    <a href={`tel:${branch.phone.replace(/\s/g, "")}`} className="text-sm text-mbs-primary hover:underline">{branch.phone}</a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-mbs-canvas border border-mbs-outline-soft p-6 md:p-8">
            <h2 className="font-display text-2xl font-semibold text-mbs-ink">Send us a message</h2>
            <p className="mt-2 text-[0.95rem] leading-7 text-mbs-ink-muted">Fill out the form below and we’ll get back to you as soon as possible.</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="bg-mbs-canvas border-y border-mbs-outline-soft">
        <div className="container-shell py-12 md:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Visit our campuses"
                title="Come see MBS for yourself."
                description="We welcome parents and prospective students to visit either of our campuses, meet our staff, and experience our learning environment."
              />
              <p className="mt-6 text-sm text-mbs-ink-muted">Select a campus on the map to view its location.</p>
            </div>
            <CampusMap />
          </div>
        </div>
      </section>
    </>
  );
}
