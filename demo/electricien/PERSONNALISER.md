# Adapter ce site à un vrai artisan

Ce dossier est un modèle. Atelier Ampère est une entreprise **fictive** : tant que
`demo: true` est écrit dans `config.js`, le site l'annonce et n'envoie aucune donnée.

## 1. Ce qui se change dans `config.js` (aucun autre fichier à toucher)

| Quoi | Clé dans `config.js` |
|---|---|
| Nom de l'entreprise | `nom` |
| Ville de base | `ville` |
| Téléphone (affiché + lien d'appel) | `telephone.affiche`, `telephone.lien` |
| Couleurs | `couleurs` (`bleu`, `bleuFonce`, `jaune`) |
| Communes desservies | `communes` (la première est la base) |
| Services, délais, tarifs | `services` |
| Réalisations (photos + légendes) | `realisations` |

## 2. Ce qui se change dans `index.html`

Ces textes sont lus par Google avant le JavaScript, ils restent donc écrits en dur :

- `<title>` et `<meta name="description">` : nom, métier, ville.
- `<meta name="robots" content="noindex">` : **à retirer** pour un vrai site.
- Le titre principal (`<h1>`), la phrase d'accroche et les trois chiffres du haut de page.
- Les sections « Comment ça se passe » et « Nos garanties ».
- Le contenu de secours des listes (services, communes, réalisations) : c'est ce qui
  s'affiche si le JavaScript ne se charge pas. Le recopier depuis `config.js`.

## 3. Avant de mettre en ligne pour un client : la liste à cocher

- [ ] `demo: false` dans `config.js` (le bandeau « entreprise fictive » disparaît).
- [ ] Retirer la balise `noindex` et la note « Démonstration » sous le formulaire.
- [ ] **Garanties** : n'afficher que les assurances et qualifications que l'artisan
      possède réellement, avec ses justificatifs (attestation décennale, numéro de
      qualification). Supprimer la note « ces garanties sont des exemples ».
- [ ] **Réalisations** : remplacer les dessins par de vraies photos de ses chantiers
      (`photo: 'images/xxx.webp'`, `alt: '…'`), avec l'accord de ses clients.
      Sans photo, la carte reste marquée « Illustration · chantier fictif ».
- [ ] **Avis clients** : n'en ajouter que s'ils sont réels et vérifiables. Jamais d'avis inventés.
- [ ] **Chiffres du haut de page** (24 h, 48 h, 10 ans) : les faire valider par l'artisan.
- [ ] **Formulaire** : le brancher sur un vrai envoi (voir ci-dessous), puis ajouter
      mentions légales et politique de confidentialité.

## 4. Brancher le formulaire (il n'envoie rien en démonstration)

Le plus simple sur Netlify : Netlify Forms.

1. Dans `index.html`, sur la balise `<form>` : ajouter `name="devis"`, `method="POST"`,
   `data-netlify="true"`, `netlify-honeypot="champ-piege"`, et un champ caché
   `<input type="hidden" name="form-name" value="devis">`.
2. Dans `app.js`, à la fin de la fonction d'envoi (repère : « En démonstration, AUCUNE
   donnée ne quitte le navigateur »), remplacer le message par un envoi `fetch('/', …)`
   des champs du formulaire, puis afficher la confirmation.
3. Tester avec de fausses coordonnées avant d'annoncer le site.
