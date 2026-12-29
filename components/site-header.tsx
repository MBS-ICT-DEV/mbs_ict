"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import { site } from "@/lib/site";

const discoverItems = [
  { label: "About MBS", href: "/about" },
  { label: "Facilities & Partnerships", href: "/about#campus" },
  { label: "Academics at MBS", href: "/academics" },
  { label: "Beyond Academics", href: "/student-life" },
  { label: "Management & Leadership", href: "/about#leadership" },
  { label: "Projects & Innovations", href: "/student-life" },
];

const mainLinks = [
  { label: "Home", href: "/" },
  { label: "Discover", href: "/about", children: discoverItems },
  { label: "Academics", href: "/academics" },
  { label: "Beyond Academics", href: "/student-life" },
  { label: "Campuses", href: "/about#campus" },
  { label: "Admissions", href: "/admissions" },
  { label: "News & Events", href: "/news" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [discoverOpen, setDiscoverOpen] = useState(false);
  const [mobileDiscoverOpen, setMobileDiscoverOpen] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);

  if (prevPath !== pathname) {
    setPrevPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-mbs-outline-soft">
        <div className="container-shell">
          <div className="flex items-center justify-between gap-5 min-h-[82px] py-3">
            <Link href="/" className="flex items-center gap-3 shrink-0" aria-label={site.name}>
              <Image src="/logo.png" alt={`${site.name} logo`} width={52} height={52} className="h-[52px] w-[52px] object-contain" priority />
              <span className="hidden sm:block leading-tight">
                <span className="block font-display font-bold text-[1.05rem] text-mbs-ink tracking-[-0.01em]">Mercan Brilliant</span>
                <span className="block text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-mbs-ink-muted">Schools</span>
              </span>
            </Link>

            <nav className="hidden xl:flex items-center gap-5" aria-label="Primary navigation">
              {mainLinks.map((link) => {
                const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                if (link.children) {
                  return (
                    <div key={link.label} className="relative" onMouseEnter={() => setDiscoverOpen(true)} onMouseLeave={() => setDiscoverOpen(false)}>
                      <button
                        type="button"
                        className={`inline-flex items-center gap-1.5 text-[0.9rem] font-medium transition-colors hover:text-mbs-primary ${active ? "text-mbs-primary" : "text-mbs-ink-muted"}`}
                        aria-expanded={discoverOpen}
                        aria-haspopup="true"
                        onClick={() => setDiscoverOpen((value) => !value)}
                      >
                        {link.label}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`transition-transform ${discoverOpen ? "rotate-180" : ""}`}>
                          <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      {discoverOpen && (
                        <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3">
                          <div className="w-72 bg-white border border-mbs-outline-soft shadow-lg p-3">
                            {link.children.map((child) => (
                              <Link key={child.label} href={child.href} className="block px-3 py-2.5 text-sm text-mbs-ink-muted hover:text-mbs-primary hover:bg-mbs-mint-soft transition-colors" onClick={() => setDiscoverOpen(false)}>
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <Link key={link.label} href={link.href} className={`text-[0.9rem] font-medium transition-colors hover:text-mbs-primary ${active ? "text-mbs-primary" : "text-mbs-ink-muted"}`}>
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden xl:flex items-center gap-2 shrink-0">
              <a href="https://mbsonline.schoolsfocus.net/page/e_portals" target="_blank" rel="noopener noreferrer" className="btn-outline !py-3 !px-4">School Portal</a>
              <Link href="/admissions" className="btn-primary !py-3 !px-4">Apply Now</Link>
            </div>

            <button type="button" className="xl:hidden inline-flex items-center justify-center h-11 w-11 rounded-sm border border-mbs-outline text-mbs-ink" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((value) => !value)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="xl:hidden fixed inset-0 z-[70]">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-mbs-ink/40" onClick={() => setOpen(false)} />
          <div id="mobile-nav" className="absolute top-0 right-0 h-full w-[min(86vw,380px)] bg-white border-l border-mbs-outline-soft shadow-2xl flex flex-col">
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-mbs-outline-soft">
              <div className="flex items-center gap-3">
                <Image src="/logo.png" alt={`${site.name} logo`} width={40} height={40} className="h-10 w-10 object-contain" />
                <span className="font-display font-semibold text-mbs-ink">Menu</span>
              </div>
              <button type="button" aria-label="Close menu" className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-mbs-outline text-mbs-ink" onClick={() => setOpen(false)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-4 flex flex-col" aria-label="Mobile navigation">
              {mainLinks.map((link) => {
                const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                if (link.children) {
                  return (
                    <div key={link.label} className="border-b border-mbs-outline-soft">
                      <button type="button" className="w-full flex items-center justify-between gap-3 py-3 text-[0.95rem] font-medium text-mbs-ink" aria-expanded={mobileDiscoverOpen} aria-controls="mobile-discover-menu" onClick={() => setMobileDiscoverOpen((value) => !value)}>
                        <span>{link.label}</span>
                        <CaretDown size={18} weight="bold" className={`shrink-0 text-mbs-ink-muted transition-transform ${mobileDiscoverOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                      </button>
                      {mobileDiscoverOpen && (
                        <div id="mobile-discover-menu" className="pl-3 pb-3">
                          {link.children.map((child) => (
                            <Link key={child.label} href={child.href} onClick={() => setOpen(false)} className="block py-2 text-[0.9rem] text-mbs-ink-muted hover:text-mbs-primary">
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <Link key={link.label} href={link.href} onClick={() => setOpen(false)} className={`py-3 text-[0.95rem] font-medium border-b border-mbs-outline-soft ${active ? "text-mbs-primary" : "text-mbs-ink"}`}>
                    {link.label}
                  </Link>
                );
              })}
              <Link href="/contact" onClick={() => setOpen(false)} className="py-3 text-[0.95rem] font-medium border-b border-mbs-outline-soft text-mbs-ink">Contact Us</Link>
              <a href="https://mbsonline.schoolsfocus.net/page/e_portals" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="btn-outline mt-6 w-full">School Portal</a>
              <Link href="/admissions" onClick={() => setOpen(false)} className="btn-primary mt-3 w-full">Apply for Admission</Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
