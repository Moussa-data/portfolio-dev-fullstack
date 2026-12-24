/* =============================================================
   Atelier Ampère — interactions
   0. Lecture de config.js (nom, téléphone, couleurs, zone, services, réalisations)
   1. Bouton mode sombre / mode clair (choix mémorisé)
   2. Barre d'appel à l'action sur téléphone
   3. Formulaire de devis : vérification des champs
      (en démonstration, rien n'est envoyé)
   ============================================================= */

document.addEventListener('DOMContentLoaded', function () {

  var SITE = window.SITE || null;

  // Sécurité : tout texte venant de la configuration est échappé avant d'être inséré.
  var echapper = function (texte) {
    return String(texte).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  // ---------- 0. Configuration ----------
  var ICONES = {
    eclair:    "<path d='M13 2 4 14h7l-1 8 9-12h-7l1-8z'/>",
    bouclier:  "<path d='M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5l-8-3z'/><path d='m8.5 12 2.5 2.5 4.5-5'/>",
    maison:    "<path d='M3 11 12 3l9 8'/><path d='M5 10v10h14V10'/><path d='M10 20v-6h4v6'/>",
    borne:     "<rect x='5' y='3' width='10' height='18' rx='2'/><path d='M8 21h4M15 8h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V9l-2-2'/><path d='m10 7-2 4h4l-2 4'/>",
    ampoule:   "<path d='M9 18h6M10 21h4'/><path d='M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z'/>",
    telephone: "<rect x='7' y='2' width='10' height='20' rx='2'/><path d='M11 18h2'/><path d='M9.5 10.5 12 8.5l2.5 2V13h-5z'/>"
  };

  // Dessins des réalisations (utilisés tant qu'il n'y a pas de vraie photo)
  var ILLUSTRATIONS = {
    tableau:
      "<rect class='ill-mur' width='320' height='200'/>" +
      "<rect class='ill-boitier' x='70' y='28' width='180' height='144' rx='10'/>" +
      "<rect class='ill-rail' x='86' y='52' width='148' height='40' rx='4'/><rect class='ill-rail' x='86' y='108' width='148' height='40' rx='4'/>" +
      "<g class='ill-module'><rect x='92' y='57' width='18' height='30' rx='2'/><rect x='114' y='57' width='18' height='30' rx='2'/><rect x='136' y='57' width='18' height='30' rx='2'/><rect x='158' y='57' width='18' height='30' rx='2'/><rect x='180' y='57' width='18' height='30' rx='2'/>" +
      "<rect x='92' y='113' width='18' height='30' rx='2'/><rect x='114' y='113' width='18' height='30' rx='2'/><rect x='136' y='113' width='18' height='30' rx='2'/><rect x='158' y='113' width='18' height='30' rx='2'/></g>" +
      "<rect class='ill-accent' x='204' y='57' width='24' height='30' rx='2'/><rect class='ill-accent' x='182' y='113' width='24' height='30' rx='2'/>",
    borne:
      "<rect class='ill-mur' width='320' height='200'/><rect class='ill-sol' y='168' width='320' height='32'/>" +
      "<rect class='ill-boitier' x='48' y='42' width='70' height='104' rx='12'/><circle class='ill-accent' cx='83' cy='74' r='12'/><rect class='ill-rail' x='66' y='102' width='34' height='8' rx='4'/>" +
      "<path class='ill-cable' d='M83 146 C 83 190, 170 196, 196 150'/>" +
      "<path class='ill-voiture' d='M176 168 v-26 c0-6 4-10 10-12 l22-30 c4-5 8-7 14-7 h98 v75 z'/><path class='ill-vitre' d='M216 106 h104 v24 h-122 z'/>" +
      "<circle class='ill-roue' cx='226' cy='168' r='18'/><circle class='ill-jante' cx='226' cy='168' r='8'/>",
    spots:
      "<rect class='ill-mur' width='320' height='200'/><rect class='ill-plafond' width='320' height='26'/>" +
      "<g class='ill-faisceau'><path d='M70 26 40 150h60z'/><path d='M160 26 130 150h60z'/><path d='M250 26 220 150h60z'/></g>" +
      "<g class='ill-accent'><ellipse cx='70' cy='26' rx='14' ry='5'/><ellipse cx='160' cy='26' rx='14' ry='5'/><ellipse cx='250' cy='26' rx='14' ry='5'/></g>" +
      "<rect class='ill-boitier' x='24' y='150' width='272' height='14' rx='3'/><rect class='ill-rail' x='24' y='164' width='272' height='36'/>" +
      "<g class='ill-module'><rect x='44' y='172' width='70' height='28'/><rect x='125' y='172' width='70' height='28'/><rect x='206' y='172' width='70' height='28'/></g>",
    prises:
      "<rect class='ill-mur' width='320' height='200'/><rect class='ill-sol' y='172' width='320' height='28'/>" +
      "<path class='ill-gaine' d='M0 40 H250 V110'/><path class='ill-gaine' d='M110 40 V110'/>" +
      "<g><rect class='ill-boitier' x='76' y='104' width='68' height='52' rx='8'/><circle class='ill-rail' cx='110' cy='130' r='17'/><circle class='ill-trou' cx='103' cy='130' r='3'/><circle class='ill-trou' cx='117' cy='130' r='3'/></g>" +
      "<g><rect class='ill-boitier' x='216' y='104' width='68' height='52' rx='8'/><rect class='ill-accent' x='238' y='114' width='24' height='32' rx='4'/></g>"
  };

  if (SITE) {
    // Couleurs
    if (SITE.couleurs) {
      var racine = document.documentElement.style;
      if (SITE.couleurs.bleu) racine.setProperty('--bleu', SITE.couleurs.bleu);
      if (SITE.couleurs.bleuFonce) racine.setProperty('--bleu-fonce', SITE.couleurs.bleuFonce);
      if (SITE.couleurs.jaune) racine.setProperty('--jaune', SITE.couleurs.jaune);
    }

    // Nom, ville, téléphone : tous les éléments marqués data-config
    document.querySelectorAll('[data-config="nom"]').forEach(function (el) { el.textContent = SITE.nom; });
    document.querySelectorAll('[data-config="ville"]').forEach(function (el) { el.textContent = SITE.ville; });
    document.querySelectorAll('[data-config="telephone"]').forEach(function (el) { el.textContent = SITE.telephone.affiche; });
    document.querySelectorAll('a[data-config-tel]').forEach(function (el) {
      el.setAttribute('href', 'tel:' + SITE.telephone.lien);
    });

    // Bandeau de démonstration
    var bandeau = document.querySelector('.bandeau-demo');
    if (bandeau && !SITE.demo) bandeau.hidden = true;

    // Services
    var listeServices = document.getElementById('listeServices');
    if (listeServices && SITE.services && SITE.services.length) {
      listeServices.innerHTML = SITE.services.map(function (s) {
        return '<li class="service">' +
          '<span class="service-icone" aria-hidden="true"><svg viewBox="0 0 24 24">' + (ICONES[s.icone] || ICONES.eclair) + '</svg></span>' +
          '<h3>' + echapper(s.titre) + '</h3>' +
          '<p>' + echapper(s.texte) + '</p>' +
          '<dl class="service-infos">' +
            '<div><dt>Délai</dt><dd>' + echapper(s.delai) + '</dd></div>' +
            '<div><dt>Tarif</dt><dd>' + echapper(s.tarif) + '</dd></div>' +
          '</dl></li>';
      }).join('');
    }

    // Communes (liste affichée + suggestions du formulaire)
    var listeCommunes = document.getElementById('listeCommunes');
    if (listeCommunes && SITE.communes && SITE.communes.length) {
      listeCommunes.innerHTML = SITE.communes.map(function (c, i) {
        return '<li' + (i === 0 ? ' class="commune-base"' : '') + '>' + echapper(c) + '</li>';
      }).join('');
      var suggestions = document.getElementById('liste-communes');
      if (suggestions) {
        suggestions.innerHTML = SITE.communes.map(function (c) { return '<option value="' + echapper(c) + '">'; }).join('');
      }
    }

    // Réalisations
    var galerie = document.getElementById('listeRealisations');
    if (galerie && SITE.realisations && SITE.realisations.length) {
      galerie.innerHTML = SITE.realisations.map(function (r) {
        var visuel = r.photo
          ? '<img src="' + echapper(r.photo) + '" alt="' + echapper(r.alt || r.titre) + '" width="640" height="400" loading="lazy" decoding="async">'
          : '<svg viewBox="0 0 320 200" role="img" aria-label="Illustration : ' + echapper(r.titre) + '">' + (ILLUSTRATIONS[r.illustration] || ILLUSTRATIONS.tableau) + '</svg>';
        var etiquette = (SITE.demo || !r.photo) ? '<span class="realisation-etiquette">Illustration · chantier fictif</span>' : '';
        return '<li class="realisation"><figure>' +
          '<div class="realisation-visuel">' + visuel + '</div>' +
          '<figcaption>' + etiquette + '<h3>' + echapper(r.titre) + '</h3>' +
          '<p class="realisation-lieu">' + echapper(r.lieu) + '</p>' +
          '<p>' + echapper(r.detail) + '</p></figcaption>' +
          '</figure></li>';
      }).join('');
    }
  }

  // ---------- 1. Thème ----------
  var boutonTheme = document.getElementById('boutonTheme');
  if (boutonTheme) {
    var majLibelle = function () {
      var sombre = document.documentElement.getAttribute('data-theme') === 'sombre';
      boutonTheme.setAttribute('aria-label', sombre ? 'Passer en mode clair' : 'Passer en mode sombre');
    };
    majLibelle();

    boutonTheme.addEventListener('click', function () {
      var nouveau = document.documentElement.getAttribute('data-theme') === 'sombre' ? 'clair' : 'sombre';
      document.documentElement.setAttribute('data-theme', nouveau);
      try { localStorage.setItem('ampere-theme', nouveau); } catch (e) { /* navigation privée : tant pis */ }
      majLibelle();
    });
  }

  // ---------- 2. Barre d'appel à l'action (téléphone) ----------
  // Elle disparaît quand le formulaire de devis est à l'écran : inutile de
  // proposer « Devis » à quelqu'un qui est déjà en train de le remplir.
  var barre = document.getElementById('barreMobile');
  var sectionDevis = document.getElementById('devis');
  if (barre && sectionDevis && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entrees) {
      barre.classList.toggle('est-masquee', entrees[0].isIntersecting);
    }, { threshold: 0.15 }).observe(sectionDevis);
  }

  // ---------- 3. Formulaire de devis ----------
  var formulaire = document.getElementById('formulaireDevis');
  if (formulaire) {
    var merci = document.getElementById('merci');
    var resume = document.getElementById('resumeErreurs');
    var aideCommune = document.getElementById('aide-commune');

    // Pour comparer « sevres » et « Sèvres » : minuscules, sans accents ni tirets
    var simplifier = function (texte) {
      return texte.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\s'’-]+/g, ' ').trim();
    };

    // Téléphone français : 10 chiffres commençant par 01 à 09, ou +33 / 0033
    var telephoneValide = function (v) {
      var chiffres = v.replace(/[\s.\-()]/g, '');
      return /^(?:\+33|0033|0)[1-9]\d{8}$/.test(chiffres);
    };

    var REGLES = {
      nom: function (v) {
        if (v === '') return 'Indiquez votre nom pour que l\'on sache qui rappeler.';
        if (v.length < 2) return 'Ce nom est trop court : écrivez au moins 2 lettres.';
        return '';
      },
      telephone: function (v) {
        if (v === '') return 'Indiquez un numéro de téléphone pour être rappelé.';
        if (/[a-zA-Z]/.test(v)) return 'Le numéro ne doit contenir que des chiffres. Exemple : 06 12 34 56 78.';
        if (!telephoneValide(v)) return 'Ce numéro semble incomplet. Il faut 10 chiffres, par exemple 06 12 34 56 78.';
        return '';
      },
      commune: function (v) {
        if (v === '') return 'Indiquez la commune où ont lieu les travaux.';
        if (!/^[A-Za-zÀ-ÖØ-öø-ÿ'’\- ]{2,60}$/.test(v)) return 'Écrivez seulement le nom de la commune, sans chiffre. Exemple : Garches.';
        return '';
      }
    };

    var verifier = function (id) {
      var champ = document.getElementById(id);
      var erreur = document.getElementById('erreur-' + id);
      var message = REGLES[id](champ.value.trim());
      champ.closest('.champ').classList.toggle('a-erreur', message !== '');
      champ.setAttribute('aria-invalid', message === '' ? 'false' : 'true');
      erreur.textContent = message;
      return message;
    };

    // Commune hors zone : ce n'est pas une erreur, juste une information.
    var majAideCommune = function () {
      var champ = document.getElementById('commune');
      var valeur = champ.value.trim();
      var defaut = 'Nous intervenons autour de ' + (SITE ? SITE.ville : 'Vaucresson') + '.';
      if (!SITE || valeur === '' || REGLES.commune(valeur) !== '') { aideCommune.textContent = defaut; return; }
      var dansZone = SITE.communes.some(function (c) { return simplifier(c) === simplifier(valeur); });
      aideCommune.textContent = dansZone
        ? valeur + ' fait partie de notre zone habituelle.'
        : valeur + ' est hors de notre zone habituelle : déplacement possible, précisé dans le devis.';
    };

    // Vérification champ par champ, quand on quitte le champ
    Object.keys(REGLES).forEach(function (id) {
      var champ = document.getElementById(id);
      champ.addEventListener('blur', function () {
        if (champ.value.trim() !== '' || champ.getAttribute('aria-invalid') === 'true') verifier(id);
        if (id === 'commune') majAideCommune();
      });
      champ.addEventListener('input', function () {
        if (champ.getAttribute('aria-invalid') === 'true') verifier(id);
      });
    });
    majAideCommune();

    formulaire.addEventListener('submit', function (e) {
      e.preventDefault();
      var erreurs = Object.keys(REGLES).map(function (id) { return { id: id, message: verifier(id) }; })
        .filter(function (r) { return r.message !== ''; });

      if (erreurs.length) {
        merci.hidden = true;
        resume.innerHTML = '<p>' + (erreurs.length === 1 ? 'Un champ est à corriger :' : erreurs.length + ' champs sont à corriger :') + '</p><ul>' +
          erreurs.map(function (r) { return '<li><a href="#' + r.id + '">' + echapper(r.message) + '</a></li>'; }).join('') + '</ul>';
        resume.hidden = false;
        document.getElementById(erreurs[0].id).focus();
        return;
      }

      resume.hidden = true;
      resume.innerHTML = '';
      var prenom = document.getElementById('nom').value.trim().split(' ')[0];
      // En démonstration, AUCUNE donnée ne quitte le navigateur.
      // Pour un vrai client : remplacer ce bloc par l'envoi réel (voir PERSONNALISER.md).
      merci.textContent = 'Merci ' + prenom + ' ! Démonstration : rien n\'a été envoyé. Sur un vrai site, votre demande partirait maintenant et vous seriez rappelé dans la journée.';
      merci.hidden = false;
      formulaire.reset();
      majAideCommune();
      merci.focus();
    });
  }
});
