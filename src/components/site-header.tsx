"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

const navigation = [
  { label: "الرئيسية", href: "#accueil" },
  { label: "المحاور", href: "#programme" },
  { label: "التدريب العملي", href: "#pratique" },
  { label: "التسجيل", href: "#inscription" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-sm">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-3 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-3 focus:text-ink"
      >
        تخطّي إلى المحتوى
      </a>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-7 lg:px-10">
        <Link
          href="#accueil"
          onClick={closeMenu}
          className="flex min-w-0 items-center gap-2.5"
        >
          <Image
            src="/synet-logo-transparent.png"
            alt="SYNET IT Solutions & Training"
            width={1200}
            height={1200}
            priority
            className="size-12 shrink-0 rounded-full object-contain sm:size-14"
          />
          <span className="min-w-0">
            <span
              dir="ltr"
              className="block truncate text-base font-extrabold tracking-tight text-ink sm:text-lg"
            >
              {siteConfig.brandName}
            </span>
            <span className="mt-0.5 hidden text-[10px] font-medium tracking-wide text-muted sm:block">
              Assistante Dentaire Professionnelle
            </span>
          </span>
        </Link>

        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-7 lg:flex"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors hover:text-green"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#inscription"
          className="hidden min-h-10 items-center gap-2 rounded-lg bg-orange px-4 text-sm font-bold text-ink transition hover:bg-orange/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange lg:inline-flex"
        >
          سجّلي الآن
          <ArrowLeft aria-hidden="true" size={16} />
        </a>

        <button
          type="button"
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="grid size-10 shrink-0 place-items-center rounded-lg border border-line text-green transition hover:bg-sky focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange lg:hidden"
        >
          {menuOpen ? (
            <X aria-hidden="true" size={20} />
          ) : (
            <Menu aria-hidden="true" size={20} />
          )}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="التنقل على الهاتف"
        hidden={!menuOpen}
        className="border-t border-line bg-white px-4 pb-4 pt-2 shadow-card lg:hidden"
      >
        <div className="mx-auto flex max-w-7xl flex-col">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="border-b border-line/70 py-3.5 text-sm font-medium text-ink"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#inscription"
            onClick={closeMenu}
            className="mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-orange px-5 text-sm font-bold text-ink"
          >
            سجّلي الآن
            <ArrowLeft aria-hidden="true" size={16} />
          </a>
        </div>
      </nav>
    </header>
  );
}
