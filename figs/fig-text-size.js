/* ─────────────────────────────────────────────────────────────────────────
   Keep all figure text at the same rendered size as body text
   (figure titles, text.fig-title, render at TITLE_PX instead).
   SVG text scales with the viewBox, so each <text>'s font-size is set to
   bodyFontSize / (renderedWidth / viewBoxWidth) and recomputed on resize.
   Figure layouts are designed to fit text at this size down to a rendered
   width of ~700px (data-design-width on the <svg> overrides it); narrower
   than that (phones), text stops growing relative to the drawing so labels
   don't overlap, and ends up slightly smaller than body text.
   Include once at the end of index.html:
       <script src="figs/fig-text-size.js"></script>
   ───────────────────────────────────────────────────────────────────────── */
(function () {
  var TITLE_PX = 14;
  function fit() {
    var bodyPx = parseFloat(getComputedStyle(document.body).fontSize) || 17;
    document.querySelectorAll('.fig-wrap svg[viewBox]').forEach(function (svg) {
      var vbW = svg.viewBox.baseVal && svg.viewBox.baseVal.width;
      var w = svg.getBoundingClientRect().width;
      if (!vbW || !w) return;
      var designW = parseFloat(svg.getAttribute('data-design-width')) || 700;
      var scale = vbW / Math.max(w, designW);
      svg.querySelectorAll('text').forEach(function (t) {
        var px = t.classList.contains('fig-title') ? TITLE_PX : bodyPx;
        t.style.fontSize = (px * scale) + 'px';
      });
    });
    // let figures re-fit boxes etc. around the resized text
    document.dispatchEvent(new Event('fig:textfit'));
  }
  fit();
  window.addEventListener('load', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  if (window.ResizeObserver) {
    var ro = new ResizeObserver(fit);
    document.querySelectorAll('.fig-wrap svg[viewBox]').forEach(function (s) { ro.observe(s); });
  } else {
    window.addEventListener('resize', fit);
  }
})();
