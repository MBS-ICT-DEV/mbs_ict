import Link from "next/link";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Student Life", href: "/student-life" },
  { label: "News & Events", href: "/news" },
  { label: "Contact / Visit Campus", href: "/contact" },
];

export const instant = false;

export default function NotFound() {
  return (
    <section className="section-pad bg-white">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <div>
            <p className="eyebrow">Page not found</p>
            <h1 className="mt-5 font-display text-5xl md:text-7xl leading-none tracking-[-0.03em] text-mbs-primary">
              404
            </h1>
            <h2 className="mt-6 font-display text-3xl md:text-4xl leading-tight tracking-[-0.02em] text-mbs-ink">
              This page could not be found.
            </h2>
            <p className="mt-5 text-[1.02rem] leading-8 text-mbs-ink-muted max-w-2xl">
              The page you’re looking for may have been moved, renamed, or no longer exists. Use the links below to find your way around Mercan Brilliant Schools.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/" className="btn-primary">Go to Homepage</Link>
              <Link href="/contact" className="btn-outline">Contact Us</Link>
            </div>
          </div>

          <div className="bg-mbs-canvas border border-mbs-outline-soft p-8 md:p-10">
            <p className="font-display text-xl font-semibold text-mbs-ink">Helpful links</p>
            <ul className="mt-6 divide-y divide-mbs-outline-soft">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center justify-between gap-4 py-4 text-[0.95rem] text-mbs-ink-muted hover:text-mbs-primary transition-colors"
                  >
                    <span>{link.label}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
                      <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://portal.mercanbrilliantschools.com.ng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 py-4 text-[0.95rem] text-mbs-ink-muted hover:text-mbs-primary transition-colors"
                >
                  <span>School Portal</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
                    <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
