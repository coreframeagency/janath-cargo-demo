/* Philippines route is English only. The language switch is hidden by CSS on that route; this keeps the page in
   English while the route is Philippines and puts the visitor's language back when they return to Sri Lanka.
   It only clicks the existing language toggle, so site.js is untouched. */
(function () {
  var root = document.documentElement, restore = false;
  function toggle() { return document.querySelector('[data-lang-toggle]'); }
  function sync() {
    var t = toggle(); if (!t) return;
    var ph = root.dataset.route === 'ph';
    if (ph && root.lang === 'si') { restore = true; t.click(); }
    else if (!ph && restore) { restore = false; if (root.lang !== 'si') t.click(); }
  }
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-route', 'lang'] });
  sync();
})();
