/* ─────────────────────────────────────────────────────────────────────────
   Figure: "From spike to fixed token." (Finding 02)
   Self-contained module: all CSS and markup for <figure id="fig-rmsnorm">.
   index.html includes it with
       <script src="figs/fig-rmsnorm.js"></script>
   and the figure is injected synchronously in place of that script tag.
   To edit the figure, edit the `css` / `html` blocks below.
   ───────────────────────────────────────────────────────────────────────── */
(function () {

const css = `
#fig-rmsnorm { margin-top: 16px; }
#fig-rmsnorm > div { padding: 20px 16px; }
#fig-rmsnorm svg {
  width: 100%;
  height: auto;
  display: block;
}
`;

const html = `
        <figure id="fig-rmsnorm" class="fig-wrap">
          <div>
            <svg viewBox="0 0 780 480" role="img" aria-label="RMSNorm normalizes the massive magnitude away, turning the spike token into a fixed sparse vector">
              <defs>
                <marker id="f5m" viewBox="0 0 8 8" markerWidth="7" markerHeight="7" refX="6" refY="4" orient="auto"><path d="M0,0.5 L7,4 L0,7.5 Z" fill="var(--text)"/></marker>
              </defs>
              <text x="30" y="38" class="fig-title" font-size="13" fill="var(--accent3)">RMSNorm turns a spike token into a fixed token</text>
              <text x="190" y="76" text-anchor="middle" font-size="12.5" fill="var(--text)">Token with massive activation<tspan x="190" dy="22">(pre-RMSNorm)</tspan></text>
              <line x1="90" y1="150" x2="90" y2="290" stroke="var(--muted)"/>
              <line x1="90" y1="290" x2="300" y2="290" stroke="var(--muted)"/>
              <g font-size="9.5" fill="var(--muted)" text-anchor="end">
                <text x="84" y="163">10³</text><text x="84" y="221">10¹</text><text x="84" y="281">10⁻¹</text>
              </g>
              <text x="18" y="220" font-size="10.5" fill="var(--muted)" text-anchor="middle" transform="rotate(-90 18 220)">magnitude</text>
              <rect x="100" y="158" width="14" height="132" fill="var(--accent)"/>
              <g fill="none" stroke="var(--muted)" stroke-opacity="0.7">
                <rect x="122" y="256" width="14" height="34"/><rect x="144" y="268" width="14" height="22"/><rect x="166" y="246" width="14" height="44"/><rect x="188" y="262" width="14" height="28"/><rect x="210" y="274" width="14" height="16"/><rect x="262" y="264" width="14" height="26"/>
              </g>
              <text x="243" y="285" text-anchor="middle" font-size="13" fill="var(--muted)">⋯</text>
              <text x="195" y="316" text-anchor="middle" font-size="10.5" fill="var(--muted)">Feature dimension</text>
              <line x1="306" y1="215" x2="333" y2="215" stroke="var(--text)" marker-end="url(#f5m)"/>
              <rect id="rms-box" x="340" y="193" width="120" height="44" rx="6" fill="var(--bg)" stroke="var(--accent3)"/>
              <text id="rms-box-label" x="400" y="221" text-anchor="middle" font-size="12.5" fill="var(--text)">RMSNorm</text>
              <line x1="464" y1="215" x2="497" y2="215" stroke="var(--text)" marker-end="url(#f5m)"/>
              <line x1="400" y1="237" x2="400" y2="330" stroke="var(--text)" marker-end="url(#f5m)"/>
              <rect id="rms-note-box" x="266.5" y="336" width="267" height="62" rx="6" fill="var(--bg)" stroke="var(--accent3)"/>
              <text id="rms-note" x="400" y="361" text-anchor="middle" font-size="10.5" fill="var(--text)">Magnitude is normalized away;<tspan x="400" dy="22">direction becomes nearly fixed.</tspan></text>
              <line x1="400" y1="398" x2="400" y2="418" stroke="var(--text)" marker-end="url(#f5m)"/>
              <text x="400" y="438" text-anchor="middle" font-size="10.5" fill="var(--muted)">fixed token</text>
              <g stroke="var(--accent3)" fill="none">
                <rect x="306" y="448" width="16" height="16"/><rect x="322" y="448" width="16" height="16"/><rect x="354" y="448" width="16" height="16"/><rect x="370" y="448" width="16" height="16"/><rect x="386" y="448" width="16" height="16"/><rect x="402" y="448" width="16" height="16"/><rect x="452" y="448" width="16" height="16"/><rect x="468" y="448" width="16" height="16"/>
              </g>
              <g stroke="var(--accent3)" fill="var(--accent3)" fill-opacity="0.5">
                <rect x="290" y="448" width="16" height="16"/><rect x="338" y="448" width="16" height="16"/>
              </g>
              <text x="436" y="461" text-anchor="middle" font-size="13" fill="var(--muted)">⋯</text>
              <text x="630" y="76" text-anchor="middle" font-size="12.5" fill="var(--text)">Sparse vector<tspan x="630" dy="22">(post-RMSNorm)</tspan></text>
              <line x1="530" y1="290" x2="730" y2="290" stroke="var(--muted)"/>
              <rect x="540" y="210" width="14" height="80" fill="var(--accent3)"/>
              <rect x="570" y="276" width="14" height="14" fill="none" stroke="var(--muted)" stroke-opacity="0.7"/>
              <rect x="600" y="252" width="14" height="38" fill="var(--accent3)" fill-opacity="0.8"/>
              <text x="655" y="285" text-anchor="middle" font-size="13" fill="var(--muted)">⋯</text>
              <text x="630" y="316" text-anchor="middle" font-size="10.5" fill="var(--muted)">Feature dimension</text>
            </svg>
          </div>
          <figcaption><strong>From spike to fixed token.</strong> The massive-activation token (left, log scale) passes through RMSNorm: the magnitude is normalized away and the direction becomes nearly fixed, yielding a sparse near-constant vector (right).</figcaption>
        </figure>
`;

document.currentScript.insertAdjacentHTML('beforebegin', '<style>' + css + '</style>' + html);

/* Give the "Magnitude is normalized away…" box the same left/right padding
   as the RMSNorm box. Re-run whenever fig-text-size.js resizes the text. */
function fitNoteBox() {
  var box = document.getElementById('rms-box'), label = document.getElementById('rms-box-label');
  var note = document.getElementById('rms-note-box'), text = document.getElementById('rms-note');
  if (!box || !label || !note || !text) return;
  var pad = (box.width.baseVal.value - label.getComputedTextLength()) / 2;
  var w = 0;
  text.querySelectorAll('tspan').forEach(function (t) { w = Math.max(w, t.getComputedTextLength()); });
  // first line is the text node before the tspan
  var probe = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  probe.setAttribute('style', text.getAttribute('style') || '');
  probe.textContent = text.firstChild.textContent;
  text.parentNode.appendChild(probe);
  w = Math.max(w, probe.getComputedTextLength());
  probe.remove();
  if (!(w > 0) || !(pad > 0)) return;
  var bw = w + 2 * pad, cx = 400;
  note.setAttribute('x', (cx - bw / 2).toFixed(1));
  note.setAttribute('width', bw.toFixed(1));
}
document.addEventListener('fig:textfit', fitNoteBox);

})();
