import Image from "next/image";
import Link from "next/link";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}>
      <p className={`eyebrow ${align === "center" ? "justify-center" : ""} ${light ? "!text-mbs-hero-muted before:!bg-mbs-hero-muted" : ""}`}>
        {eyebrow}
      </p>
      <h2 className={`section-title mt-4 ${light ? "!text-white" : ""}`}>{title}</h2>
      {description ? (
        <p className={`section-lead mt-5 ${align === "center" ? "mx-auto" : ""} ${light ? "!text-white/75" : ""}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative bg-mbs-hero text-white overflow-hidden">
      <div className="absolute inset-0">
        <Image src={image} alt={imageAlt} fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-mbs-hero/72" />
        <div className="absolute inset-0 bg-gradient-to-r from-mbs-hero/90 via-mbs-hero/65 to-mbs-hero/30" />
      </div>
      <div className="container-shell relative py-20 md:py-28">
        <p className="eyebrow !text-mbs-hero-muted before:!bg-mbs-hero-muted">{eyebrow}</p>
        <h1 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.08] tracking-[-0.02em] max-w-4xl text-balance">
          {title}
        </h1>
        <p className="mt-6 text-lg leading-8 text-white/80 max-w-2xl">{description}</p>
      </div>
    </section>
  );
}

export function CtaBand({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="bg-mbs-primary">
      <div className="container-shell py-14 md:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl leading-tight tracking-[-0.02em] text-white text-balance">
            {title}
          </h2>
          <p className="mt-4 text-base md:text-lg leading-8 text-white/82">{description}</p>
        </div>
        <div className="flex flex-wrap gap-4 shrink-0">
          <Link
            href={primaryHref}
            className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white text-mbs-primary font-semibold rounded-sm hover:bg-mbs-mint-soft transition-colors"
          >
            {primaryLabel}
          </Link>
          {secondaryLabel && secondaryHref ? (
            <Link href={secondaryHref} className="btn-outline-light">
              {secondaryLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function InfoCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-mbs-outline-soft p-7">
      {icon ? <div className="text-mbs-primary mb-5">{icon}</div> : null}
      <h3 className="font-display text-xl font-semibold text-mbs-ink tracking-[-0.01em]">{title}</h3>
      <p className="mt-3 text-[0.95rem] leading-7 text-mbs-ink-muted">{description}</p>
    </div>
  );
}
