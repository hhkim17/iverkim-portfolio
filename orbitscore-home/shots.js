/* Orbit Score: show the WHITE-theme screenshot (name-light.jpg) when the page is light, the BLACK one (name.jpg) when it is dark.
   The build adds data-light to an <img> only when its -light file exists. The page is "light" when its --ink colour is dark. */
(function () {
  var root = document.documentElement;
  function isLight() {
    var v = getComputedStyle(root).getPropertyValue('--ink').trim(), m, r, g, b;
    if ((m = v.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i))) {
      var h = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1];
      r = parseInt(h.slice(0, 2), 16); g = parseInt(h.slice(2, 4), 16); b = parseInt(h.slice(4, 6), 16);
    } else if ((m = v.match(/(\d+)\D+(\d+)\D+(\d+)/))) { r = +m[1]; g = +m[2]; b = +m[3]; }
    else return !matchMedia('(prefers-color-scheme: dark)').matches;
    return (0.299 * r + 0.587 * g + 0.114 * b) < 128;
  }
  function apply() {
    var light = isLight();
    document.querySelectorAll('img[data-light]').forEach(function (im) {
      if (!im.dataset.dark) im.dataset.dark = im.getAttribute('src');
      var want = light ? im.dataset.light : im.dataset.dark;
      if (im.getAttribute('src') !== want) im.setAttribute('src', want);
    });
  }
  apply();
  new MutationObserver(apply).observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-view', 'class', 'style'] });
  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', apply); } catch (e) {}
  document.addEventListener('DOMContentLoaded', apply);
})();
