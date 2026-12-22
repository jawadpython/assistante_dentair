import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer id="site-footer" className="bg-green text-white">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
        <div className="grid gap-8 border-b border-white/15 pb-8 md:grid-cols-[1.3fr_0.8fr_0.9fr] md:gap-10">
          <div>
            <Link
              href="#accueil"
              className="inline-flex items-center gap-3"
            >
              <Image
                src="/synet-logo-transparent.png"
                alt="SYNET IT Solutions & Training"
                width={1200}
                height={1200}
                className="size-16 shrink-0 rounded-full object-contain sm:size-20"
              />
              <span
                dir="ltr"
                className="text-lg font-extrabold tracking-tight"
              >
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/75">
              {siteConfig.shortDescription}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold">تواصلي معنا</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-white/80">
              <li>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-8 items-center gap-2 transition hover:text-white"
                >
                  WhatsApp
                  <ArrowLeft aria-hidden="true" size={14} />
                </a>
              </li>
              {siteConfig.instagramUrl && (
                <li>
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-8 items-center gap-2 transition hover:text-white"
                  >
                    Instagram
                    <ArrowLeft aria-hidden="true" size={14} />
                  </a>
                </li>
              )}
              <li>
                <a
                  href={`tel:${siteConfig.whatsappNumber}`}
                  dir="ltr"
                  className="inline-block min-h-8 text-white/80 transition hover:text-white"
                >
                  {siteConfig.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold">الموقع</h2>
            <p className="mt-3 text-sm leading-7 text-white/80">
              {siteConfig.locationAr} · {siteConfig.locationLatin}
            </p>
          </div>
        </div>

        <p className="pt-5 text-xs text-white/60">
          © 2026 {siteConfig.brandName}
        </p>
      </div>
    </footer>
  );
}
