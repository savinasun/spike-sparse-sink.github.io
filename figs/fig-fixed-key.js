/* ─────────────────────────────────────────────────────────────────────────
   Figure: "Placement of the fixed key determines the attention sink." (Finding 03)
   Self-contained module: all CSS and markup for <figure id="fig-fixed-key">.
   index.html includes it with
       <script src="figs/fig-fixed-key.js"></script>
   and the figure is injected synchronously in place of that script tag.
   To edit the figure, edit the `css` / `html` blocks below.
   ───────────────────────────────────────────────────────────────────────── */
(function () {

const css = `
#fig-fixed-key { margin-top: 16px; }
#fig-fixed-key > div { padding: 20px 16px; }
#fig-fixed-key svg {
  width: 100%;
  height: auto;
  display: block;
  margin: 0 auto;
}
`;

const html = `
        <figure id="fig-fixed-key" class="fig-wrap">
          <div>
            <svg viewBox="0 26 800 558" role="img" aria-label="Sink head vs non-sink head: when the fixed key (orange) sits closer to the queries (green) than the other keys (blue) do, queries persistently attend to it; otherwise no key is privileged">
              <text x="30" y="68" class="fig-title" font-size="13" fill="var(--accent2)">The fixed token becomes a fixed key and drives the attention sinks</text>
              <circle cx="40" cy="114" r="5" fill="var(--accent)"/><text x="52" y="120" font-size="11.5" fill="var(--muted)">fixed key (from fixed token)</text>
              <circle cx="320" cy="114" r="5" fill="var(--accent2)"/><text x="332" y="120" font-size="11.5" fill="var(--muted)">other keys</text>
              <circle cx="470" cy="114" r="5" fill="var(--accent3)"/><text x="482" y="120" font-size="11.5" fill="var(--muted)">queries</text>
              <line x1="400" y1="150" x2="400" y2="534" stroke="var(--border)"/>
              <text x="205" y="168" text-anchor="middle" font-size="13" fill="var(--text)">Sink head: queries closer to fixed key</text>
              <ellipse cx="295" cy="240" rx="64" ry="36" transform="rotate(-15 295 240)" fill="var(--accent3)" fill-opacity="0.08" stroke="var(--accent3)" stroke-opacity="0.45" stroke-dasharray="4 3"/>
              <g stroke="var(--accent)" stroke-opacity="0.5" stroke-width="1.3"><line x1="253" y1="246" x2="212" y2="278"/><line x1="271" y1="226" x2="212" y2="278"/><line x1="285" y1="254" x2="212" y2="278"/><line x1="299" y1="236" x2="212" y2="278"/><line x1="313" y1="256" x2="212" y2="278"/><line x1="323" y1="224" x2="212" y2="278"/><line x1="339" y1="242" x2="212" y2="278"/><line x1="265" y1="260" x2="212" y2="278"/><line x1="305" y1="218" x2="212" y2="278"/></g>
              <g fill="var(--accent2)"><circle cx="80" cy="302" r="4.5"/><circle cx="100" cy="332" r="4.5"/><circle cx="85" cy="352" r="4.5"/><circle cx="120" cy="292" r="4.5"/><circle cx="130" cy="322" r="4.5"/><circle cx="140" cy="352" r="4.5"/><circle cx="155" cy="307" r="4.5"/><circle cx="165" cy="337" r="4.5"/><circle cx="110" cy="362" r="4.5"/><circle cx="180" cy="317" r="4.5"/><circle cx="75" cy="327" r="4.5"/><circle cx="145" cy="282" r="4.5"/><circle cx="170" cy="360" r="4.5"/><circle cx="105" cy="277" r="4.5"/></g>
              <g fill="var(--accent3)"><circle cx="253" cy="246" r="4.5"/><circle cx="271" cy="226" r="4.5"/><circle cx="285" cy="254" r="4.5"/><circle cx="299" cy="236" r="4.5"/><circle cx="313" cy="256" r="4.5"/><circle cx="323" cy="224" r="4.5"/><circle cx="339" cy="242" r="4.5"/><circle cx="265" cy="260" r="4.5"/><circle cx="305" cy="218" r="4.5"/></g>
              <g fill="var(--accent)" stroke="var(--surface)" stroke-width="1"><circle cx="205" cy="280.5" r="5.5"/><circle cx="212" cy="278" r="5.5"/><circle cx="219" cy="275.5" r="5.5"/></g>
              <text x="205" y="404" text-anchor="middle" font-size="13" fill="var(--muted)">attention over tokens</text>
              <line x1="62" y1="474" x2="346" y2="474" stroke="var(--muted)"/>
              <rect x="70" y="416" width="16" height="58" fill="var(--accent)"/>
              <text x="78" y="496" text-anchor="middle" font-size="13" fill="var(--accent)">spike token</text>
              <g fill="var(--accent2)" fill-opacity="0.6"><rect x="98" y="469" width="16" height="5"/><rect x="126" y="467" width="16" height="7"/><rect x="154" y="470" width="16" height="4"/><rect x="182" y="468" width="16" height="6"/><rect x="210" y="469" width="16" height="5"/><rect x="238" y="466" width="16" height="8"/><rect x="266" y="470" width="16" height="4"/><rect x="294" y="468" width="16" height="6"/><rect x="322" y="469" width="16" height="5"/></g>
              <text x="205" y="524" text-anchor="middle" font-size="13" fill="var(--text)">logit gap → attention sink</text>
              <text x="595" y="168" text-anchor="middle" font-size="13" fill="var(--text)">Non-sink head: no privileged key</text>
              <ellipse cx="685" cy="240" rx="64" ry="36" transform="rotate(-15 685 240)" fill="var(--accent3)" fill-opacity="0.08" stroke="var(--accent3)" stroke-opacity="0.45" stroke-dasharray="4 3"/>
              <g stroke="var(--accent2)" stroke-opacity="0.4" stroke-width="1.2"><line x1="643" y1="246" x2="570" y2="317"/><line x1="675" y1="254" x2="555" y2="337"/><line x1="655" y1="260" x2="585" y2="350"/><line x1="661" y1="226" x2="535" y2="282"/><line x1="703" y1="256" x2="560" y2="360"/><line x1="689" y1="236" x2="545" y2="307"/></g>
              <g fill="var(--accent2)"><circle cx="470" cy="302" r="4.5"/><circle cx="490" cy="332" r="4.5"/><circle cx="475" cy="352" r="4.5"/><circle cx="510" cy="292" r="4.5"/><circle cx="520" cy="322" r="4.5"/><circle cx="530" cy="352" r="4.5"/><circle cx="545" cy="307" r="4.5"/><circle cx="555" cy="337" r="4.5"/><circle cx="500" cy="362" r="4.5"/><circle cx="570" cy="317" r="4.5"/><circle cx="465" cy="327" r="4.5"/><circle cx="535" cy="282" r="4.5"/><circle cx="560" cy="360" r="4.5"/><circle cx="495" cy="277" r="4.5"/></g>
              <g fill="var(--accent3)"><circle cx="643" cy="246" r="4.5"/><circle cx="661" cy="226" r="4.5"/><circle cx="675" cy="254" r="4.5"/><circle cx="689" cy="236" r="4.5"/><circle cx="703" cy="256" r="4.5"/><circle cx="713" cy="224" r="4.5"/><circle cx="729" cy="242" r="4.5"/><circle cx="655" cy="260" r="4.5"/><circle cx="695" cy="218" r="4.5"/></g>
              <g fill="var(--accent)" stroke="var(--surface)" stroke-width="1"><circle cx="578" cy="352.5" r="5.5"/><circle cx="585" cy="350" r="5.5"/><circle cx="592" cy="347.5" r="5.5"/></g>
              <text x="595" y="404" text-anchor="middle" font-size="13" fill="var(--muted)">attention over tokens</text>
              <line x1="452" y1="474" x2="736" y2="474" stroke="var(--muted)"/>
              <rect x="460" y="458" width="16" height="16" fill="var(--accent)"/>
              <text x="468" y="496" text-anchor="middle" font-size="13" fill="var(--accent)">spike token</text>
              <g fill="var(--accent2)" fill-opacity="0.6"><rect x="488" y="452" width="16" height="22"/><rect x="516" y="459" width="16" height="15"/><rect x="544" y="448" width="16" height="26"/><rect x="572" y="456" width="16" height="18"/><rect x="600" y="464" width="16" height="10"/><rect x="628" y="450" width="16" height="24"/><rect x="656" y="460" width="16" height="14"/><rect x="684" y="454" width="16" height="20"/><rect x="712" y="458" width="16" height="16"/></g>
              <text x="595" y="524" text-anchor="middle" font-size="13" fill="var(--text)">no gap → attention spreads</text>
              <text x="400" y="566" text-anchor="middle" font-size="12" fill="var(--muted)">placement of fixed key determines attention sink</text>
            </svg>
          </div>
          <figcaption><strong>Placement of the fixed key determines the attention sink.</strong> The fixed token yields a fixed key (orange) among the other keys (blue); when it sits closer to the query subspace (green) than non-sink keys do, queries persistently attend to it.</figcaption>
        </figure>
`;

document.currentScript.insertAdjacentHTML('beforebegin', '<style>' + css + '</style>' + html);

})();
