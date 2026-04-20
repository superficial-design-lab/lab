/* ── Proportional scaling for displays wider than 1512px ── */
(function () {
  var BASE = 1512;

  function applyScale() {
    var scale = window.innerWidth > BASE ? window.innerWidth / BASE : 1;
    document.documentElement.style.zoom = scale;
  }

  applyScale();
  window.addEventListener('resize', applyScale);
}());
