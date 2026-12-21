"use client";

import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";

export function StickyRegistrationCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = ["accueil", "programme", "inscription", "site-footer"]
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (targets.length === 0) return;

    const intersecting = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.add(entry.target.id);
          else intersecting.delete(entry.target.id);
        }
        setVisible(intersecting.size === 0);
      },
      { threshold: 0.08 },
    );
    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-green px-3 pt-2.5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(18,50,35,0.16)] lg:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <p className="text-xs font-medium leading-5 text-white sm:text-sm">
          تكوين 6 أشهر + Stage مضمون
        </p>
        <a
          href="#inscription"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-orange px-4 text-sm font-bold text-ink transition hover:bg-orange/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          سجّلي الآن
          <ArrowLeft aria-hidden="true" size={16} />
        </a>
      </div>
    </div>
  );
}
