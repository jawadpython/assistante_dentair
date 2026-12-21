import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, PanelsTopLeft, ShieldCheck } from "lucide-react";
import { AdminLoginForm } from "@/components/admin-login-form";

export const metadata: Metadata = {
  title: "Connexion administrateur",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main
      lang="fr"
      dir="ltr"
      className="grid min-h-screen bg-mist px-5 py-10 sm:place-items-center"
    >
      <div className="mx-auto w-full max-w-md">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted transition hover:text-ink"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          Retour au site
        </Link>
        <div className="mt-6 rounded-[28px] border border-line bg-white p-6 shadow-soft sm:p-9">
          <span className="grid size-12 place-items-center rounded-2xl bg-navy text-white">
            <PanelsTopLeft aria-hidden="true" size={22} />
          </span>
          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-blue">
            Espace formatrice
          </p>
          <h1 className="mt-2 font-display text-4xl tracking-editorial text-ink">
            Connexion
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted">
            Connectez-vous avec le compte administrateur autorisé dans Supabase.
          </p>
          <AdminLoginForm />
          <p className="mt-6 flex items-start gap-2 border-t border-line pt-5 text-xs leading-5 text-muted">
            <ShieldCheck
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-blue"
              size={16}
            />
            Cette interface est réservée aux comptes ayant le rôle
            administrateur.
          </p>
        </div>
      </div>
    </main>
  );
}
