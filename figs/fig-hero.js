/* ─────────────────────────────────────────────────────────────────────────
   Figure: hero — animated spike visualization + attention-sink matrix
   Self-contained module: all CSS, markup, and animation code for
   <figure id="fig-hero">. index.html includes it with
       <script src="figs/fig-hero.js"></script>
   and the figure is injected synchronously in place of that script tag.
   To edit the figure, edit the `css` / `html` blocks or the animation
   code below — no other file needs to change.
   ───────────────────────────────────────────────────────────────────────── */
(function () {

const css = `
/* ── Spike visualization ─────────────────────────────── */
.spike-viz {
  margin: 48px auto 0;
  max-width: 100%;
  animation: fadeup .8s .4s ease both;
}
.spike-canvas-wrap {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 24px 20px 16px;
  position: relative;
}
.spike-label {
  font-family: var(--mono);
  font-size: 14px;
  color: var(--muted);
  letter-spacing: .03em;
  text-transform: uppercase;
  margin-bottom: 10px;
}
canvas#spikeViz {
  width: 100%; height: auto; aspect-ratio: 560 / 240; display: block;
}
.spike-legend {
  display: flex; gap: 20px; margin-top: 10px;
  font-family: var(--serif); font-size: 17px; color: var(--muted);
}
.spike-legend span::before {
  content: '■';
  margin-right: 5px;
}
.spike-legend .l-spike::before  { color: var(--accent); }
.spike-legend .l-sink::before   { color: var(--accent2); }
.spike-legend .l-normal::before { color: rgba(42,45,58,.35); }
[data-theme="dark"] .spike-legend .l-normal::before { color: rgba(255,255,255,.2); }

/* ── Layout ──────────────────────────────────────────── */
#fig-hero > div { padding: 20px 30px; }
#fig-hero > div > div:first-child {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: stretch;
}
/* Each column: label on top, graphic pinned to the bottom so the
   spike bars' baseline lines up with the bottom of the attention matrix. */
#fig-hero .spike-viz,
#fig-hero .spike-viz + div,
#fig-hero .spike-canvas-wrap {
  display: flex;
  flex-direction: column;
}
#fig-hero .spike-canvas-wrap { flex: 1; }
#fig-hero canvas#spikeViz,
#fig-hero .spike-viz + div svg { margin-top: auto; }
#fig-hero .spike-viz {
  flex: 560 1 0;
  min-width: 300px;
  margin: 0;
  max-width: none;
}
#fig-hero .spike-canvas-wrap {
  background: transparent;
  border: none;
  padding: 0;
}
#fig-hero .spike-viz + div {
  flex: 312 1 0;
  min-width: 210px;
}
#fig-hero .spike-viz + div .spike-label { white-space: normal; }
/* at the fixed desktop width the right title fits on one line exactly */
@media (min-width: 1000px) { #fig-hero .spike-label { white-space: nowrap; } }
#fig-hero svg {
  width: 100%;
  height: auto;
  display: block;
}
#fig-hero .spike-legend {
  justify-content: center;
  flex-wrap: wrap;
  column-gap: 20px;
  row-gap: 4px;
  margin-top: 16px;
}
#fig-hero .spike-legend span { white-space: nowrap; }
`;

const html = `
    <figure id="fig-hero" class="fig-wrap fade-in">
      <div>
        <div>
          <div class="spike-viz">
            <div class="spike-canvas-wrap">
              <div class="spike-label">Hidden activation magnitudes across token positions</div>
              <canvas id="spikeViz"></canvas>
            </div>
          </div>
          <div>
            <div class="spike-label">Attention sinks across query tokens</div>
            <svg viewBox="135 142 250 192" data-design-width="210" role="img" aria-label="Attention matrix — the sink column receives strong attention from all queries">
              <g font-size="13" font-style="italic" fill="var(--text)" text-anchor="middle">
            <text x="213" y="160">k₁</text><text x="239" y="160">k₂</text><text x="291" y="160">⋯</text><text x="343" y="160">kₙ</text>
            <text x="185" y="188">q₁</text><text x="185" y="214">q₂</text><text x="185" y="266">⋮</text><text x="185" y="318">qₙ</text>
          </g>
          <defs>
            <filter id="cellGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="0" stdDeviation="5" flood-color="#5ba3d4" flood-opacity="0.6"/>
            </filter>
          </defs>
          <g id="attnMatrix" fill="var(--accent2)" filter="url(#cellGlow)">
            <rect x="200" y="170" width="24" height="24"/><rect x="226" y="170" width="24" height="24" fill-opacity=".12"/><rect x="252" y="170" width="24" height="24" fill-opacity=".25"/><rect x="278" y="170" width="24" height="24" fill-opacity=".12"/><rect x="304" y="170" width="24" height="24" fill-opacity=".18"/><rect x="330" y="170" width="24" height="24" fill-opacity=".06"/>
            <rect x="200" y="196" width="24" height="24" fill-opacity=".85"/><rect x="226" y="196" width="24" height="24" fill-opacity=".35"/><rect x="252" y="196" width="24" height="24" fill-opacity=".12"/><rect x="278" y="196" width="24" height="24" fill-opacity=".18"/><rect x="304" y="196" width="24" height="24" fill-opacity=".06"/><rect x="330" y="196" width="24" height="24" fill-opacity=".25"/>
            <rect x="200" y="222" width="24" height="24"/><rect x="226" y="222" width="24" height="24" fill-opacity=".12"/><rect x="252" y="222" width="24" height="24" fill-opacity=".18"/><rect x="278" y="222" width="24" height="24" fill-opacity=".35"/><rect x="304" y="222" width="24" height="24" fill-opacity=".12"/><rect x="330" y="222" width="24" height="24" fill-opacity=".06"/>
            <rect x="200" y="248" width="24" height="24" fill-opacity=".72"/><rect x="226" y="248" width="24" height="24" fill-opacity=".18"/><rect x="252" y="248" width="24" height="24" fill-opacity=".06"/><rect x="278" y="248" width="24" height="24" fill-opacity=".12"/><rect x="304" y="248" width="24" height="24" fill-opacity=".35"/><rect x="330" y="248" width="24" height="24" fill-opacity=".18"/>
            <rect x="200" y="274" width="24" height="24" fill-opacity=".85"/><rect x="226" y="274" width="24" height="24" fill-opacity=".06"/><rect x="252" y="274" width="24" height="24" fill-opacity=".25"/><rect x="278" y="274" width="24" height="24" fill-opacity=".12"/><rect x="304" y="274" width="24" height="24" fill-opacity=".18"/><rect x="330" y="274" width="24" height="24" fill-opacity=".12"/>
            <rect x="200" y="300" width="24" height="24"/><rect x="226" y="300" width="24" height="24" fill-opacity=".18"/><rect x="252" y="300" width="24" height="24" fill-opacity=".12"/><rect x="278" y="300" width="24" height="24" fill-opacity=".06"/><rect x="304" y="300" width="24" height="24" fill-opacity=".25"/><rect x="330" y="300" width="24" height="24" fill-opacity=".35"/>
          </g>
            </svg>
          </div>
        </div>
        <div class="spike-legend">
          <span class="l-spike">Spike (massive activation)</span>
          <span class="l-sink">Sink (attention drain)</span>
          <span class="l-normal">Normal</span>
        </div>
      </div>
    </figure>
`;

document.currentScript.insertAdjacentHTML('beforebegin', '<style>' + css + '</style>' + html);

/* Spike visualization canvas */
(function() {
  const canvas = document.getElementById('spikeViz');
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const MATRIX_BOTTOM = 324;   // bottom edge of the last matrix row (svg user units)
  let baselineFrac = 0.96;     // fallback when the two panels are stacked
  function resize() {
    const w = canvas.offsetWidth;
    canvas.width  = w * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    // Canvas and matrix svg are both pinned to the bottom of equal-height
    // columns, so align the bars' baseline with the matrix's bottom edge.
    const svg = document.querySelector('#fig-hero .spike-viz + div svg');
    const leftCol = canvas.closest('.spike-viz');
    if (svg && leftCol && Math.abs(leftCol.offsetTop - svg.parentElement.offsetTop) < 2) {
      const vb = svg.viewBox.baseVal;
      const gapPx = (vb.y + vb.height - MATRIX_BOTTOM) / vb.height * svg.getBoundingClientRect().height;
      const ch = canvas.offsetHeight;
      baselineFrac = ch > 0 ? Math.max(0.5, Math.min(1, (ch - gapPx) / ch)) : 0.96;
    } else {
      baselineFrac = 0.96;
    }
    draw();
  }
  function draw(t) {
    t = t || 0;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const N = 80; // token count
    const spikeMag  = { 1: .80, 12: .44, 43: .72 };  // BOS + early delimiter + weaker late spike
    const spikeIdx  = Object.keys(spikeMag).map(Number);
    const sinkIdx   = [1, 12];   // sinks form on the two strong spike positions
    const baseline  = baselineFrac * H;  // aligned with the attention matrix's bottom edge
    const barW = W / N;
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';

    for (let i = 0; i < N; i++) {
      const isSpike = spikeIdx.includes(i);
      const x = i * barW + barW * .1;
      const w = barW * .8;

      if (isSpike) {
        // tall spike bar, breathing gently
        const h = H * (spikeMag[i] + .03 + .02 * Math.sin(t * .002 + i * 2.1));
        const grad = ctx.createLinearGradient(0, baseline - h, 0, baseline);
        grad.addColorStop(0, 'rgba(232,146,74,1)');
        grad.addColorStop(1, 'rgba(232,146,74,0.2)');
        ctx.fillStyle = grad;
        ctx.fillRect(x, baseline - h, w, h);

        // glow, pulsing
        ctx.shadowColor = 'rgba(232,146,74,.6)';
        ctx.shadowBlur  = (8 + 2 * Math.sin(t * .002 + i)) * dpr;
        ctx.fillRect(x, baseline - h, w, h);
        ctx.shadowBlur = 0;
      } else {
        // normal bar with slow shimmering noise
        const h = H * (.055 + Math.abs(Math.sin(i * 1.7)) * .08 + .015 * Math.sin(t * .0015 + i * 1.3));
        const alpha = .15 + Math.abs(Math.sin(i * 3.1)) * .08 + .04 * Math.sin(t * .001 + i * 2.7);
        // light grey on the dark theme; darker grey (text colour) on the light theme
        ctx.fillStyle = dark ? `rgba(214,218,234,${alpha})` : `rgba(42,45,58,${alpha + .1})`;
        ctx.fillRect(x, baseline - h, w, h);
      }
    }

    // sink attention arc on spike positions, pulsing
    sinkIdx.forEach(idx => {
      const cx = (idx + .5) * barW;
      const arcGrad = ctx.createRadialGradient(cx, baseline, 0, cx, baseline, H * .7);
      const a = .15 + .05 * Math.sin(t * .0013 + idx);
      arcGrad.addColorStop(0, `rgba(91,163,212,${a})`);
      arcGrad.addColorStop(1, 'rgba(91,163,212,0)');
      ctx.fillStyle = arcGrad;
      ctx.beginPath();
      ctx.arc(cx, baseline, H * .7, Math.PI, 0);
      ctx.fill();
    });

    // baseline line
    ctx.strokeStyle = dark ? 'rgba(255,255,255,.06)' : 'rgba(42,45,58,.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, baseline); ctx.lineTo(W, baseline);
    ctx.stroke();
  }

  /* Attention matrix shimmer — same clock as the spike canvas */
  const attnCells = Array.from(document.querySelectorAll('#attnMatrix rect'));
  const attnBase  = attnCells.map(r => parseFloat(r.getAttribute('fill-opacity') || '1'));
  const attnGlow  = document.querySelector('#cellGlow feDropShadow');
  function drawAttn(t) {
    attnCells.forEach((r, i) => {
      const base = attnBase[i];
      const amp  = base > .7 ? .10 : .05;   // sink column pulses more
      const v = base + amp * Math.sin(t * .0012 + i * 1.7);
      r.setAttribute('fill-opacity', Math.max(.03, Math.min(1, v)).toFixed(3));
    });
    // glow pulse, mirroring the spike bars' shadowBlur pulse
    if (attnGlow) attnGlow.setAttribute('flood-opacity', (.5 + .18 * Math.sin(t * .002)).toFixed(3));
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function loop(t) {
    draw(t);
    drawAttn(t);
    requestAnimationFrame(loop);
  }
  window.addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(document.getElementById('fig-hero'));
  // redraw immediately on light/dark toggle (matters when the animation loop is off)
  new MutationObserver(function () { draw(performance.now()); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  resize();
  if (!reducedMotion) requestAnimationFrame(loop);
})();

})();
