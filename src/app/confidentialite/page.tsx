import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Informations sur le traitement des demandes de candidature et la confidentialité.",
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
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
          Politique de confidentialité
        </h1>
        <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
          Ce modèle contient des champs à compléter. Faites vérifier les
          informations et le texte applicable au Maroc avant de publier le site.
        </p>

        <div className="prose-copy mt-8 space-y-7">
          <section>
            <h2>Responsable du traitement</h2>
            <p>
              Identité légale et coordonnées du responsable : à renseigner avant
              publication.
            </p>
          </section>
          <section>
            <h2>Informations recueillies</h2>
            <p>
              Le formulaire demande le nom, les coordonnées, le programme
              souhaité, une période de disponibilité, la situation
              professionnelle et, si vous le souhaitez, un message.
            </p>
            <p>
              N’indiquez pas de données médicales sensibles dans le champ
              message.
            </p>
          </section>
          <section>
            <h2>Utilisation et accès</h2>
            <p>
              Les informations sont utilisées pour recevoir et suivre les
              demandes de formation. Les candidatures sont stockées dans la base
              de données configurée pour ce site et consultables par les
              administrateurs autorisés.
            </p>
            <p>
              Prestataires, lieux d’hébergement, transferts éventuels et
              destinataires : à préciser en fonction de la configuration réelle.
            </p>
          </section>
          <section>
            <h2>Durée de conservation</h2>
            <p>
              La durée de conservation et les critères de suppression doivent
              être définis avant la mise en production.
            </p>
          </section>
          <section>
            <h2>Demandes et droits</h2>
            <p>
              Ajoutez les modalités de contact pour toute demande concernant les
              informations personnelles ainsi que les droits applicables au
              contexte du traitement.
            </p>
          </section>
          <section>
            <h2>Contact et mise à jour</h2>
            <p>
              Contact confidentialité : à renseigner. Dernière mise à jour :
              date à renseigner.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
