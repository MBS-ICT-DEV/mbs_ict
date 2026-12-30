"use client";

import { useState } from "react";

const campuses = [
  {
    name: "Dopemu Campus",
    address: "6 Ogunjobi St, Dopemu, Agege 100273, Lagos",
    embed: "https://www.google.com/maps?q=6.610652,3.316187+(Mercan+Brilliant+School,+Dopemu)&z=16&output=embed",
    directions: "https://www.google.com/maps/search/?api=1&query=6.610652,3.316187",
  },
  {
    name: "Campus II (Ayobo)",
    address: "7, Adewunmi Avenue, Ayobo - Ipaja, Lagos State",
    embed: "https://www.google.com/maps?q=7+Adewunmi+Avenue,+Ayobo+Ipaja,+Lagos,+Nigeria&z=16&output=embed",
    directions: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("7, Adewunmi Avenue, Ayobo - Ipaja, Lagos State"),
  },
];

export function CampusMap() {
  const [active, setActive] = useState(0);
  const campus = campuses[active];

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        {campuses.map((c, i) => (
          <button
            key={c.name}
            type="button"
            onClick={() => setActive(i)}
            className={`px-4 py-2 text-sm font-semibold rounded-sm border transition-colors ${
              i === active
                ? "bg-mbs-primary text-white border-mbs-primary"
                : "bg-white text-mbs-ink-muted border-mbs-outline hover:border-mbs-primary hover:text-mbs-primary"
            }`}
            aria-pressed={i === active}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="relative min-h-[320px] md:min-h-[420px] bg-mbs-surface-muted border border-mbs-outline overflow-hidden">
        <iframe
          key={campus.name}
          title={`${campus.name} location on map`}
          src={campus.embed}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
        <p className="text-mbs-ink-muted">{campus.address}</p>
        <a
          href={campus.directions}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-mbs-primary hover:underline"
        >
          Get directions
        </a>
      </div>
    </div>
  );
}
