"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const STORAGE_KEY = "mbs-splash-shown";

export function SplashScreen() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      // ignore
    }
    const showTimer = window.setTimeout(() => setVisible(true), 0);
    const leaveTimer = window.setTimeout(() => setLeaving(true), 1400);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // ignore
      }
    }, 2100);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-[#f3faf6] transition-transform duration-700 ease-in-out ${
        leaving ? "-translate-x-full" : "translate-x-0"
      }`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#f3faf6_0%,#e9f6ee_45%,#dff1e7_100%)]" />
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-mbs-primary/10 blur-2xl" />
      <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-mbs-accent/10 blur-2xl" />
      <div className="absolute inset-x-0 top-0 h-1.5 bg-mbs-primary" />
      <div className="absolute inset-y-0 left-0 w-1.5 bg-mbs-primary/80" />

      <div className={`relative flex flex-col items-center px-6 text-center transition-all duration-500 ${leaving ? "opacity-80 scale-95" : "opacity-100 scale-100"}`}>
        <Image
          src="/logo.png"
          alt="Mercan Brilliant School logo"
          width={140}
          height={140}
          priority
          className="h-28 w-28 md:h-36 md:w-36 object-contain drop-shadow-[0_10px_24px_rgba(11,8,10,0.10)]"
        />
        <p className="mt-8 font-display text-2xl md:text-3xl font-semibold text-mbs-ink tracking-[-0.01em]">
          Mercan Brilliant School
        </p>
        <p className="mt-3 text-sm md:text-base font-semibold tracking-[0.18em] uppercase text-mbs-primary">
          Commitment to Excellence
        </p>
        <div className="mt-8 h-1 w-20 rounded-full bg-mbs-primary/80" />
      </div>
    </div>
  );
}
