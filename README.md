# Assistante Dentaire Pro

Landing page mobile-first en darija/arabe RTL, construite avec Next.js App
Router, TypeScript, Tailwind CSS, React Hook Form et Zod.

## Démarrage

```bash
npm install
npm run dev
```

Ouvrez ensuite `http://localhost:3000`.

## Contenu et contacts

- `src/config/site.ts` : identité ADP, numéro WhatsApp, localisation, image
  principale et URL canonique.
- `src/config/trainings.ts` : les 8 modules dentaires et les axes
  complémentaires.
- `src/lib/validations/lead.ts` : règles de validation du formulaire.

Le formulaire public valide les trois champs demandés, prépare un message en
arabe et ouvre WhatsApp avec le numéro `+212 775 004 247`. Aucun formulaire
public ne prétend enregistrer une demande en base de données.

Le projet contient aussi les routes d’administration et l’intégration Supabase
préparées précédemment. Elles ne sont plus appelées par le formulaire public
WhatsApp. Configurez Supabase avant d’utiliser ces routes.

Le lien Instagram reste masqué tant qu’une URL de profil réelle n’est pas
ajoutée à `instagramUrl`. La photo principale est une image d’illustration ;
vérifiez sa licence ou remplacez-la par une image autorisée avant publication.

## SEO et déploiement

Renseignez `NEXT_PUBLIC_SITE_URL` avec le domaine canonique réel dans
`.env.local` et dans l’environnement de déploiement. Sans cette valeur, les
métadonnées locales fonctionnent, mais aucun domaine fictif n’est publié dans la
sitemap ou les URL Open Graph.

Les pages mentions légales et confidentialité du scaffold précédent restent
séparées du parcours public principal. Vérifiez leur contenu avant de les
publier ou de les relier à la page.

## Supabase (routes d’administration conservées)

1. Créez un projet Supabase et exécutez `supabase/schema.sql`.
2. Configurez `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` et
   `SUPABASE_SERVICE_ROLE_KEY`.
3. Créez les comptes autorisés dans Supabase Auth et attribuez
   `app_metadata.role = "admin"` depuis une interface de confiance.

La clé `service_role` est utilisée uniquement côté serveur. Les routes
d’administration vérifient la session et le rôle avant toute lecture, mise à
jour ou export.

## Vérifications

```bash
npm run typecheck
npm run lint
npm run build
```
