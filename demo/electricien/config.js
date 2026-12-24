/* =============================================================
   Atelier Ampère — FICHIER DE CONFIGURATION
   -------------------------------------------------------------
   Pour adapter ce site à un vrai artisan, tout se change ICI :
   nom, coordonnées, couleurs, zone, services, tarifs, réalisations.
   Le reste du code (index.html, style.css, app.js) n'a pas besoin
   d'être modifié. Voir PERSONNALISER.md pour le pas-à-pas.
   ============================================================= */

window.SITE = {

  /* true = site de démonstration : bandeau « entreprise fictive »,
     formulaire qui n'envoie rien, réalisations marquées « fictif ».
     Pour un vrai client : passer à false ET suivre PERSONNALISER.md. */
  demo: true,

  /* ---------- Identité ---------- */
  nom: 'Atelier Ampère',
  ville: 'Vaucresson',

  /* ---------- Coordonnées ---------- */
  telephone: {
    affiche: '01 00 00 00 00',   // tel qu'on le lit
    lien: '+33100000000'         // format international, sans espace
  },

  /* ---------- Couleurs (facultatif) ----------
     Laisser null pour garder le bleu et le jaune d'origine.
     Exemple : { bleu: '#0F766E', bleuFonce: '#0B5952', jaune: '#F59E0B' } */
  couleurs: null,

  /* ---------- Zone d'intervention ----------
     La première commune est la base (mise en avant). */
  communes: [
    'Vaucresson', 'Garches', 'Marnes-la-Coquette', 'Saint-Cloud', "Ville-d'Avray",
    'Sèvres', 'Chaville', 'Rueil-Malmaison', 'Suresnes', 'Boulogne-Billancourt',
    'Le Chesnay-Rocquencourt', 'Versailles', 'La Celle-Saint-Cloud', 'Bougival'
  ],

  /* ---------- Services et tarifs ----------
     icone : eclair, bouclier, maison, borne, ampoule, telephone */
  services: [
    { icone: 'eclair',    titre: 'Dépannage',         delai: 'sous 24 h en semaine',     tarif: 'dès 69 € TTC',
      texte: "Plus de courant, disjoncteur qui saute, prise qui chauffe : on trouve la cause et on répare, sans vous vendre ce dont vous n'avez pas besoin." },
    { icone: 'bouclier',  titre: 'Mise aux normes',   delai: 'travaux en 1 à 3 jours',   tarif: 'tableau neuf dès 890 € TTC',
      texte: 'Tableau vétuste, pas de différentiel, prises sans terre : on remet votre installation en conformité avec la norme NF C 15-100.' },
    { icone: 'maison',    titre: 'Rénovation',        delai: 'planning fixé au devis',   tarif: 'sur devis après visite',
      texte: 'Appartement ou maison à refaire : plan des circuits, prises, éclairage et tableau, en lien avec vos autres artisans pour tenir le planning.' },
    { icone: 'borne',     titre: 'Borne de recharge', delai: 'pose en une demi-journée', tarif: 'borne 7 kW dès 1 290 € TTC',
      texte: "Borne pour voiture électrique en maison ou en copropriété, avec la qualification qui ouvre droit aux aides et au crédit d'impôt." },
    { icone: 'ampoule',   titre: 'Éclairage',         delai: 'sous une semaine',         tarif: 'point lumineux dès 95 € TTC',
      texte: 'Spots encastrés, rubans LED, éclairage extérieur et détecteurs : un éclairage qui consomme moins et met vos pièces en valeur.' },
    { icone: 'telephone', titre: 'Domotique',         delai: 'pose en 1 à 2 jours',      tarif: 'sur devis après visite',
      texte: 'Volets, chauffage et lumières pilotés depuis votre téléphone, avec du matériel ouvert et sans abonnement imposé.' }
  ],

  /* ---------- Exemples de réalisations ----------
     En démo : illustrations dessinées (illustration : tableau, borne,
     spots, prises). Pour un vrai client : ajouter  photo: 'images/xxx.webp'
     et  alt: 'description de la photo'  — la photo remplace le dessin. */
  realisations: [
    { illustration: 'tableau', titre: 'Remplacement de tableau',   lieu: 'Pavillon, Garches',
      detail: 'Ancien tableau à fusibles remplacé par un tableau neuf avec différentiels. 1 jour de travaux.' },
    { illustration: 'borne',   titre: 'Borne de recharge 7 kW',    lieu: 'Maison, Vaucresson',
      detail: 'Borne murale dans le garage, ligne dédiée depuis le tableau. Posée en une matinée.' },
    { illustration: 'spots',   titre: 'Éclairage de cuisine',      lieu: 'Appartement, Saint-Cloud',
      detail: 'Huit spots LED encastrés et un ruban sous les meubles hauts, sur deux circuits.' },
    { illustration: 'prises',  titre: 'Rénovation complète',       lieu: 'Trois pièces, Sèvres',
      detail: 'Circuits refaits, prises avec terre partout, tableau neuf et attestation de conformité.' }
  ]
};
