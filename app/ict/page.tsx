import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "ICT Contact",
  description: "Contact Mercan Brilliant School ICT support.",
};

export const instant = false;

export default function IctContactPage() {
  return (
    <section className="section-pad bg-white">
      <div className="container-shell max-w-3xl">
        <SectionHeading
          eyebrow="MBS ICT"
          title="ICT Contact"
          description="For ICT support and enquiries, please contact the MBS ICT team."
        />

        <div className="mt-10 bg-mbs-canvas border border-mbs-outline-soft p-8 md:p-10">
          <div className="space-y-6 text-[0.97rem] text-mbs-ink-muted">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-mbs-ink-soft">Phone</p>
              <a
                href="tel:+2348075351824"
                className="mt-2 inline-block text-lg font-medium text-mbs-primary hover:underline"
              >
                08075351824
              </a>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-mbs-ink-soft">Email</p>
              <a
                href="mailto:ict@mercanbrilliantschools.com.ng"
                className="mt-2 inline-block text-lg font-medium text-mbs-primary hover:underline break-all"
              >
                ict@mercanbrilliantschools.com.ng
              </a>
            </div>

            <div className="pt-4 border-t border-mbs-outline-soft">
              <p className="text-sm leading-7">
                {site.name} ICT support.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
