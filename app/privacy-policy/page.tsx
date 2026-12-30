import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHeading } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy & Data Policy",
  description:
    "Read Mercan Brilliant School's privacy policy, including how information is handled, data sharing, data deletion requests, and copyright information.",
  openGraph: {
    title: "Privacy Policy & Data Policy | Mercan Brilliant School",
    description:
      "Privacy policy, data handling, data deletion requests, and copyright information for Mercan Brilliant School.",
    url: "/privacy-policy",
  },
};

export const instant = false;

const sections = [
  {
    title: "Information we may collect",
    body: [
      "When you use this website, we may collect information you choose to provide through our contact form, newsletter signup, or admission enquiry/application form. This may include your name, email address, phone number, home address, and details related to your enquiry or application.",
      "We may also collect basic technical information needed for the website to function and for security, such as browser/device information and standard server logs.",
    ],
  },
  {
    title: "How we use information",
    body: [
      "We use information you provide to respond to enquiries, process admission enquiries/applications, share school updates you request, and improve communication with parents, guardians, and prospective families.",
      "We do not sell personal information.",
    ],
  },
  {
    title: "Data shared",
    body: [
      "Information submitted through this website may be shared internally with relevant school staff (such as admissions, administration, or ICT support) only where needed to respond to your request or provide school services.",
      "We may use trusted service providers to operate website or communication services. Where third-party services are used (for example, embedded maps or external portal services), their own privacy and data practices may apply.",
      "We may disclose information where required by law or to protect the safety and rights of the school community.",
    ],
  },
  {
    title: "Data retention and deletion",
    body: [
      "We keep personal information only for as long as reasonably necessary for the purpose it was provided, school administration, or legal/record-keeping requirements.",
      "You may request access to, correction of, or deletion of personal information you submitted to us, subject to applicable legal and school record obligations.",
      `To make a data deletion or privacy request, contact us at ${site.email} or call ${site.phone}. Please include enough detail for us to identify the relevant record.`,
    ],
  },
  {
    title: "Cookies and local storage",
    body: [
      "This website may use local storage/session storage in your browser to remember simple preferences, such as dismissing a popup notice. This helps improve your experience on the site.",
      "You can clear browser storage through your browser settings.",
    ],
  },
  {
    title: "External links",
    body: [
      "Our website includes links to external services, including the school portal and third-party resources. We are not responsible for the privacy practices or content of external websites.",
    ],
  },
  {
    title: "Copyright and website content",
    body: [
      `© 2026 ${site.name}. All rights reserved.`,
      "All website content, including text, logos, images, graphics, and layout, is owned by Mercan Brilliant School or used with permission, unless otherwise stated. You may not copy, reproduce, or distribute website content without prior written permission, except for personal, non-commercial use.",
    ],
  },
  {
    title: "Contact",
    body: [
      `For privacy, data, or copyright enquiries, contact ${site.name} at ${site.email} or ${site.phone}.`,
      `Address: ${site.address}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Policies"
        title="Privacy Policy & Data Policy"
        description="How Mercan Brilliant School handles information shared through this website, including data sharing and deletion requests."
        image="/images/campus/campus-building-2.jpeg"
        imageAlt="Mercan Brilliant School campus"
      />

      <section className="section-pad bg-white">
        <div className="container-shell max-w-4xl">
          <SectionHeading
            eyebrow="Privacy & data"
            title="Your information matters."
            description="This page explains how we handle information submitted on this website and how to contact us about privacy or data requests."
          />

          <div className="mt-12 space-y-10">
            {sections.map((section) => (
              <div key={section.title} className="border-b border-mbs-outline-soft pb-8 last:border-b-0 last:pb-0">
                <h2 className="font-display text-2xl font-semibold text-mbs-ink">{section.title}</h2>
                <div className="mt-4 space-y-4">
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="text-[0.97rem] leading-8 text-mbs-ink-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-mbs-canvas border border-mbs-outline-soft p-6 md:p-8">
            <p className="text-sm leading-7 text-mbs-ink-muted">
              For portal-related services, visit the{" "}
              <a href="https://portal.mercanbrilliantschools.com.ng" target="_blank" rel="noopener noreferrer" className="text-mbs-primary font-medium hover:underline">
                Mercan Brilliant School Portal
              </a>
              . For website enquiries, <Link href="/contact" className="text-mbs-primary font-medium hover:underline">contact us</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
