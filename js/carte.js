/* ===================================================================
   Carte interactive — données + interactions
   =================================================================== */
(function () {
  'use strict';

  var DATA = {
    europe: {
      name: 'Europe',
      title: 'Le cœur historique du groupe',
      desc: 'Berceau de nos savoir-faire, l’Europe concentre nos projets de mobilité, de rénovation urbaine et de cadre de vie durable.',
      countries: 30,
      sites: 41000,
      list: ['France', 'Royaume-Uni', 'Allemagne', 'Espagne', 'Pologne', 'Suède', 'Pays-Bas', 'Italie']
    },
    afrique: {
      name: 'Afrique & Moyen-Orient',
      title: 'Grands ouvrages structurants',
      desc: 'Infrastructures de transport, énergie et bâtiment accompagnent le développement des territoires sur tout le continent et la région du Golfe.',
      countries: 18,
      sites: 9500,
      list: ['Maroc', 'Égypte', 'Sénégal', 'Côte d’Ivoire', 'Qatar', 'Émirats A. U.', 'Arabie saoudite']
    },
    ameriques: {
      name: 'Amériques',
      title: 'Du génie civil au bâtiment',
      desc: 'Du Canada au Chili, nos équipes réalisent ponts, tunnels et grands bâtiments à forte technicité.',
      countries: 12,
      sites: 12500,
      list: ['Canada', 'États-Unis', 'Mexique', 'Brésil', 'Chili', 'Pérou', 'Colombie']
    },
    asie: {
      name: 'Asie',
      title: 'Haute technicité en zone dense',
      desc: 'Métros, ponts et ouvrages complexes réalisés au cœur des grandes métropoles asiatiques.',
      countries: 15,
      sites: 8000,
      list: ['Inde', 'Singapour', 'Hong Kong', 'Corée du Sud', 'Philippines', 'Malaisie']
    },
    oceanie: {
      name: 'Océanie',
      title: 'Infrastructures durables',
      desc: 'Gestion de l’eau, mobilités et infrastructures résilientes en milieu insulaire et urbain.',
      countries: 6,
      sites: 4000,
      list: ['Australie', 'Nouvelle-Zélande', 'Nouvelle-Calédonie', 'Fidji']
    }
  };

  var panel = document.getElementById('mapPanel');
  var hotspots = document.querySelectorAll('.region-hot');
  var buttons = document.querySelectorAll('.regionbtn');

  function render(key) {
    var d = DATA[key];
    if (!d || !panel) return;

    var chips = d.list.map(function (c) { return '<li>' + c + '</li>'; }).join('');
    panel.innerHTML =
      '<span class="mappanel__region">' + d.name + '</span>' +
      '<h2 class="mappanel__title">' + d.title + '</h2>' +
      '<p class="mappanel__desc">' + d.desc + '</p>' +
      '<div class="mappanel__stats">' +
        '<div class="mappanel__stat"><b>' + d.countries + '</b><span>pays</span></div>' +
        '<div class="mappanel__stat"><b>' + d.sites.toLocaleString('fr-FR') + '</b><span>chantiers / an</span></div>' +
      '</div>' +
      '<ul class="mappanel__countries">' + chips + '</ul>';

    hotspots.forEach(function (h) { h.classList.toggle('is-active', h.getAttribute('data-region') === key); });
    buttons.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-region') === key); });
  }

  hotspots.forEach(function (h) {
    var key = h.getAttribute('data-region');
    h.addEventListener('click', function () { render(key); });
    h.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); render(key); }
    });
  });

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { render(b.getAttribute('data-region')); });
  });

  render('europe');
})();
