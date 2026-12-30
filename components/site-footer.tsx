import Image from "next/image";
import Link from "next/link";
import { NewsletterForm } from "@/components/newsletter-form";
import { branches, site } from "@/lib/site";

const discoverLinks = [
  { label: "About MBS", href: "/about" },
  { label: "Management & Leadership", href: "/about#leadership" },
  { label: "Our Campuses", href: "/about#campus" },
  { label: "Facilities & Partnerships", href: "/about#campus" },
  { label: "High Flyers", href: "/news" },
];

const quickLinks = [
  { label: "School Portal", href: "https://portal.mercanbrilliantschools.com.ng", external: true },
  { label: "Our Curriculum", href: "/academics" },
  { label: "Students' Experience", href: "/student-life" },
  { label: "Co-curricular Activities", href: "/student-life" },
  { label: "Media Gallery", href: "/student-life" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "ICT Contact", href: "/ict" },
];

const admissionsLinks = [
  { label: "Admission Advert", href: "/admissions" },
  { label: "Admission Requirements", href: "/admissions" },
  { label: "Admission Process", href: "/admissions" },
  { label: "Apply Online", href: "/admissions#apply" },
  { label: "FAQs", href: "/admissions#faq" },
];

export function SiteFooter() {
  return (
    <footer className="bg-mbs-hero text-white">
      <div className="container-shell section-pad !pb-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.7fr_0.8fr_0.8fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-sm bg-white p-1 shrink-0">
                <Image src="/logo.png" alt={`${site.name} logo`} width={48} height={48} className="h-12 w-12 object-contain" />
              </span>
              <div className="leading-tight">
                <p className="font-display font-bold text-lg text-white uppercase tracking-[0.01em]">Mercan Brilliant</p>
                <p className="font-display font-bold text-lg text-white uppercase tracking-[0.01em] -mt-1">School</p>
              </div>
            </div>
            <p className="mt-6 text-[0.95rem] leading-7 text-white/75 max-w-sm">
              {site.tagline} Supporting learners to become morally and academically independent, self-sufficient adults.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { label: "Facebook", href: site.socials.facebook, icon: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
                { label: "Instagram", href: site.socials.instagram, icon: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zm1.5-4.87h.01M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2z" },
                { label: "X", href: site.socials.x, icon: "M4 4l11.5 16H20L8.5 4H4zm0 16 6.5-6.5M13.5 10.5 20 4" },
              ].filter((social) => social.href).map((social) => (
                <a key={social.label} href={social.href} aria-label={social.label} className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 text-white/80 hover:bg-white/10 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={social.icon} /></svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-display font-semibold text-base text-white">Discover</p>
            <ul className="mt-5 space-y-3">
              {discoverLinks.map((link) => (
                <li key={link.label}><Link href={link.href} className="text-[0.93rem] text-white/72 hover:text-white transition-colors">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display font-semibold text-base text-white">Quick Links</p>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => {
                const className = "group inline-flex items-center gap-2 text-[0.93rem] text-white/72 hover:text-white transition-colors";
                const arrow = (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                );
                return (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
                        <span>{link.label}</span>
                        {arrow}
                      </a>
                    ) : (
                      <Link href={link.href} className={className}>
                        <span>{link.label}</span>
                        {arrow}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <p className="font-display font-semibold text-base text-white">Admissions</p>
            <ul className="mt-5 space-y-3">
              {admissionsLinks.map((link) => (
                <li key={link.label}><Link href={link.href} className="text-[0.93rem] text-white/72 hover:text-white transition-colors">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display font-semibold text-base text-white">Keep In Touch</p>
            <ul className="mt-5 space-y-4 text-[0.93rem] text-white/72">
              {branches.map((branch) => (
                <li key={branch.name} className="flex gap-3">
                  <span className="mt-0.5 text-mbs-hero-muted shrink-0" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s7-5.4 7-11.2A7 7 0 1 0 5 10.8C5 16.6 12 22 12 22Z"/><circle cx="12" cy="10" r="2.7"/></svg></span>
                  <span><span className="text-white/90">{branch.name}:</span> {branch.address}</span>
                </li>
              ))}
              <li className="flex gap-3">
                <span className="mt-0.5 text-mbs-hero-muted shrink-0" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.09 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.09 10a16 16 0 0 0 5.91 5.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z"/></svg></span>
                <div>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-white transition-colors block">{site.phone} <span className="text-white/55">(Campus I)</span></a>
                  <a href={`tel:${site.phone2.replace(/\s/g, "")}`} className="hover:text-white transition-colors block">{site.phone2} <span className="text-white/55">(Campus II)</span></a>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 text-mbs-hero-muted shrink-0" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 6l-10 7L2 6"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></span>
                <a href={`mailto:${site.email}`} className="hover:text-white transition-colors break-all">{site.email}</a>
              </li>
            </ul>

            <div className="mt-8">
              <p className="font-display font-semibold text-base text-white">Newsletter</p>
              <p className="mt-2 text-sm text-white/65 leading-6">Get school news and updates in your inbox.</p>
              <div className="mt-4"><NewsletterForm compact /></div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center text-sm text-white/55">
          <p>&copy; 2026 {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="hover:text-white transition-colors">Contact us</Link>
            <Link href="/news" className="hover:text-white transition-colors">News & updates</Link>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy & Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
