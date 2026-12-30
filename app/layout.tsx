import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AdmissionModal } from "@/components/admission-modal";
import { AnnouncementBar } from "@/components/announcement-bar";
import { BackToTop } from "@/components/back-to-top";
import { NewsletterModal } from "@/components/newsletter-modal";
import { PortalModal } from "@/components/portal-modal";
import { SplashScreen } from "@/components/splash-screen";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { TopBar } from "@/components/top-bar";
import { site } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://mercanbrilliantschools.com.ng"),
  title: {
    default: `${site.name} | Quality Education in Lagos, Nigeria`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Mercan Brilliant Schools",
    "school in Dopemu",
    "school in Agege",
    "school in Ayobo",
    "Lagos private school",
    "nursery primary secondary school Lagos",
    "admission in Lagos school",
    "best school in Agege",
    "Mercan Brilliant Schools portal",
  ],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: `${site.name} | Quality Education in Lagos, Nigeria`,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_NG",
    type: "website",
    images: [{ url: "/logo.png", width: 216, height: 200, alt: "Mercan Brilliant Schools logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Quality Education in Lagos, Nigeria`,
    description: site.description,
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "School",
    name: site.name,
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mercanbrilliantschools.com.ng",
    logo: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://mercanbrilliantschools.com.ng"}/logo.png`,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "6, Ogunjobi Street, Dopemu-Agege",
      addressLocality: "Lagos",
      addressRegion: "Lagos State",
      addressCountry: "NG",
    },
    sameAs: [site.portal].filter(Boolean),
  };

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-mbs-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SplashScreen />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-mbs-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-sm"
        >
          Skip to content
        </a>
        <TopBar />
        <AnnouncementBar />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <AdmissionModal />
        <NewsletterModal />
        <PortalModal />
        <BackToTop />
      </body>
    </html>
  );
}
