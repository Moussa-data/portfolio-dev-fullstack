# Tester le formulaire de devis (Netlify Forms)

Le formulaire du portfolio s'appelle `devis`. Ce document sert à vérifier qu'une
demande arrive bien dans ta boîte mail. **Rien n'a été envoyé en production pendant
l'audit de décembre 2026** : ce test est à lancer par toi, quand tu le décides.

## Ce qui a été vérifié dans le code (sans rien envoyer)

- `data-netlify="true"`, `name="devis"` et le champ caché `form-name` sont présents.
- Le champ anti-spam `bot-field` est déclaré (`netlify-honeypot`) et invisible.
- Après envoi, le visiteur arrive sur `/merci.html` (page en `noindex`).
- Les champs obligatoires (nom, e-mail, type de projet, budget, message de 20
  caractères minimum) sont bloqués par le navigateur s'ils sont vides.

## Ce qui ne se voit que dans le tableau de bord Netlify

1. **Forms activé** : Netlify → ton site → *Forms*. Le formulaire `devis` doit
   apparaître dans la liste après un déploiement.
2. **Notification par e-mail** : *Forms → Form notifications → Add notification →
   Email notification*, vers m.wanecamara@gmail.com. Sans cette étape, les demandes
   restent dans Netlify et tu ne reçois rien.
3. **Quota** : le nombre d'envois inclus par mois dépend de ton forfait.

## Le test de réception (2 minutes)

1. De préférence sur un *Deploy Preview* (l'adresse de prévisualisation d'une pull
   request), sinon sur le site en ligne.
2. Remplir le formulaire avec des données clairement fausses :
   - Nom : `TEST — à supprimer`
   - E-mail : ton adresse
   - Type de projet : `Autre` · Budget : `À discuter`
   - Message : `Test de réception du formulaire, à ignorer.`
3. Vérifier : arrivée sur la page « Merci », ligne dans Netlify → *Forms → devis*,
   e-mail de notification reçu (regarder aussi les spams).
4. Supprimer l'envoi de test dans Netlify.

## Test de l'anti-spam (facultatif)

Dans les outils du navigateur, remplir le champ caché `bot-field` puis envoyer :
la demande doit être classée en spam par Netlify et ne déclencher aucun e-mail.
