/* ─────────────────────────────────────────────────────────────────────────
   Figure: "Rise–plateau–fall across depth." (Finding 01)
   Self-contained module: all CSS and markup for <figure id="fig-ffn-lifecycle">.
   index.html includes it with
       <script src="figs/fig-ffn-lifecycle.js"></script>
   and the figure is injected synchronously in place of that script tag.
   To edit the figure, edit the `css` / `html` blocks below.
   ───────────────────────────────────────────────────────────────────────── */
(function () {

const css = `
#fig-ffn-lifecycle { margin-top: 16px; }
#fig-ffn-lifecycle > div { padding: 20px 16px; }
#fig-ffn-lifecycle svg {
  width: 100%;
  height: auto;
  display: block;
}
`;

const html = `
        <figure id="fig-ffn-lifecycle" class="fig-wrap">
          <div>
            <svg viewBox="0 0 920 560" role="img" aria-label="Per-layer token activations showing the spike's rise–plateau–fall, and the early-FFN positive / later-FFN negative outputs">
              <defs>
                <marker id="f4m" viewBox="0 0 8 8" markerWidth="7" markerHeight="7" refX="6" refY="4" orient="auto"><path d="M0,0.5 L7,4 L0,7.5 Z" fill="var(--muted)"/></marker>
              </defs>
              <text x="30" y="50" class="fig-title" font-size="13" fill="var(--accent)">FFN blocks create and cancel massive activations</text>
              <text x="258" y="95" text-anchor="middle" font-size="13" fill="var(--text)">Token activations across positions</text>
              <rect x="120" y="119" width="12" height="12" fill="var(--accent)"/>
              <text x="140" y="130" font-size="13" fill="var(--muted)">spike token</text>
              <rect x="270" y="119" width="12" height="12" fill="none" stroke="var(--muted)"/>
              <text x="290" y="130" font-size="13" fill="var(--muted)">other tokens</text>
              <text x="4" y="168" font-size="13" fill="var(--muted)">Depth</text>
              <line x1="10" y1="178" x2="10" y2="487" stroke="var(--muted)" marker-end="url(#f4m)"/>
              <g font-size="13" fill="var(--text)" text-anchor="start">
                <text x="28" y="200">Layer 0</text><text x="28" y="260">Layer 1</text><text x="28" y="320">Layer 2</text><text x="28" y="420">Layer L-2</text><text x="28" y="480">Layer L-1</text>
              </g>
              <g stroke="var(--border)">
                <line x1="120" y1="200" x2="394" y2="200"/><line x1="120" y1="260" x2="394" y2="260"/><line x1="120" y1="320" x2="394" y2="320"/><line x1="120" y1="420" x2="394" y2="420"/><line x1="120" y1="480" x2="394" y2="480"/>
              </g>
              <g fill="var(--accent)">
                <rect x="128" y="192" width="10" height="8"/><rect x="128" y="214" width="10" height="46"/><rect x="128" y="274" width="10" height="46"/><rect x="128" y="398" width="10" height="22"/><rect x="128" y="463" width="10" height="17"/>
              </g>
              <g fill="none" stroke="var(--muted)" stroke-opacity="0.6">
                <rect x="154" y="192" width="10" height="8"/><rect x="182" y="192" width="10" height="8"/><rect x="210" y="192" width="10" height="8"/><rect x="238" y="192" width="10" height="8"/><rect x="266" y="192" width="10" height="8"/><rect x="294" y="192" width="10" height="8"/><rect x="322" y="192" width="10" height="8"/><rect x="350" y="192" width="10" height="8"/><rect x="378" y="192" width="10" height="8"/>
                <rect x="154" y="252" width="10" height="8"/><rect x="182" y="252" width="10" height="8"/><rect x="210" y="252" width="10" height="8"/><rect x="238" y="252" width="10" height="8"/><rect x="266" y="252" width="10" height="8"/><rect x="294" y="252" width="10" height="8"/><rect x="322" y="252" width="10" height="8"/><rect x="350" y="252" width="10" height="8"/><rect x="378" y="252" width="10" height="8"/>
                <rect x="154" y="312" width="10" height="8"/><rect x="182" y="312" width="10" height="8"/><rect x="210" y="312" width="10" height="8"/><rect x="238" y="312" width="10" height="8"/><rect x="266" y="312" width="10" height="8"/><rect x="294" y="312" width="10" height="8"/><rect x="322" y="312" width="10" height="8"/><rect x="350" y="312" width="10" height="8"/><rect x="378" y="312" width="10" height="8"/>
                <rect x="154" y="412" width="10" height="8"/><rect x="182" y="412" width="10" height="8"/><rect x="210" y="412" width="10" height="8"/><rect x="238" y="412" width="10" height="8"/><rect x="266" y="412" width="10" height="8"/><rect x="294" y="412" width="10" height="8"/><rect x="322" y="412" width="10" height="8"/><rect x="350" y="412" width="10" height="8"/><rect x="378" y="412" width="10" height="8"/>
                <rect x="154" y="472" width="10" height="8"/><rect x="182" y="472" width="10" height="8"/><rect x="210" y="472" width="10" height="8"/><rect x="238" y="472" width="10" height="8"/><rect x="266" y="472" width="10" height="8"/><rect x="294" y="472" width="10" height="8"/><rect x="322" y="472" width="10" height="8"/><rect x="350" y="472" width="10" height="8"/><rect x="378" y="472" width="10" height="8"/>
              </g>
              <text x="133" y="368" text-anchor="middle" font-size="13" fill="var(--muted)">⋮</text>
              <g font-size="13" fill="var(--muted)" text-anchor="middle">
                <text x="133" y="506">1</text><text x="159" y="506">2</text><text x="187" y="506">3</text><text x="215" y="506">4</text><text x="313" y="506">⋯</text><text x="383" y="506">N</text>
                <text x="258" y="540" font-size="13">Token position</text>
              </g>
              <text x="670" y="95" text-anchor="middle" font-size="13" fill="var(--text)">FFN output of spike token</text>
              <line x1="785" y1="130" x2="785" y2="480" stroke="var(--muted)"/>
              <g fill="var(--accent)" fill-opacity="0.6">
                <rect x="785" y="182" width="1" height="18"/><rect x="785" y="242" width="130" height="18"/><rect x="785" y="302" width="1" height="18"/><rect x="785" y="462" width="1" height="18"/>
              </g>
              <text x="425" y="245" text-anchor="start" font-size="13" fill="var(--text)">one early FFN: large <tspan fill="var(--accent)">positive</tspan>
                <tspan x="425" dy="24">output creates the spike</tspan>
              </text>
              <text x="785" y="368" text-anchor="middle" font-size="13" fill="var(--muted)">⋮</text>
              <rect x="718" y="402" width="67" height="18" fill="var(--accent2)" fill-opacity="0.6"/>
              <text x="425" y="405" text-anchor="start" font-size="13" fill="var(--text)">one later FFN: large <tspan fill="var(--accent2)">negative</tspan>
                <tspan x="425" dy="24">output cancels the spike</tspan>
              </text>
            </svg>
          </div>
          <figcaption><strong>Rise&ndash;plateau&ndash;fall across depth.</strong> The spike token's activation grows after an early FFN emits a large positive output, persists through intermediate layers via residual accumulation, and vanishes after a later FFN emits a large negative output of comparable magnitude.</figcaption>
        </figure>
`;

document.currentScript.insertAdjacentHTML('beforebegin', '<style>' + css + '</style>' + html);

})();
