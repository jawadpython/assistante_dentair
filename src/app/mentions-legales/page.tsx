import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Informations légales sur le site de formation dentaire.",
  robots: { index: false, follow: false },
};

export default function LegalNoticePage() {
  return (
    <main
      lang="fr"
      dir="ltr"
      className="min-h-screen bg-mist px-5 py-12 sm:px-8 sm:py-16"
    >
      <article className="mx-auto max-w-3xl rounded-[28px] border border-line bg-white p-6 shadow-card sm:p-10">
        <Link href="/" className="text-sm font-semibold text-blue hover:underline">
          {siteConfig.brandName}
        </Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-blue">
          Document à finaliser
        </p>
        <h1 className="mt-3 font-display text-4xl tracking-editorial text-ink">
          Mentions légales
        </h1>
        <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
          Les champs ci-dessous sont des repères de rédaction, pas des
          informations juridiques vérifiées. Complétez-les et faites vérifier
          les obligations applicables au Maroc avant publication.
        </p>
        <div className="prose-copy mt-8 space-y-7">
          <section>
            <h2>Éditeur du site</h2>
            <p>
              Nom ou dénomination légale : à renseigner. Forme juridique,
              adresse et identifiants requis : à vérifier et à renseigner.
            </p>
          </section>
          <section>
            <h2>Responsable de publication</h2>
            <p>Nom et qualité : à renseigner.</p>
          </section>
          <section>
            <h2>Contact</h2>
            <p>
              Adresse e-mail et coordonnées professionnelles : à renseigner
              dans le fichier de configuration du site.
            </p>
          </section>
          <section>
            <h2>Hébergement</h2>
            <p>
              Nom, adresse et coordonnées de l’hébergeur réellement utilisé :
              à renseigner.
            </p>
          </section>
          <section>
            <h2>Contenus et images</h2>
            <p>
              Vérifiez les droits, licences et crédits des textes, marques et
              images utilisés. Les photographies d’illustration de cette
              version doivent être validées ou remplacées avant publication.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
