/* ===================================================================
   Interactive map (EN) — data + interactions
   =================================================================== */
(function () {
  'use strict';

  var DATA = {
    europe: {
      name: 'Europe',
      title: 'The group’s historic heart',
      desc: 'Birthplace of our know-how, Europe concentrates our mobility, urban renewal and sustainable quality-of-life projects.',
      countries: 30, sites: 41000,
      list: ['France', 'United Kingdom', 'Germany', 'Spain', 'Poland', 'Sweden', 'Netherlands', 'Italy']
    },
    afrique: {
      name: 'Africa & Middle East',
      title: 'Major structuring works',
      desc: 'Transport, energy and building infrastructure supporting the development of territories across the continent and the Gulf region.',
      countries: 18, sites: 9500,
      list: ['Morocco', 'Egypt', 'Senegal', 'Ivory Coast', 'Qatar', 'U.A.E.', 'Saudi Arabia']
    },
    ameriques: {
      name: 'Americas',
      title: 'From civil engineering to building',
      desc: 'From Canada to Chile, our teams deliver bridges, tunnels and highly technical buildings.',
      countries: 12, sites: 12500,
      list: ['Canada', 'United States', 'Mexico', 'Brazil', 'Chile', 'Peru', 'Colombia']
    },
    asie: {
      name: 'Asia',
      title: 'High technicality in dense areas',
      desc: 'Metros, bridges and complex structures delivered in the heart of major Asian metropolises.',
      countries: 15, sites: 8000,
      list: ['India', 'Singapore', 'Hong Kong', 'South Korea', 'Philippines', 'Malaysia']
    },
    oceanie: {
      name: 'Oceania',
      title: 'Sustainable infrastructure',
      desc: 'Water management, mobility and resilient infrastructure in island and urban settings.',
      countries: 6, sites: 4000,
      list: ['Australia', 'New Zealand', 'New Caledonia', 'Fiji']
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
        '<div class="mappanel__stat"><b>' + d.countries + '</b><span>countries</span></div>' +
        '<div class="mappanel__stat"><b>' + d.sites.toLocaleString('en-US') + '</b><span>worksites / year</span></div>' +
      '</div>' +
      '<ul class="mappanel__countries">' + chips + '</ul>';
    hotspots.forEach(function (h) { h.classList.toggle('is-active', h.getAttribute('data-region') === key); });
    buttons.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-region') === key); });
  }

  hotspots.forEach(function (h) {
    var key = h.getAttribute('data-region');
    h.addEventListener('click', function () { render(key); });
    h.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); render(key); } });
  });
  buttons.forEach(function (b) { b.addEventListener('click', function () { render(b.getAttribute('data-region')); }); });

  render('europe');
})();
