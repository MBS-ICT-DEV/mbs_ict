import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { staff } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Staff",
  description: "Meet the staff and leadership team at Mercan Brilliant School.",
  openGraph: {
    title: "Our Staff | Mercan Brilliant School",
    description: "Meet the staff and leadership team at Mercan Brilliant School.",
    url: "/staff",
  },
};

export const instant = false;

export default function StaffPage() {
  return (
    <>
      <PageHero
        eyebrow="Our staff"
        title="Meet the team behind Mercan Brilliant School."
        description="Dedicated staff supporting learning, character, and a positive school experience for every child."
        image="/images/campus/campus-building-2.jpeg"
        imageAlt="Mercan Brilliant School campus"
      />

      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Staff & leadership"
            title="Committed to every learner."
            description="Our team works together to support pupils across our campuses."
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {staff.map((person) => (
              <div key={person.role}>
                <div className="relative aspect-[4/5] overflow-hidden bg-mbs-canvas border border-mbs-outline-soft">
                  <Image
                    src={person.image}
                    alt={person.name}
                    fill
                    className="object-cover object-top"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-mbs-ink">{person.name}</h3>
                <p className="mt-1 text-sm font-medium text-mbs-primary">{person.role}</p>
                <p className="mt-3 text-sm leading-7 text-mbs-ink-muted">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Want to learn more about MBS?"
        description="Contact us or visit our campus to meet our team and learn more about our school."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="About MBS"
        secondaryHref="/about"
      />
    </>
  );
}
