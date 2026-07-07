/* ===================================================================
   Actualités — filtrage par catégorie
   =================================================================== */
(function () {
  'use strict';

  var bar = document.getElementById('filterBar');
  if (!bar) return;

  var buttons = bar.querySelectorAll('.regionbtn');
  var posts = document.querySelectorAll('#newsGrid .post');
  var feature = document.querySelector('.news-feature');

  function applyFilter(cat) {
    posts.forEach(function (p) {
      var match = cat === 'all' || p.getAttribute('data-cat') === cat;
      p.style.display = match ? '' : 'none';
    });
    if (feature) {
      var fmatch = cat === 'all' || feature.getAttribute('data-cat') === cat;
      feature.style.display = fmatch ? '' : 'none';
    }
    buttons.forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-cat') === cat);
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { applyFilter(b.getAttribute('data-cat')); });
  });
})();
