/*! Bird UI 0.1.0 | (c) Loktar | MIT License | includes three.js, (c) three.js authors, MIT License */
(()=>{var Ir=`.bird-canvas {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 40;
  pointer-events: none;
  display: block;
}
.bird-sky {
  position: fixed;
  inset: 0;
  z-index: 39;
  overflow: hidden;
  pointer-events: none;
}
/* A smaller control keeps its text as large as the text around it. */
.bird-ui,
.bird-sky {
  zoom: var(--bird-size, 1);
  font: inherit;
  font-size: calc(1em / var(--bird-size, 1));
}
.bird-ui {
  position: relative;
  margin: 12px;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  color: var(--bird-ink);
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  -webkit-user-select: none;
  text-align: left;
}
.bird-tray,
.bird-ring {
  position: absolute;
  max-width: none;
  pointer-events: none;
  transition:
    opacity 0.7s ease,
    filter 0.18s ease,
    transform 0.16s cubic-bezier(0.23, 1, 0.32, 1);
}
.bird-tray {
  opacity: 0;
}
.bird-tray.is-on {
  opacity: 1;
}
.bird-ring {
  left: 0;
  top: 0;
  opacity: 0;
  transition-duration: 0.12s;
}
.bird-ring svg {
  display: block;
  width: 1px;
  height: 1px;
  overflow: visible;
}
.bird-ring * {
  fill: none;
  stroke: #4076de;
  stroke-width: 2.5;
}
.bird-ui:has(.bird-native:focus-visible) .bird-ring {
  opacity: 1;
}
.bird-ui:not(.bird-off):hover .bird-tray {
  filter: brightness(1.035);
}
.bird-ui:not(.bird-off):has(.bird-native:active) .bird-tray {
  transform: scale(0.985);
  filter: brightness(0.975);
}
.bird-ui.bird-off .bird-tray {
  filter: saturate(0.45) opacity(var(--bird-asleep, 0.55));
}
.bird-ui.bird-off .bird-moss,
.bird-ui.bird-off .bird-pad {
  display: none;
}
.bird-pad,
.bird-knob,
.bird-moss,
.bird-trace {
  position: absolute;
  left: 0;
  top: 0;
  border-radius: 99px;
  pointer-events: none;
}
.bird-pad {
  background: radial-gradient(closest-side, var(--bird-pad) 45%, transparent 96%);
  transition:
    transform 0.16s cubic-bezier(0.23, 1, 0.32, 1),
    opacity 0.16s;
}
.bird-moss {
  inset: 1px;
  background: var(--bird-moss);
  opacity: 0;
  filter: blur(1.5px);
  transition: opacity 0.25s;
}
.bird-trace {
  border: 1px dashed var(--bird-soft);
  opacity: 0;
  transition: opacity 0.4s;
}
.bird-trace {
  scale: 0.985;
}
.bird-ui.bird-off .bird-text {
  opacity: 0.5;
}
.bird-native {
  position: absolute;
  /* A small control reaches a little further than it looks, so a finger can hit it. */
  left: min(0px, (100% - var(--bird-least-touch, 0px)) / 2);
  top: min(0px, (100% - var(--bird-least-touch, 0px)) / 2);
  width: max(100%, var(--bird-least-touch, 0px));
  height: max(100%, var(--bird-least-touch, 0px));
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  opacity: 0;
  cursor: pointer;
  touch-action: manipulation;
  appearance: none;
  -webkit-appearance: none;
}
.bird-native:disabled {
  cursor: not-allowed;
}
.bird-text {
  position: absolute;
  pointer-events: none;
  font-variant-numeric: tabular-nums;
}
.bird-above {
  z-index: 41;
}
.bird-word {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  z-index: 41;
  font-weight: 500;
  color: var(--bird-floor-soft);
  transition: color 0.25s;
}
.bird-word > span {
  position: relative;
  padding: 0 8px;
  line-height: 1.3;
}
.bird-word > span::before {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: 14px;
  background: rgb(var(--bird-floor));
  opacity: 0;
  filter: blur(3px);
  z-index: -1;
  transition: opacity 0.25s;
}
.bird-segment-part {
  position: absolute;
  top: 0;
  height: 100%;
  display: block;
  cursor: pointer;
}
.bird-segment-part.is-on .bird-word {
  color: var(--bird-floor-ink);
}
.bird-segment-part.is-on .bird-word > span::before {
  opacity: 0.86;
}
.bird-face {
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  will-change: transform;
}
.bird-cast {
  position: absolute;
  border-radius: 28px;
  background: var(--bird-drop);
  filter: blur(11px);
  opacity: 0;
  pointer-events: none;
}
.bird-face-words {
  position: absolute;
  inset: 0;
  box-sizing: border-box;
  transition: opacity 0.3s;
}
.bird-hold-face .bird-face-words {
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  color: var(--bird-danger);
}
:root .bird-ui.bird-off .bird-face .bird-face-words {
  color: var(--bird-floor-soft);
  opacity: 0.8;
}
.bird-card-face .bird-face-words {
  border-radius: 4px 4px 14px 14px;
  padding: 6px 22px 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;
  color: var(--bird-face-ink);
  line-height: 1.35;
  background: var(--bird-face);
  border: 1px solid var(--bird-edge);
  box-shadow: 0 10px 22px -8px var(--bird-drop);
  transition: background 0.5s;
}
.bird-card-face .bird-tray {
  z-index: 1;
}
.bird-card-face b {
  font-weight: 600;
  display: flex;
  justify-content: space-between;
  gap: 16px;
}
.bird-card-face small,
.bird-card-face time {
  font-weight: 400;
  font-size: max(0.875em, var(--bird-least-text, 0px));
  color: var(--bird-face-soft);
}
.bird-native-card {
  touch-action: pan-y;
  cursor: grab;
}
.bird-native-card:active {
  cursor: grabbing;
}
.bird-native-field {
  opacity: 1;
  cursor: text;
  color: transparent !important;
  caret-color: transparent;
  outline: 0;
  font: inherit;
  padding: 0 14px 20px;
  width: calc(100% - 66px);
  user-select: text;
  -webkit-user-select: text;
}
.bird-native-field::placeholder {
  color: var(--bird-soft);
  opacity: 1;
}
.bird-native-field::selection {
  background: transparent;
  color: transparent;
}
.bird-native-field:-webkit-autofill {
  -webkit-text-fill-color: transparent;
  transition: background-color 99999s;
}
.bird-caret {
  position: absolute;
  width: 2px;
  height: 26px;
  border-radius: 2px;
  background: var(--bird-ink);
  opacity: 0;
  pointer-events: none;
  z-index: 41;
}
.bird-native-field:focus ~ .bird-caret {
  animation: bird-caret 1.1s steps(1) infinite;
}
@keyframes bird-caret {
  0% {
    opacity: 1;
  }
  55% {
    opacity: 0;
  }
}
.bird-selection {
  position: absolute;
  height: 38px;
  border-radius: 9px;
  background: var(--bird-focus);
  opacity: 0;
  pointer-events: none;
}
.is-open .bird-native-field {
  color: var(--bird-ink) !important;
  caret-color: auto;
}
.is-open .bird-native-field::selection {
  background: var(--bird-focus);
  color: var(--bird-page);
}
.is-open .bird-caret,
.is-open .bird-selection {
  display: none;
}
.is-open .bird-native-field:-webkit-autofill {
  -webkit-text-fill-color: var(--bird-ink);
}
.bird-reveal {
  position: absolute;
  right: 0;
  top: 4px;
  height: 36px;
  padding: 0 12px;
  border: 0;
  border-radius: 18px;
  background: none;
  font: inherit;
  font-weight: 500;
  color: var(--bird-accent);
  cursor: pointer;
  z-index: 42;
  transition:
    background 0.15s,
    transform 0.16s cubic-bezier(0.23, 1, 0.32, 1);
}
.bird-reveal:active {
  transform: scale(0.96);
}
.bird-reveal:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.bird-reveal:focus-visible {
  outline: 3px solid var(--bird-focus);
  outline-offset: 0;
}
@media (hover: hover) {
  .bird-reveal:hover:not(:disabled) {
    background: var(--bird-hair);
  }
}
.bird-native-number {
  min-height: var(--bird-least-touch, 0px);
  opacity: 1;
  inset: auto;
  color: var(--bird-ink);
  text-align: center;
  font: inherit;
  font-size: 2.1em;
  font-weight: 500;
  outline: 0;
  cursor: text;
  -moz-appearance: textfield;
  user-select: text;
  -webkit-user-select: text;
  font-variant-numeric: tabular-nums;
}
.bird-native-number::-webkit-inner-spin-button,
.bird-native-number::-webkit-outer-spin-button {
  appearance: none;
  -webkit-appearance: none;
  margin: 0;
}
.bird-step {
  position: absolute;
  border: 0;
  padding: 0;
  background: none;
  color: var(--bird-floor-ink);
  border-radius: 50%;
  cursor: pointer;
  display: grid;
  place-items: center;
  touch-action: manipulation;
  transition: opacity 0.2s;
}
.bird-step::after,
.bird-reveal::after {
  content: '';
  position: absolute;
  inset: min(0px, (100% - var(--bird-least-touch, 0px)) / 2) min(0px, (100% - var(--bird-least-touch, 0px)) / 2);
}
.bird-step svg {
  transition: transform 0.14s cubic-bezier(0.23, 1, 0.32, 1);
}
.bird-step:active svg {
  transform: scale(0.8);
}
.bird-step:disabled {
  opacity: 0.32;
  cursor: default;
}
.bird-step:focus-visible {
  outline: 3px solid var(--bird-focus);
  outline-offset: 8px;
}
.bird-wire {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}
.bird-wire path {
  fill: none;
  stroke: var(--bird-line);
  stroke-width: 1.5;
  stroke-linecap: round;
}
.bird-wire .is-played {
  stroke: var(--bird-accent);
  stroke-width: 2.6;
}
.bird-wire circle {
  fill: var(--bird-accent);
}
.bird-seek {
  inset: auto;
  opacity: 0;
  touch-action: pan-y;
}
.bird-ui:has(.bird-seek:focus-visible) .bird-ring {
  opacity: 0;
}
.bird-seek:focus-visible {
  opacity: 1;
  outline: 3px solid var(--bird-focus);
  outline-offset: 2px;
  border-radius: 16px;
}
.bird-seek::-webkit-slider-thumb,
.bird-seek::-webkit-slider-runnable-track {
  opacity: 0;
}
.bird-seek::-moz-range-thumb,
.bird-seek::-moz-range-track {
  opacity: 0;
}
.bird-clock {
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 46px;
  text-align: right;
  font-weight: 500;
  line-height: 1.3;
}
.bird-clock small {
  display: block;
  font-size: max(0.82em, var(--bird-least-text, 0px));
  font-weight: 400;
  color: var(--bird-soft);
}
.bird-moss.is-round {
  inset: auto;
  transition:
    left 0.2s,
    top 0.2s,
    opacity 0.2s;
}
.bird-flock-part {
  position: absolute;
  display: block;
  cursor: pointer;
  text-align: center;
}
.bird-flock-name {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 8px;
  pointer-events: none;
  color: var(--bird-soft);
  font-size: max(0.94em, var(--bird-least-text, 0px));
  transition: color 0.3s;
}
.bird-flock-name::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -6px;
  width: 22px;
  height: 2.5px;
  margin-left: -11px;
  border-radius: 2px;
  background: var(--bird-accent);
  opacity: 0;
  transform: scaleX(0.2);
  transition:
    opacity 0.2s,
    transform 0.25s cubic-bezier(0.23, 1, 0.32, 1);
}
.is-on .bird-flock-name {
  color: var(--bird-ink);
  font-weight: 500;
}
.is-on .bird-flock-name::after {
  opacity: 1;
  transform: none;
}
.bird-flock-part:has(:focus-visible)::before {
  content: '';
  position: absolute;
  left: 50%;
  top: -6px;
  width: 80px;
  height: 80px;
  margin-left: -40px;
  border-radius: 50%;
  border: 2.5px solid var(--bird-focus);
  box-sizing: border-box;
}
.bird-play {
  position: absolute;
  display: grid;
  place-items: center;
  pointer-events: none;
  color: var(--bird-floor-ink);
}
.bird-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
@media (prefers-reduced-motion: reduce) {
  .bird-tray,
  .bird-pad,
  .bird-face,
  .bird-ring {
    transition-duration: 0.01s;
  }
  .bird-native-field:focus ~ .bird-caret {
    animation: none;
    opacity: 1;
  }
}
.bird-segment-part:has(:focus-visible) .bird-word > span {
  outline: 2px solid var(--bird-focus);
  outline-offset: 1px;
  border-radius: 10px;
}
.bird-none .bird-ui:not(:has(.bird-pad)):has(.bird-native:checked)::after {
  content: '\\2713';
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: 1.8em;
  pointer-events: none;
}
.bird-none .bird-pad {
  background: var(--bird-soft);
}

.bird-lines {
  position: absolute;
  pointer-events: none;
  opacity: 0;
  transition:
    opacity 0.28s ease,
    transform 0.16s cubic-bezier(0.23, 1, 0.32, 1),
    filter 0.15s;
}
.bird-lines > span {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
}
.bird-piece {
  position: absolute;
  max-width: none;
  opacity: 0;
  transition: opacity 0.7s ease;
}
.bird-piece.is-on {
  opacity: 1;
}
[data-bird-style='clean'] .bird-lines {
  opacity: 1;
}
[data-bird-style='clean'] .bird-tray {
  opacity: 0;
}
[data-bird-swap] .bird-tray {
  transition-duration: 0.28s;
}
.bird-lines .bird-mark {
  opacity: 0;
  transition:
    opacity 0.2s,
    transform 0.24s cubic-bezier(0.23, 1, 0.32, 1);
}
.bird-lines .bird-mark.is-on {
  opacity: 1;
}
.bird-hold-face .bird-lines .bird-mark {
  transition: none;
}
.bird-thumb {
  transition: transform 0.24s cubic-bezier(0.23, 1, 0.32, 1);
}
.bird-lines .bird-press,
.bird-lines .bird-matte {
  opacity: 0;
  transition: opacity 0.09s;
}
.is-pressed > .bird-press,
.bird-ui:has(.bird-native:not(.bird-seek):active) > .bird-lines > .bird-press {
  opacity: 1;
}
.bird-ui:has(.bird-step.is-less:active) > .bird-lines > .bird-press.is-less,
.bird-ui:has(.bird-step.is-more:active) > .bird-lines > .bird-press.is-more,
.bird-ui:not(.bird-off):has(.bird-step.is-less:disabled) > .bird-lines > .bird-matte.is-less,
.bird-ui:not(.bird-off):has(.bird-step.is-more:disabled) > .bird-lines > .bird-matte.is-more {
  opacity: 1;
}
[data-bird-style='clean'] .bird-step:active svg,
[data-bird-style='clean'] .bird-ui:has(.bird-native:not(.bird-seek):active) > .bird-play svg {
  transform: translateY(1px) scale(0.92);
}
.bird-lines .bird-halo {
  opacity: 0;
  transition: opacity 0.15s;
}
.bird-halo svg {
  display: block;
  overflow: visible;
}
.bird-halo * {
  fill: none;
  stroke: var(--bird-accent);
  stroke-width: 1.5;
}
@media (hover: hover) {
  .bird-ui:not(.bird-off, .is-many):hover .bird-halo {
    opacity: 0.7;
  }
}
.bird-ui:not(.bird-off, .is-many):has(.bird-native:active) .bird-lines {
  filter: brightness(0.96);
}
[data-bird-style='clean'] .bird-pad,
[data-bird-style='clean'] .bird-moss,
[data-bird-style='clean'] .bird-word > span::before {
  opacity: 0 !important;
}
.bird-wire .is-shade,
.bird-wire .is-shine {
  display: none;
}
[data-bird-style='clean'] .bird-wire path {
  display: inline;
  stroke-width: 5;
}
[data-bird-style='clean'] .bird-wire path:not([class]) {
  stroke: var(--bird-rail);
  paint-order: stroke;
}
[data-bird-style='clean'] .bird-wire .is-shade {
  stroke: var(--bird-clay);
  stroke-width: 6.6;
  filter: drop-shadow(2px 4px 2.5px var(--bird-drop));
}
[data-bird-style='clean'] .bird-wire .is-played {
  stroke: var(--bird-rail-on);
}
[data-bird-style='clean'] .bird-wire .is-shine {
  stroke: rgba(255, 255, 255, 0.55);
  stroke-width: 1.2;
  transform: translate(-0.4px, -1.2px);
}
[data-bird-style='clean'] .bird-wire circle {
  r: 6px;
  stroke: var(--bird-clay);
  stroke-width: 1;
}
[data-bird-style='clean'] .bird-card-face .bird-face-words {
  top: -4px;
  background: none;
  border-color: transparent;
  box-shadow: none;
}
.bird-style-part {
  position: absolute;
  display: block;
  cursor: pointer;
}
.bird-style-part .bird-flock-name {
  left: 0;
  right: auto;
  top: 50%;
  bottom: auto;
  width: 54px;
  text-align: right;
  transform: translateY(-50%);
}
.bird-style-part.is-second .bird-flock-name {
  left: auto;
  right: 0;
  text-align: left;
}
.bird-style-part:has(:focus-visible) .bird-flock-name {
  outline: 2.5px solid var(--bird-focus);
  outline-offset: 4px;
  border-radius: 8px;
}
@media (prefers-reduced-motion: reduce) {
  .bird-lines,
  .bird-piece,
  .bird-lines .bird-mark,
  .bird-thumb {
    transition-duration: 0.01s;
  }
}
.bird-title {
  display: block;
  margin: 0 auto;
}
.bird-title .bird-native {
  cursor: default;
  pointer-events: none;
}
.bird-none .bird-title .bird-native {
  opacity: 1;
  font-size: clamp(60px, 12vw, 200px);
  text-align: center;
}
.bird-title-light {
  position: absolute;
  inset: 0;
  opacity: 0;
  filter: blur(7px);
  transition: opacity 0.6s;
}
.bird-title-light path {
  fill: none;
  stroke: rgb(var(--bird-floor));
  stroke-linecap: round;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}
[data-bird-theme='crows'] .bird-title-light {
  opacity: 0.62;
}
`;var yt=(s,t,e)=>s<t?t:s>e?e:s,Bt=(s,t,e)=>s+(t-s)*e,Nr=[{name:"goldfinch",cm:12,shape:[.97,1,.14,.075],tail:.85,wing:.95,stand:.4,pitch:.74,beat:8.6},{name:"robin",cm:24,shape:[.97,.92,.21,.056],tail:1.05,wing:1,stand:.44,pitch:.76,beat:7},{name:"chickadee",cm:13,shape:[1.02,1.12,.105,.05],tail:1.05,wing:.9,stand:.39,pitch:.7,beat:9.2},{name:"bluebird",cm:18,shape:[.98,1,.145,.05],tail:.9,wing:1,stand:.41,pitch:.8,beat:7.6},{name:"wren",cm:12.5,shape:[.97,1,.2,.036],tail:.7,wing:.78,stand:.39,pitch:.5,beat:9.8,tailUp:.85},{name:"house finch",cm:14,shape:[.95,.98,.13,.082],tail:1,wing:.95,stand:.4,pitch:.74,beat:8},{name:"crow",cm:47,shape:[.8,.86,.33,.098],tail:1.16,wing:1.24,stand:.52,pitch:.4,beat:4.6,long:1.1,flat:1,eye:.044},{name:"blue jay",cm:28,shape:[.88,.96,.2,.066],tail:1.34,wing:1.02,stand:.46,pitch:.6,beat:6.2,long:1.04,crest:.95},{name:"cardinal",cm:22,shape:[.94,.98,.13,.105],tail:1.28,wing:.92,stand:.42,pitch:.74,beat:7.2,crest:1},{name:"cardinal, female",cm:22,shape:[.94,.98,.13,.105],tail:1.28,wing:.92,stand:.42,pitch:.74,beat:7.2,crest:.9},{name:"junco",cm:15.5,shape:[.98,1.02,.12,.06],tail:1.05,wing:.92,stand:.38,pitch:.56,beat:8.4},{name:"snow bunting",cm:17,shape:[.99,.96,.12,.066],tail:.9,wing:1.12,stand:.36,pitch:.46,beat:7.8},{name:"goldfinch, female",cm:12,shape:[.97,1,.14,.075],tail:.85,wing:.95,stand:.4,pitch:.74,beat:8.6}];for(let s of Nr){Object.assign(s,{long:1,crest:0,flat:0,eye:.034,tailUp:.06,...s});let t=.2+.28*s.long+.165+s.shape[2],e=.64*s.long-.2+.52*s.tail;s.pixels=38*Math.pow(s.cm/14,.47)/(t+e)}var kr={key:[1.4,1.337,1.232],sky:[.38,.43,.5],bounce:[.3,.27,.24],shade:[.2,.15,.1],night:0,stone:[.6,.55,.47]},He={songbirds:{label:"Songbirds",birds:[0,1,2,3,4,5,0,3],one:1,five:[0,3,1,2,5],sample:[3,0,1,2],room:23.5,turn:[0,.95],seed:["millet","millet","sunflower"],css:{page:"#f7f3ec",ink:"#3d3630",soft:"#74695f",accent:"#2c58a8",hair:"rgba(74,58,40,.14)",floor:"241,234,221","floor-ink":"#3d3630","floor-soft":"#72675d",face:"#fffdf8","face-ink":"#3d3630","face-soft":"#74695f",edge:"rgba(92,68,38,.16)",drop:"rgba(92,68,38,.13)",line:"#7d6248",focus:"#2c58a8",pad:"rgba(255,253,246,.75)",moss:"rgba(176,190,116,.46)",danger:"#a2382c"},light:kr,wood:{twigs:[[216,194,152],[201,174,128],[232,216,180],[184,152,106],[222,203,166],[166,132,90],[240,228,200]],gap:[122,94,62],floor:[241,234,221],floorEdge:[233,223,205],shade:[92,68,38],drop:.26,inner:.3,bark:[[128,104,80],[188,166,138],[232,219,198]],mark:[84,62,44],bud:[[116,68,44],[170,108,70],[214,160,112]],tip:[[96,112,58],[140,156,86],[188,200,132]],twine:[196,170,124]}},goldfinches:{label:"Goldfinches",birds:[0,0,0,12],one:0,five:[0,12,0,12,0],sample:[0,12,0,0],room:22,turn:[0,1],seed:["nyjer","nyjer","millet"],css:{page:"#eef0dc",ink:"#2f3620",soft:"#5e6842",accent:"#5c6b12",hair:"rgba(66,76,30,.17)",floor:"230,234,206","floor-ink":"#2f3620","floor-soft":"#5a643f",face:"#fbfcf0","face-ink":"#2f3620","face-soft":"#5e6842",edge:"rgba(70,82,32,.18)",drop:"rgba(70,82,32,.15)",line:"#6b7040",focus:"#3f5f9e",pad:"rgba(252,255,232,.8)",moss:"rgba(150,176,84,.50)",danger:"#9c3a22"},light:{...kr,key:[1.43,1.35,1.17],bounce:[.29,.29,.21],shade:[.14,.16,.06],stone:[.56,.56,.44]},wood:{twigs:[[176,176,108],[150,154,88],[204,198,136],[128,130,72],[190,180,116],[112,108,62],[220,216,164]],gap:[82,84,44],floor:[230,234,206],floorEdge:[217,222,188],shade:[70,78,32],drop:.27,inner:.3,bark:[[96,98,58],[150,150,96],[206,204,154]],mark:[70,70,38],bud:[[122,92,32],[188,150,52],[236,208,108]],tip:[[82,104,44],[124,150,68],[178,200,116]],twine:[176,168,104]}},bluejays:{label:"Blue jays",birds:[7],one:7,five:[7,7,7,7,7],sample:[7,7],room:30,turn:[.45,1.45],seed:["peanut","peanut","corn","sunflower"],css:{page:"#dde8f3",ink:"#1c2f4a",soft:"#475c79",accent:"#1f55a4",hair:"rgba(28,54,94,.17)",floor:"240,244,248","floor-ink":"#1c2f4a","floor-soft":"#4c607c",face:"#fbfdff","face-ink":"#1c2f4a","face-soft":"#4c607c",edge:"rgba(36,62,102,.18)",drop:"rgba(36,62,102,.16)",line:"#566a86",focus:"#1f55a4",pad:"rgba(255,255,255,.8)",moss:"rgba(120,166,220,.42)",danger:"#a32e36"},light:{...kr,key:[1.37,1.35,1.29],sky:[.38,.45,.56],bounce:[.29,.31,.35],shade:[.07,.12,.22],stone:[.52,.55,.58]},wood:{twigs:[[176,172,168],[150,144,140],[206,203,198],[124,116,112],[190,184,176],[104,96,94],[224,222,218]],gap:[74,72,80],floor:[240,244,248],floorEdge:[225,232,241],shade:[34,58,98],drop:.27,inner:.3,bark:[[96,90,90],[158,153,150],[216,214,210]],mark:[64,60,64],bud:[[92,66,60],[146,108,92],[200,164,140]],tip:[[74,100,84],[118,146,118],[174,196,164]],twine:[176,172,160]}},cardinals:{label:"Cardinals",birds:[8,8,9],one:8,five:[8,9,8,9,8],sample:[8,9],room:27,turn:[.25,1.25],seed:["sunflower","safflower","sunflower"],css:{page:"#1f3730",ink:"#f3efe2",soft:"#b3c4b8",accent:"#ffb09c",hair:"rgba(214,232,216,.20)",floor:"222,220,203","floor-ink":"#26352d","floor-soft":"#4f6055",face:"#ece9da","face-ink":"#26352d","face-soft":"#4f6055",edge:"rgba(12,28,22,.25)",drop:"rgba(4,14,10,.32)",line:"#c0a582",focus:"#a9d2ff",pad:"rgba(255,253,240,.7)",moss:"rgba(116,152,112,.50)",asleep:".82",danger:"#a01f22"},light:{key:[1.4,1.3,1.16],sky:[.38,.43,.45],bounce:[.26,.28,.24],shade:[.01,.05,.035],night:0,stone:[.5,.52,.46]},wood:{twigs:[[176,142,106],[150,116,82],[198,168,130],[126,94,66],[186,152,116],[106,78,56],[212,186,150]],gap:[44,38,28],floor:[222,220,203],floorEdge:[204,203,183],shade:[6,20,15],drop:.5,inner:.34,bark:[[84,62,46],[146,114,86],[206,176,142]],mark:[48,34,26],bud:[[120,30,30],[186,52,46],[232,116,96]],tip:[[62,96,62],[100,142,92],[158,194,142]],twine:[206,186,146]}},snowbirds:{label:"Snowbirds",birds:[10,10,11],one:10,five:[10,11,10,11,10],sample:[10,11,10],room:25,turn:[.15,1.15],seed:["millet","sunflower","millet"],css:{page:"#f3f6f9",ink:"#28323f",soft:"#566373",accent:"#2f6496",hair:"rgba(50,70,96,.16)",floor:"199,212,226","floor-ink":"#28323f","floor-soft":"#43505f",face:"#ffffff","face-ink":"#28323f","face-soft":"#566373",edge:"rgba(60,82,110,.18)",drop:"rgba(60,82,110,.17)",line:"#6b6a72",focus:"#2f5fa8",pad:"rgba(232,240,250,.62)",moss:"rgba(120,154,192,.42)",danger:"#a3303a"},light:{key:[1.34,1.33,1.32],sky:[.42,.47,.55],bounce:[.35,.37,.42],shade:[.09,.14,.24],night:0,stone:[.54,.56,.6]},wood:{twigs:[[128,112,100],[106,92,84],[150,134,120],[88,76,72],[138,122,110],[74,66,64],[166,152,140]],gap:[54,50,56],floor:[199,212,226],floorEdge:[182,197,214],shade:[44,64,96],drop:.27,inner:.34,bark:[[70,60,58],[116,102,94],[168,154,144]],mark:[44,38,40],bud:[[84,56,52],[130,90,80],[184,148,134]],tip:[[84,56,52],[130,90,80],[184,148,134]],twine:[186,182,176],frost:[255,255,255],snow:!0}},crows:{label:"Crows",birds:[6],one:6,five:[6,6,6,6,6],sample:[6],room:36,ring:25,turn:[.7,1.62],seed:["corn"],css:{page:"#1b1e26",ink:"#e6e9f1",soft:"#a3abbd",accent:"#a4beff",hair:"rgba(190,204,236,.16)",floor:"90,99,125","floor-ink":"#ffffff","floor-soft":"#eef1f8",face:"#2a2f3b","face-ink":"#e6e9f1","face-soft":"#a9b1c2",edge:"rgba(206,222,250,.15)",drop:"rgba(0,0,0,.34)",line:"#8b91a5",focus:"#a4beff",pad:"rgba(170,188,230,.30)",moss:"rgba(126,170,186,.34)",asleep:".7",danger:"#ffe0d9"},light:{key:[.775,.925,1.25],sky:[.23,.28,.42],bounce:[.1,.11,.15],shade:[0,0,.02],night:1,stone:[.3,.32,.37]},wood:{twigs:[[88,86,94],[74,73,82],[104,103,112],[64,62,71],[96,97,108],[58,57,66],[116,118,130]],gap:[22,23,29],floor:[90,99,125],floorEdge:[79,88,113],shade:[4,5,10],drop:.55,inner:.42,bark:[[52,51,59],[92,92,103],[142,147,164]],mark:[30,30,37],bud:[[58,50,58],[96,84,94],[150,144,160]],tip:[[58,50,58],[96,84,94],[150,144,160]],twine:[124,128,144],frost:[206,222,250],haze:[112,130,176]}}},Ur={songbirds:{glaze:"#fcf7ed",fill:"#f5ecdc",pool:"#efd9b6",clay:"#a5794c",on:"#aec6ec","on-pool":"#6b90d0",tile:"#fbf6ea",face:"#fbf6ea","danger-on":"#eeb5a6","danger-pool":"#c56a55",gloss:.8,airy:.66,speck:[112,76,44],"floor-soft":"#665b50","floor-ink":"#33291f","face-soft":"#6d6258",danger:"#8f2c20"},goldfinches:{glaze:"#f3eac8",fill:"#f3e8c2",pool:"#dbbd68",clay:"#8c6d22",on:"#b3c584","on-pool":"#839a4e",tile:"#fbf5dc",face:"#fbf5dc","danger-on":"#eeb394","danger-pool":"#c56f45",gloss:.9,airy:.8,"floor-soft":"#5c5a30","floor-ink":"#2b2f16","face-soft":"#5f6038",danger:"#8a2f17"},bluejays:{glaze:"#ecf4fc",fill:"#e6f0fa",pool:"#a9c8e6",clay:"#3f679f",on:"#aacdf2","on-pool":"#73a3de",level:"#6fa3e4",tile:"#f8fbff",face:"#f8fbff","danger-on":"#efb4b8","danger-pool":"#c9626c",gloss:1.1,"floor-soft":"#425773","floor-ink":"#14253d","face-soft":"#475c79",danger:"#8f2430"},cardinals:{glaze:"#33604f",fill:"#294f40",pool:"#1e4335",clay:"#d99b6c",on:"#477c65","on-pool":"#316350",level:"#cf8468",tile:"#3f715e",face:"#30594a","danger-on":"#8a3a35","danger-pool":"#6d2826",gloss:.8,glow:[1,.8,.58],moon:!0,"floor-ink":"#fbf7ea","floor-soft":"#cfdcd2",danger:"#ffc4b4","face-ink":"#f3efe2","face-soft":"#c6d4c9"},snowbirds:{glaze:"#fafcff",fill:"#dce7f2",pool:"#a3bdd9",clay:"#7389a5",on:"#abc9ea","on-pool":"#719dd0",level:"#7ea8d8",tile:"#ffffff",face:"#fbfdff","danger-on":"#efbcc2","danger-pool":"#c9707c",gloss:.55,"floor-soft":"#455262","floor-ink":"#1d2733",danger:"#8f2430"},crows:{moon:!0,glaze:"#434b5e",fill:"#535e7a",pool:"#343c50",clay:"#b9c9ea",on:"#6176a2","on-pool":"#485b85",level:"#94aee6",tile:"#5d6a8b",face:"#333b4d","danger-on":"#8d4a5a","danger-pool":"#5c2a3a",gloss:.6,glow:[.72,.84,1],"floor-soft":"#e4e9f4"}},$c=s=>[1,3,5].map(t=>Math.pow(parseInt(s.slice(t,t+2),16)/255,2.2));for(let s in He){let t=He[s],e=t.clean=Ur[s],i=t.light.key.map((r,o)=>.865*r+t.light.sky[o]),n=r=>$c(r).map((o,a)=>o/i[a]);t.flat={fill:n(e.fill),line:n(e.clay),pool:n(e.pool),glaze:n(e.glaze),glow:e.glow||[1,1,1]}}var Ss=["nest","clean"],ns=s=>/clean/i.test(s)?"clean":"nest",Vi={millet:2.5,sunflower:3.7,corn:3.5,peanut:4.8,nyjer:2.9,safflower:3.4},ss=s=>{let t=String(s).toLowerCase().replace(/[^a-z]/g,""),e={light:"songbirds",dark:"crows"}[t]||t;return He[e]?e:"songbirds"};var Ro=38*Math.PI/180,Zt=Math.sin(Ro),ke=Math.cos(Ro),Co=`
precision highp float;
in vec4 aA, aB, aC, aD;
in vec4 i0, i1, i2, i3, i4, i5, i6, i7, i8, i9;   // i9: crest, body length, eye size, flat forehead
uniform vec4 uView;      // left, top, width, height of the canvas in page pixels
uniform vec2 uTilt;      // sine and cosine of the viewing elevation
out vec3 vLocal; out vec3 vNormal; out vec4 vTags; out vec3 vExtra;
flat out vec4 vBird; flat out vec4 vBird2;

vec3 turn(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 rotX(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z); }
vec3 rotY(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x); }
vec3 rotZ(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z); }
vec2 dir2(float a) { return vec2(cos(a), sin(a)); }
float bodyRadius(float z) { float t = clamp((z + 0.6) / 1.08, 0.0, 1.0); return 0.285 * pow(max(sin(3.14159265 * pow(t, 1.35)), 0.0), 0.76); }

float alongBody(float z) { return 0.2 + (z - 0.2) * i9.y; }
const vec3 PIVOT = vec3(0.0, 0.09, 0.27);
vec3 headTurn(vec3 v, float w) { return rotX(rotY(rotX(rotZ(v, i2.z * w), i2.y * w), i2.x * w), i2.w * w); }

void main() {
  float part = aA.w, plump = i6.x * i4.w;
  vec3 p = vec3(0.0), n = vec3(0.0, 1.0, 0.0);
  vLocal = aA.xyz; vTags = vec4(0.0); vExtra = vec3(0.0);
  bool worldSpace = false;

  if (part < 2.5) {                                              // skin, beak, eyes
    float w = aB.w; vec3 c = vec3(0.0, 0.175, 0.43); vec3 q = aA.xyz; n = aB.xyz;
    if (part > 1.5) {
      vec3 e = normalize(vec3(aC.x * 0.80, 0.16, 0.50));
      q = c + e * vec3(0.182, 0.19, 0.203) + aA.xyz * i9.z; vLocal = aA.xyz; vTags.z = aC.x;
      vExtra = aA.xyz * vec3(aC.x, 1.0, 1.0);
    } else if (part > 0.5) {
      float hook = aA.z * aA.z * i6.w * (aC.x > 0.0 ? 0.75 : 0.15);
      q = c + vec3(aA.x * i6.w * 0.85, aA.y * i6.w * (aC.x > 0.0 ? 1.0 : 0.7) - 0.035 - hook, 0.165 + aA.z * i6.z);
      vTags.y = aA.z; vTags.z = aC.x;
    } else {
      vLocal = q; vTags.y = w;
      // A crest is the back of the crown drawn out to a point. A crow has a low, sloping forehead instead.
      vec3 h = (q - c) / 0.205; float up = dot(normalize(h), vec3(0.0, 0.88, -0.475)), peak = pow(smoothstep(0.30, 1.0, up), 1.5) * i9.x * w;
      q += vec3(0.0, 0.80, -0.60) * peak * 0.30; q.x *= 1.0 - 0.45 * min(peak * 1.6, 1.0); n = normalize(n + vec3(h.x * 2.2, 0.0, 0.0) * peak);
      q.y -= i9.w * 0.07 * smoothstep(0.1, 0.9, h.y) * w * smoothstep(-0.9, 0.4, h.z); vTags.x = peak;
    }
    q = c + (q - c) * mix(1.0, i6.y, w);
    q.xy *= mix(vec2(plump * 0.94, plump), vec2(1.0), w); q.z = mix(alongBody(q.z), q.z, w);
    vec3 v = headTurn(q - PIVOT, w);
    p = PIVOT + v + w * i8.x * vec3(0.0, -0.035, -0.10);
    n = headTurn(n, w);
  } else if (part < 3.5) {                                       // wing feathers
    float u = aA.x, v = aA.y, side = aC.z, fold = i3.x, scale = i7.y;
    float settle = smoothstep(0.55, 1.0, fold), closing = smoothstep(0.0, 1.0, fold);
    float sweep = i8.w;
    float a0 = mix(-0.21 - sweep * 0.4, -1.40, closing), a1 = mix(0.38 + sweep * 0.2, 1.26, closing), a2 = mix(-0.14 - sweep, -1.54, closing);
    vec2 elbow = 0.24 * dir2(a0), wrist = elbow + 0.34 * dir2(a1);
    vec2 root = aD.z < 0.5 ? elbow * aB.x : aD.z < 1.5 ? elbow + (wrist - elbow) * aB.x : wrist + 0.24 * dir2(a2) * aB.x;
    root += aD.xy * closing;
    float along = mix(aB.y - sweep * (aD.z > 1.5 ? 0.85 : 0.15), aB.z, closing);
    vec2 d = dir2(along), s = vec2(-d.y, d.x);
    float tip = aD.w < 0.5 ? 2.6 : 4.0;
    float outline = sqrt(max(1.0 - pow(u, tip), 0.0)) * (0.72 + 0.28 * smoothstep(0.0, 0.35, u));
    vec2 q = (root + d * u * aB.w + s * v * aC.x * outline) * scale;
    float lift = aC.y + v * 0.006 - v * v * 0.005;
    float bend = u * u * aB.w;

    // Open: the wing plane hinges at the shoulder and the hand lags behind the arm.
    float hinge = i3.y + i3.z * smoothstep(0.15, 1.15, q.x);
    float nOpen = lift - 0.10 * bend - 0.05 * q.x * q.x;
    float cs = cos(hinge), sn = sin(hinge), st = sin(i3.w), ct = cos(i3.w);
    vec3 open = vec3(q.x * cs - nOpen * sn, q.x * sn + nOpen * cs + q.y * st, q.y * ct);
    vec3 nO = normalize(vec3(-sn, cs * ct, -st) + vec3(0.0, 0.0, 0.10 * u) + vec3(s.x, 0.0, s.y) * v * 0.22);
    open.x += 0.155; open.y += 0.125; open.z += 0.17;
    // Closed: the same wing wraps around the flank.
    float z = 0.20 + q.y, arc = 0.62 + q.x / 0.29 * mix(1.0, 0.72, smoothstep(-0.1, -0.7, z));
    float r = max(bodyRadius(0.2 + (z - 0.2) / i9.y) * plump, 0.085 + 0.10 * smoothstep(-0.75, -0.35, z)) + 0.010 + lift * 0.42;
    vec3 shut = vec3(sin(arc) * r, cos(arc) * r - 0.005 + 0.03 * smoothstep(-0.3, -0.7, z), z);
    vec3 nS = normalize(vec3(sin(arc), cos(arc), 0.12) + vec3(cos(arc), -sin(arc), 0.0) * v * 0.22);
    p = mix(open, shut, settle); n = normalize(mix(nO, nS, settle));
    p.x *= side; n.x *= side;
    vLocal = vec3(u, v, aD.w); vTags = vec4(aC.w, 0.0, side, u * aB.w); vExtra = vec3(settle, aB.w, aB.x);
  } else if (part < 4.5) {                                       // tail
    float u = aA.x, v = aA.y, a = aB.y * i4.x;
    vec2 d = vec2(sin(a), -cos(a)), s = vec2(-d.y, d.x);
    float outline = sqrt(max(1.0 - pow(u, 5.0), 0.0)) * (0.7 + 0.3 * smoothstep(0.0, 0.5, u));
    vec2 q = vec2(aB.y * 0.032, 0.0) + (d * u * aB.w + s * v * aC.x * outline) * vec2(1.0, i7.x);
    vec3 t = vec3(q.x, 0.010 + aC.y - 0.05 * u * u - v * v * 0.004, q.y);
    p = rotX(t, i4.y) + vec3(0.0, 0.005, alongBody(-0.44));
    n = rotX(normalize(vec3(s.x * v * 0.2 + aB.y * 0.12, 1.0, 0.0)), i4.y);
    vLocal = vec3(u, v, 7.0); vTags = vec4(aC.w, 0.0, aC.z, u * aB.w); vExtra = vec3(1.0, aB.w, 0.0);
  } else {                                                       // legs and toes
    worldSpace = true;
    vec3 fw = turn(i1, vec3(0.0, 0.0, 1.0)); vec3 f = normalize(vec3(fw.x, 0.0, fw.z) + vec3(0.0, 0.0, 1e-4)); vec3 r = vec3(f.z, 0.0, -f.x);
    float side = aC.x, tuck = max(i4.z, 0.0), reach = max(-i4.z, 0.0);
    vec3 hip = turn(i1, vec3(side * 0.10, -0.17, -0.06));
    vec3 stand = r * side * 0.10 + f * 0.045 - vec3(0.0, i7.z, 0.0);
    vec3 foot = mix(stand, turn(i1, vec3(side * 0.09, -0.27, -0.30)), tuck);
    foot = mix(foot, turn(i1, vec3(side * 0.12, -0.50, 0.12)), reach);
    vec3 knee = mix(hip, foot, 0.45) - f * 0.10 * (1.0 - tuck);
    if (part < 5.5) {
      float u = aA.x; vec3 c = mix(mix(hip, knee, u), mix(knee, foot, u), u);
      vec3 axis = normalize(foot - hip); vec3 sx = normalize(cross(axis, f + vec3(0.0, 0.001, 0.0))); vec3 sy = cross(axis, sx);
      n = sx * cos(aA.y) + sy * sin(aA.y);
      p = c + n * (0.021 + 0.055 * pow(1.0 - u, 4.0)); vLocal = vec3(u, 0.0, 0.0);
    } else {
      float a = aA.z; vec3 d = f * cos(a) + r * sin(a); float grip = max(tuck, reach * 0.4);
      d = normalize(mix(d, d * 0.4 - vec3(0.0, 0.9, 0.0), grip)); vec3 sx = normalize(cross(d, vec3(0.0, 1.0, 0.02))); vec3 sy = cross(sx, d);
      n = sx * cos(aA.y) + sy * sin(aA.y);
      p = foot + d * aA.x * (a > 3.0 ? 0.09 : 0.14) + n * 0.018 * (1.15 - aA.x) + vec3(0.0, 0.012, 0.0); vLocal = vec3(1.0, 0.0, 0.0);
    }
  }
  if (!worldSpace) { p = turn(i1, p); n = turn(i1, n); }
  vec3 world = i0.xyz + p * i0.w;
  vNormal = n; vTags.w += 0.0;
  vBird = i5; vBird2 = vec4(part, i7.w, i8.y, i8.z);
  if (part < 2.5 || part > 4.5) vTags.w = world.y / i0.w; else vTags.y = world.y / i0.w;
  float sx = world.x - uView.x, sy = world.z * uTilt.x - world.y * uTilt.y - uView.y;
  float depth = (world.z - (uView.y + uView.w * 0.5) / uTilt.x) * uTilt.y + world.y * uTilt.x;
  gl_Position = vec4(sx / uView.z * 2.0 - 1.0, 1.0 - sy / uView.w * 2.0, -depth / 4000.0, 1.0);
}`,Po=`
precision highp float;
in vec3 vLocal; in vec3 vNormal; in vec4 vTags; in vec3 vExtra;
flat in vec4 vBird; flat in vec4 vBird2;
uniform vec2 uTilt; uniform float uNight; uniform vec3 uKey, uSky, uBounce;
out vec4 outColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float step2(float e, float w, float x) { return smoothstep(e - w, e + w, x); }
vec3 srgb(float r, float g, float b) { return pow(vec3(r, g, b) / 255.0, vec3(2.2)); }

// h: position in the head (unit sphere), p: rest position, w: how much of this point is head.
vec3 skinColor(float sp, vec3 p, vec3 h, float w, float seed) {
  float streak = noise(vec2(atan(p.x, p.y + 0.2) * 16.0, p.z * 7.0 + seed));
  float back = step2(0.055, 0.07, p.y - 0.10 * (p.z + 0.1) + 0.02 * streak);
  float vent = step2(-0.24, 0.07, -p.z - 0.45);
  float head = step2(0.5, 0.25, w), face = step2(0.0, 0.15, h.z);
  vec3 c;
  if (sp < 0.5) {                                                // goldfinch
    c = mix(srgb(250., 206., 44.), srgb(224., 178., 34.), back);
    c = mix(c, srgb(250., 246., 232.), step2(0.36, 0.05, -p.z));
    float cap = step2(0.62, 0.07, h.y * 0.80 + h.z * 0.62) * head * step2(0.18, 0.08, h.y);
    c = mix(c, srgb(22., 20., 22.), cap);
  } else if (sp < 1.5) {                                         // robin
    vec3 breast = srgb(205., 84., 30.);
    c = mix(breast, srgb(112., 104., 96.), back);
    c = mix(c, srgb(240., 236., 228.), step2(0.27, 0.06, -p.z) * (1.0 - back));
    float hood = head * step2(-0.42, 0.12, h.y + h.z * 0.05);
    c = mix(c, srgb(48., 45., 46.), hood);
    float chin = head * step2(0.25, 0.12, h.z) * step2(0.40, 0.08, -h.y) * step2(0.55, 0.2, 1.0 - abs(h.x));
    c = mix(c, mix(srgb(230., 224., 214.), srgb(60., 52., 50.), smoothstep(0.35, 0.65, streak)), chin * 0.45);
  } else if (sp < 2.5) {                                         // chickadee
    vec3 buff = srgb(226., 190., 146.), white = srgb(248., 244., 236.);
    c = mix(white, buff, step2(0.13, 0.08, abs(p.x)) * step2(0.02, 0.12, -p.z));
    c = mix(c, srgb(142., 140., 130.), back);
    float cap = head * step2(0.30, 0.05, h.y + 0.10 * h.z - 0.02);
    float bib = 1.0 - step2(0.135, 0.015, length((p - vec3(0.0, 0.035, 0.56)) * vec3(0.95, 0.9, 0.62)));
    c = mix(c, white, head * (1.0 - cap));
    c = mix(c, srgb(20., 20., 22.), max(cap, bib));
  } else if (sp < 3.5) {                                         // bluebird
    vec3 blue = srgb(48., 100., 186.), rust = srgb(204., 100., 48.);
    c = mix(rust, srgb(244., 240., 234.), step2(0.12, 0.08, -p.z));
    c = mix(c, blue, back);
    c = mix(c, blue, head * step2(-0.22, 0.12, h.y - h.z * 0.12));
  } else if (sp < 4.5) {                                         // wren
    vec3 brown = srgb(146., 88., 46.), buff = srgb(228., 190., 140.);
    c = mix(buff, brown, back);
    c *= 1.0 - 0.22 * back * step(0.5, fract(p.z * 13.0));
    c = mix(c, mix(srgb(238., 220., 188.), brown, step2(-0.02, 0.12, h.y)), head);
    float brow = head * step2(0.36, 0.05, h.y) * (1.0 - step2(0.54, 0.05, h.y)) * step2(0.30, 0.1, abs(h.x));
    c = mix(c, srgb(250., 238., 214.), brow);
    c = mix(c, srgb(104., 58., 30.), head * step2(0.10, 0.05, h.y) * (1.0 - step2(0.30, 0.05, h.y)) * step2(0.45, 0.1, abs(h.x)));
  } else if (sp < 5.5) {                                         // house finch
    vec3 red = srgb(172., 54., 58.), brown = srgb(128., 98., 78.), pale = srgb(232., 218., 200.);
    float marks = step2(0.56, 0.10, streak);
    c = mix(mix(pale, srgb(122., 92., 72.), marks * 0.75 * step2(0.05, 0.1, abs(p.x))), brown * (1.0 - 0.35 * marks), back);
    c = mix(c, red, max(step2(0.10, 0.10, p.z) * (1.0 - back), head * (1.0 - 0.45 * step2(0.4, 0.1, abs(h.x)) * step2(0.2, 0.2, -h.z))));
    c = mix(c, red * 0.95, step2(0.34, 0.05, -p.z) * back);
  } else if (sp < 6.5) {                                         // crow
    c = srgb(19., 20., 27.);
  } else if (sp < 7.5) {                                         // blue jay
    vec3 blue = srgb(74., 118., 204.), pale = srgb(226., 228., 232.), black = srgb(22., 24., 34.);
    c = mix(mix(pale, srgb(186., 192., 204.), step2(0.10, 0.10, p.z) * 0.6), blue, back);
    float crown = head * step2(0.30, 0.07, h.y - 0.12 * h.z);
    c = mix(c, pale, head * (1.0 - crown) * step2(-0.62, 0.1, h.z)); c = mix(c, blue, crown);
    float collar = 0.473 * p.y + 0.882 * p.z - 0.412; c = mix(c, black, (1.0 - step2(0.030, 0.012, abs(collar))) * (1.0 - crown));
    c = mix(c, black, head * (1.0 - step2(0.10, 0.04, abs(h.y - 0.16))) * step2(0.30, 0.1, h.z) * (1.0 - step2(0.78, 0.05, abs(h.x))));
  } else if (sp < 8.5) {                                         // cardinal
    vec3 red = srgb(214., 30., 32.);
    c = mix(red, srgb(176., 38., 40.), back * (1.0 - head));
    c = mix(c, srgb(24., 18., 20.), head * (1.0 - step2(0.60, 0.05, length((h - vec3(0.0, -0.16, 0.98)) * vec3(0.92, 1.0, 1.0)))));
  } else if (sp < 9.5) {                                         // cardinal, female
    vec3 tan_ = srgb(206., 166., 122.), dusk = srgb(162., 126., 98.);
    c = mix(tan_, dusk, back * (1.0 - 0.6 * head)); c = mix(c, srgb(198., 78., 60.), head * step2(0.55, 0.12, h.y) * 0.75);
    c = mix(c, srgb(74., 60., 58.), head * (1.0 - step2(0.52, 0.06, length(h - vec3(0.0, -0.16, 0.98)))) * 0.85);
  } else if (sp < 10.5) {                                        // dark-eyed junco
    vec3 slate = srgb(74., 78., 90.);
    c = mix(srgb(248., 248., 248.), slate, max(back, step2(0.235, 0.022, p.z + 0.30 * abs(p.x) + 0.45 * p.y)));
    c = mix(c, srgb(58., 61., 72.), head * 0.7);
  } else if (sp < 11.5) {                                        // snow bunting
    vec3 white = srgb(252., 251., 249.), rust = srgb(206., 148., 94.);
    c = mix(white, mix(srgb(216., 182., 142.), srgb(86., 70., 60.), step2(0.52, 0.12, streak)), back * (1.0 - head) * 0.85);
    c = mix(c, rust, head * step2(0.50, 0.14, h.y - 0.1 * h.z) * 0.85);
    c = mix(c, rust, head * (1.0 - step2(0.34, 0.12, length(vec2(h.y + 0.12, h.z - 0.10)))) * step2(0.45, 0.1, abs(h.x)) * 0.8);
    c = mix(c, rust, (1.0 - step2(0.09, 0.05, abs(p.z - 0.26 + p.y * 0.4))) * (1.0 - back) * step2(0.08, 0.05, abs(p.x)) * 0.55);
  } else {                                                       // goldfinch, female
    c = mix(srgb(226., 204., 92.), srgb(156., 142., 82.), back); c = mix(c, srgb(246., 242., 224.), step2(0.32, 0.06, -p.z));
  }
  return c;
}

// The base, edge and tip colors of a feather. row: 0 primaries .. 6 scapulars, 7 tail.
void featherColor(float sp, float row, float order, out vec3 base, out vec3 edge, out vec3 tip) {
  bool flight = row < 1.5, greater = row > 1.5 && row < 2.5, median = row > 2.5 && row < 3.5, tertial = row > 4.5 && row < 5.5, tail = row > 6.5, small = !flight && !greater && !median && !tertial && !tail;
  if (sp < 0.5) { base = srgb(26., 25., 28.); edge = srgb(70., 68., 66.); tip = base;
    if (greater || median) tip = srgb(250., 248., 240.); if (tertial || row == 1.0) edge = srgb(222., 220., 210.);
    if (row > 5.5 && !tail) { base = srgb(240., 192., 22.); edge = base; tip = base; } if (tail) edge = srgb(236., 234., 226.); }
  else if (sp < 1.5) { base = srgb(78., 73., 69.); edge = srgb(142., 134., 124.); tip = base; if (small) { base = srgb(104., 97., 90.); edge = srgb(130., 122., 112.); tip = base; }
    if (tail) { base = srgb(48., 46., 47.); edge = srgb(74., 70., 70.); tip = order > 0.85 ? srgb(236., 234., 230.) : base; } }
  else if (sp < 2.5) { base = srgb(84., 86., 90.); edge = srgb(222., 224., 224.); tip = edge * 0.7; if (small) { base = srgb(134., 133., 126.); edge = srgb(150., 149., 142.); tip = base; } if (tail) { edge = srgb(186., 188., 190.); tip = base; } }
  else if (sp < 3.5) { base = srgb(44., 92., 178.); edge = srgb(104., 150., 218.); tip = base; if (row < 0.5) { base = srgb(38., 56., 98.); tip = srgb(30., 34., 50.); edge = srgb(62., 112., 196.); } }
  else if (sp < 4.5) { base = srgb(150., 92., 50.); edge = srgb(172., 112., 66.); tip = base; }
  else if (sp < 5.5) { base = srgb(100., 78., 64.); edge = srgb(196., 172., 148.); tip = base; if (greater || median) tip = srgb(226., 200., 178.); if (small) { base = srgb(128., 98., 78.); edge = srgb(158., 126., 104.); tip = base; } }
  else if (sp < 6.5) { base = srgb(17., 18., 25.); edge = srgb(38., 40., 55.); tip = srgb(12., 12., 17.); }
  else if (sp < 7.5) { base = srgb(48., 100., 204.); edge = srgb(86., 138., 224.); tip = greater || row == 1.0 || (tail && order > 0.4) || tertial ? srgb(248., 249., 252.) : base; if (small) { base = srgb(84., 122., 200.); edge = srgb(112., 148., 214.); tip = base; } }
  else if (sp < 8.5) { base = srgb(150., 28., 32.); edge = srgb(206., 46., 42.); tip = base; if (small || median) { base = srgb(182., 34., 36.); edge = srgb(204., 48., 46.); tip = base; } if (tail) { base = srgb(186., 26., 30.); edge = srgb(214., 48., 44.); } }
  else if (sp < 9.5) { base = srgb(150., 84., 66.); edge = srgb(200., 84., 60.); tip = base; if (small || median) { base = srgb(166., 128., 98.); edge = srgb(184., 146., 114.); tip = base; } if (tail) { base = srgb(168., 72., 56.); edge = srgb(204., 92., 68.); } }
  else if (sp < 10.5) { base = srgb(58., 61., 72.); edge = srgb(108., 112., 126.); tip = base; if (small) { base = srgb(74., 78., 90.); edge = srgb(88., 92., 106.); tip = base; } if (tail && order > 0.55) { base = srgb(246., 247., 250.); edge = base; tip = base; } }
  else if (sp < 11.5) { base = srgb(250., 250., 250.); edge = base; tip = base; if (row < 0.5) { base = srgb(40., 38., 42.); edge = srgb(120., 116., 114.); tip = base; } if (tertial || row > 5.5 && !tail) { base = srgb(70., 58., 52.); edge = srgb(214., 172., 126.); tip = edge; } if (tail && order < 0.6) { base = srgb(44., 42., 46.); edge = srgb(230., 226., 220.); tip = base; } }
  else { base = srgb(52., 50., 50.); edge = srgb(168., 160., 130.); tip = base; if (greater || median) tip = srgb(236., 216., 160.); if (small) { base = srgb(150., 138., 84.); edge = srgb(170., 158., 100.); tip = base; } if (tail) edge = srgb(210., 206., 190.); }
}

void main() {
  float part = vBird2.x, sp = vBird.x, seed = vBird.y, height;
  float doze = floor(vBird2.w + 0.5) * 0.01, peek = (vBird2.w - floor(vBird2.w + 0.5)) / 0.45;   // peek: one eye opens, -1 left, +1 right
  vec3 V = vec3(0.0, uTilt.x, uTilt.y), N = normalize(vNormal);
  bool under = dot(N, V) < 0.0; if (under) N = -N;
  bool crow = sp > 5.5 && sp < 6.5;
  vec3 albedo; float gloss = 0.0, ao = 1.0, sheenMask = 1.0, crisp = 1.0;   // crisp: feathers larger than a pixel
  if (part < 0.5) {
    height = vTags.w;
    vec3 h = (vLocal - vec3(0.0, 0.175, 0.43)) / 0.205;
    albedo = skinColor(sp, vLocal, h, vTags.y, seed);
    // Fine overlapping body feathers, faded out when they get smaller than a pixel.
    float angle = atan(vLocal.x, vLocal.y + 0.05), px = max(fwidth(vLocal.z) * 20.0, 1e-4), wobble = noise(vec2(angle * 3.0, vLocal.z * 9.0) + seed);
    vec2 g = vec2(angle * 7.0 + wobble, vLocal.z * 20.0 + wobble * 2.2);
    g.x += 0.5 * floor(mod(g.y, 2.0)); float sc = length(vec2(fract(g.x) - 0.5, fract(g.y) * 0.8));
    float down = noise(vec2(angle * 34.0, vLocal.z * 11.0 + seed)) - 0.5;
    float detail = 1.0 - smoothstep(0.25, 0.8, px);
    albedo *= 1.0 + ((0.14 * step2(0.55, 0.25, sc) - 0.09) * (1.0 - 0.7 * vTags.y) + 0.26 * down) * detail;
    N = normalize(N + vec3(down, sc - 0.5, -down) * 0.16 * detail);
    vec3 eyeDir = normalize(vec3(sign(h.x) * 0.80, 0.16, 0.50)); float ring = distance(normalize(h), eyeDir);
    if (vTags.y > 0.5) {
      if (sp > 0.5 && sp < 1.5) albedo = mix(albedo, srgb(240., 236., 228.), step2(0.44, 0.03, 0.68 - ring) * step2(0.07, 0.03, abs(normalize(h).y - eyeDir.y)));
      else albedo *= 1.0 - 0.35 * step2(0.42, 0.05, 0.72 - ring) * (crow ? 0.0 : 1.0);
    }
  } else if (part < 1.5) {
    height = vTags.w; gloss = 0.35; sheenMask = 0.4;
    albedo = sp < 0.5 ? srgb(238., 150., 92.) : sp < 1.5 ? srgb(238., 182., 50.) : sp < 2.5 ? srgb(34., 34., 38.) : sp < 3.5 ? srgb(40., 40., 46.) : sp < 4.5 ? srgb(122., 98., 78.) : sp < 5.5 ? srgb(150., 136., 122.) : sp < 6.5 ? srgb(38., 40., 50.) : sp < 7.5 ? srgb(34., 35., 42.) : sp < 9.5 ? srgb(240., 104., 52.) : sp < 10.5 ? srgb(244., 200., 190.) : sp < 11.5 ? srgb(238., 172., 70.) : srgb(222., 158., 116.);
    albedo *= mix(1.0, 0.72, step2(0.6, 0.3, vTags.y)); if (vTags.z < 0.0) albedo *= 0.75;
  } else if (part < 2.5) {
    height = vTags.w; float lid = 1.15 - 2.3 * max(vBird.z - max(peek * vTags.z, 0.0), 0.0);
    albedo = srgb(16., 12., 12.); gloss = 1.0; sheenMask = 0.0;
    if (vLocal.y > lid) { gloss = 0.0; albedo = skinColor(sp, vec3(0.1, 0.2, 0.5), vec3(vTags.z * 0.8, 0.16, 0.5), 1.0, seed) * 0.8 + 0.015; if (crow) albedo = srgb(86., 92., 114.); }
  } else if (part < 4.5) {
    height = vTags.y; float u = vLocal.x, v = vLocal.y, row = vLocal.z, dist = vTags.w, len = vExtra.y;
    vec3 base, edge, tip; featherColor(sp, row, vTags.x, base, edge, tip);
    albedo = mix(base, edge, smoothstep(0.52, 0.86, abs(v)) * (0.35 + 0.65 * smoothstep(0.1, 0.5, u)) * (v < 0.0 ? 0.55 : 1.0));
    albedo = mix(albedo, tip, smoothstep(0.62, 0.86, u));
    if (sp > 3.5 && sp < 4.5) albedo *= 1.0 - 0.45 * step2(0.5, 0.12, fract(dist * 14.0 + 0.2 * abs(v)));
    if (sp > 6.5 && sp < 7.5 && (row < 2.5 || row > 6.5)) albedo = mix(albedo, srgb(20., 26., 52.), 0.80 * step2(0.66, 0.08, fract(dist * 11.0)) * (1.0 - smoothstep(0.62, 0.8, u)));
    albedo *= 1.0 - 0.30 * smoothstep(0.10, 0.0, abs(v)) * smoothstep(1.0, 0.8, u);       // the quill
    crisp = mix(0.3, 1.0, 1.0 - smoothstep(0.02, 0.055, fwidth(dist)));
    float barb = sin((dist * 90.0 - abs(v) * 6.0) * 3.0); albedo *= 1.0 + 0.05 * barb * (1.0 - smoothstep(0.02, 0.05, fwidth(dist)));
    float covered = row < 1.5 ? 0.17 : row < 2.5 ? 0.095 : row < 3.5 ? 0.05 : row > 6.5 ? 0.10 : 0.0;
    ao = 1.0 - 0.45 * exp(-max(dist - covered, 0.0) * 26.0) * step(0.01, covered);
    ao *= 1.0 - 0.28 * smoothstep(0.75, 1.0, abs(v));
    if (under) { albedo = mix(albedo, vec3(dot(albedo, vec3(0.3, 0.6, 0.1))) * 1.2 + (crow ? 0.0 : 0.10), 0.45); }
  } else {
    height = vTags.w; sheenMask = 0.2; gloss = 0.1;
    albedo = sp < 0.5 ? srgb(196., 134., 104.) : sp < 1.5 ? srgb(110., 84., 60.) : sp < 3.5 ? srgb(56., 54., 58.) : sp < 5.5 ? srgb(138., 104., 82.) : sp < 7.5 ? srgb(38., 40., 50.) : sp < 9.5 ? srgb(126., 74., 66.) : sp < 10.5 ? srgb(150., 112., 104.) : srgb(66., 58., 58.);
  }

  // Birds in a disabled control keep their own colors, only softer. Unrated ones turn gray.
  float soft = dot(albedo, vec3(0.30, 0.60, 0.10));
  if (crow) albedo = mix(albedo, vec3(0.060, 0.066, 0.085), doze * 0.7); else albedo = mix(albedo, mix(vec3(soft), albedo, 0.76) * 0.86 + 0.09, doze);
  float gray = vBird.w, luma = dot(albedo, vec3(0.25, 0.65, 0.10));
  vec3 asleep = crow ? vec3(0.040, 0.043, 0.054) : vec3(0.30 + luma * 0.38);
  albedo = mix(albedo, asleep, gray);

  vec3 L = normalize(vec3(-0.46, 0.80, 0.06));
  float ndl = dot(N, L), ndv = max(dot(N, V), 0.0), facing = 1.0 - ndv;
  float wrap = pow(clamp(ndl * 0.56 + 0.44, 0.0, 1.0), 1.5);
  float ground = mix(0.34, 1.0, smoothstep(-0.05, 0.75, height)); ground = mix(1.0, ground, vBird2.z);
  vec3 key = uKey, sky = uSky, bounce = uBounce;
  vec3 ambient = mix(bounce, sky, N.y * 0.5 + 0.5) + sky * 0.35 * ndv;
  vec3 light = key * wrap * mix(0.75, 1.0, ground) + ambient * ground;
  vec3 color = albedo * light * ao;

  vec3 H = normalize(L + V); float nh = max(dot(N, H), 0.0);
  color += key * gloss * (0.9 * pow(nh, 70.0) + 0.06 * pow(nh, 8.0));
  // Soft fuzz of light along the outline of the down.
  if (!crow) { if (!under || part > 0.5) color += (albedo * 0.7 + 0.05) * sky * pow(facing, 3.0) * 0.8 * ground * (part < 0.5 ? 1.0 : 0.3); }
  else {
    float awake = 1.0 - max(0.72 * gray, 0.35 * doze), above = clamp(N.y * 0.70 - N.z * 0.30 - N.x * 0.45 + 0.30, 0.0, 1.0);
    vec3 sheen = mix(vec3(0.10, 0.24, 0.72), vec3(0.30, 0.18, 0.70), 0.5 + 0.5 * sin(N.x * 4.0 + N.y * 3.0 + vLocal.x * 2.0 + seed));
    float barbs = part > 2.5 && part < 4.5 ? 0.55 + 0.9 * smoothstep(0.9, 0.2, abs(vLocal.y - 0.25)) : 1.0;
    color += sheen * sheenMask * awake * ao * barbs * (0.15 * pow(nh, 7.0) + 0.03 * wrap * facing) * mix(1.0, 1.5, uNight);
    // Moonlight along the back, the crown and the edge of the wing draws the outline of the bird.
    vec3 rim = mix(vec3(0.62, 0.70, 0.86), vec3(0.58, 0.76, 1.16), uNight);
    if (part < 0.5 && under) above = 0.0;
    float edgeLight = pow(facing, 1.7) * above * (part < 1.5 ? 1.0 : 0.62) * mix(0.38, 1.0, crisp);
    color += rim * edgeLight * awake * mix(0.30, 1.5, uNight) * mix(0.6, 1.0, ground) * mix(1.5, 1.0, vBird2.z);
    if (part > 0.5 && part < 1.5 && vTags.z > 0.0) color += rim * 0.30 * smoothstep(0.35, 0.9, N.y) * mix(0.3, 1.0, uNight) * awake;   // the ridge of the beak
  }
  if (part > 1.5 && part < 2.5 && gloss > 0.5) {                // a clear glint in every open eye
    float glint = smoothstep(crow ? 0.70 : 0.86, crow ? 0.86 : 0.95, dot(N, normalize(vec3(-0.42, 0.72, 0.62)))); color = mix(color, vec3(1.0, 1.0, 1.0) * 0.95, glint);
    if (crow) color += vec3(0.05, 0.06, 0.09) * pow(facing, 1.5);
  }
  color = color / (1.0 + 0.10 * color);
  color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));
  outColor = vec4(color, 1.0) * vBird2.y;
}`,Lo=`
precision highp float;
in vec2 aA; in vec4 i0, i1;      // i0: ground x, ground y, size, blur;  i1: yaw, wing opening, strength, body length
uniform vec4 uView; uniform vec2 uTilt;
out vec2 vP; flat out vec4 vI;
void main() {
  vP = aA * (1.7 + i0.w); vI = vec4(i1.y, i0.w, i1.z, i1.w);
  float s = sin(i1.x), c = cos(i1.x); vec2 q = vec2(vP.x * c + vP.y * s, vP.y * c - vP.x * s) * i0.z;
  float sx = i0.x + q.x - uView.x, sy = i0.y + q.y * uTilt.x - uView.y;
  gl_Position = vec4(sx / uView.z * 2.0 - 1.0, 1.0 - sy / uView.w * 2.0, 0.0, 1.0);
}`,Io=`
precision highp float;
in vec2 vP; flat in vec4 vI; uniform vec3 uShade; out vec4 outColor;
float ellipse(vec2 p, vec2 r, float blur) { float d = (length(p / r) - 1.0) * min(r.x, r.y); return 1.0 - smoothstep(-blur, blur, d); }
void main() {
  float blur = 0.10 + vI.y; vec2 p = vP;
  float body = ellipse(p - vec2(0.0, 0.05), vec2(0.30, 0.55), blur);
  float tail = ellipse(p - vec2(0.0, -0.62), vec2(0.12, 0.34), blur * 0.8);
  float x = abs(p.x); float wing = ellipse(vec2(x - 0.55 * vI.x, p.y - 0.12 + 0.18 * x), vec2(0.12 + 0.62 * vI.x, 0.16 + 0.10 * vI.x), blur) * smoothstep(0.05, 0.4, vI.x);
  float a = max(max(body, tail), wing) * vI.z / (1.0 + vI.y * 1.6);
  outColor = vec4(uShade * a, a);
}`,Ai={millet:0,sunflower:1,corn:2,peanut:3,nyjer:4,safflower:5,drop:6,husk:7},ko=`
precision highp float;
in vec2 aA; in vec4 i0, i1;      // i0: place in the world, size;  i1: angle, kind, strength, stretch
uniform vec4 uView; uniform vec2 uTilt;
out vec2 vP; flat out vec4 vI; flat out vec2 vTurn;
void main() {
  float s = sin(i1.x), c = cos(i1.x); vec2 p = aA * vec2(1.8 * max(i1.w, 1.0), 1.8); vP = p; vI = i1; vTurn = vec2(s, c);
  vec2 q = vec2(p.x * c - p.y * s, p.x * s + p.y * c) * i0.w;
  float sx = i0.x + q.x - uView.x, sy = i0.z * uTilt.x - i0.y * uTilt.y + q.y - uView.y;
  float depth = (i0.z + i0.w * 1.2 - (uView.y + uView.w * 0.5) / uTilt.x) * uTilt.y + i0.y * uTilt.x;
  gl_Position = vec4(sx / uView.z * 2.0 - 1.0, 1.0 - sy / uView.w * 2.0, -depth / 4000.0, 1.0);
}`,No=`
precision highp float;
in vec2 vP; flat in vec4 vI; flat in vec2 vTurn; uniform vec3 uKey, uSky, uShade; uniform float uNight; out vec4 outColor;
vec3 srgb(float r, float g, float b) { return pow(vec3(r, g, b) / 255.0, vec3(2.2)); }
// Distance to the outline: 0 in the middle, 1 on the edge.
float shape(vec2 p, float kind) {
  if (kind < 0.5) return length(p / vec2(0.62, 0.52));
  if (kind < 1.5) return length(p / vec2(1.0, 0.50 * (1.0 - 0.42 * p.x)));
  if (kind < 2.5) return pow(pow(abs(p.x / 0.86), 2.6) + pow(abs(p.y / (0.66 * (1.0 + 0.30 * p.x))), 2.6), 1.0 / 2.6);
  if (kind < 3.5) return length(vec2(p.x / 1.15, p.y / (0.56 - 0.17 * exp(-p.x * p.x * 9.0))));
  if (kind < 4.5) return length(p / vec2(0.95, 0.30));
  if (kind < 5.5) return length(p / vec2(0.86, 0.46 * (1.0 - 0.35 * p.x)));
  if (kind < 6.5) return length(p / vec2(0.55 * vI.w, 0.55));
  return length(p / vec2(0.7, 0.26));
}
void main() {
  float kind = vI.y, d = shape(vP, kind), px = max(fwidth(d), 1e-3), inside = 1.0 - smoothstep(1.0 - px, 1.0 + px, d);
  vec2 g = vP / max(d, 0.02) * min(d, 1.0) * min(d, 1.0); float up = sqrt(max(1.0 - min(d, 1.0) * min(d, 1.0), 0.0));
  vec2 slope = vec2(g.x * vTurn.y - g.y * vTurn.x, g.x * vTurn.x + g.y * vTurn.y); vec3 n = normalize(vec3(slope, up * 0.9 + 0.12));
  vec3 L = normalize(vec3(-0.46, -0.66, 0.60)); float light = max(dot(n, L), 0.0), shine = pow(max(dot(n, normalize(L + vec3(0.0, 0.0, 1.0))), 0.0), 40.0);
  if (kind > 5.5 && kind < 6.5) {                                // water: clear in the middle, dark toward the edge, one bright glint
    vec3 body = mix(vec3(0.34, 0.52, 0.62), vec3(0.30, 0.42, 0.62), uNight); float a = inside * mix(0.30, 0.78, smoothstep(0.2, 1.0, d)) * vI.z;
    vec3 c = body * (uSky + uKey * 0.35) + vec3(1.0) * smoothstep(0.35, 1.0, light * light) * 0.65; float glint = smoothstep(0.78, 0.93, light) * inside * vI.z;
    a = max(a, glint); outColor = vec4(pow(clamp(mix(c, vec3(1.0), glint), 0.0, 1.0), vec3(1.0 / 2.2)) * a, a); return;
  }
  vec3 c = kind < 0.5 ? srgb(236., 186., 88.) : kind < 1.5 ? srgb(40., 37., 40.) : kind < 2.5 ? srgb(248., 190., 54.) : kind < 3.5 ? srgb(214., 168., 110.) : kind < 4.5 ? srgb(58., 48., 40.) : kind < 5.5 ? srgb(247., 240., 222.) : srgb(214., 190., 150.);
  if (kind > 0.5 && kind < 1.5) c = mix(c, srgb(236., 230., 216.), smoothstep(0.62, 0.86, abs(sin(vP.y * 7.2 / (1.0 - 0.4 * vP.x)))) * 0.92);
  if (kind > 1.5 && kind < 2.5) c = mix(c, srgb(255., 238., 180.), smoothstep(-0.25, -0.75, vP.x));
  if (kind > 2.5 && kind < 3.5) c *= 1.0 - 0.22 * smoothstep(0.4, 0.9, abs(sin(vP.x * 9.0) * sin(vP.y * 11.0)));
  vec3 color = c * (uKey * (0.18 + 0.82 * light) + uSky * 0.9) + uKey * shine * 0.22; color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));
  // A small soft shadow to the lower right.
  vec2 o = vec2(0.30, 0.38), back = vec2(o.x * vTurn.y + o.y * vTurn.x, o.y * vTurn.y - o.x * vTurn.x); float shade = (1.0 - smoothstep(0.55, 1.45, shape(vP - back, kind))) * 0.42 * (1.0 - inside);
  outColor = vec4(color * inside + uShade * shade, inside + shade) * vI.z;
}`,Es={radius:78,height:30,inner:69},Dr=s=>{let t=Math.min(s/Es.inner,1);return 3+24*(t-.05*Math.sin(t*6*Math.PI))},Uo=`
precision highp float;
in vec2 aA; uniform vec4 uView, uSpot; uniform vec2 uTilt; out vec2 vP;   // uSpot: center of the bowl on the page
void main() { vP = vec2(aA.x * 104.0, aA.y * 82.0); vec2 s = uSpot.xy + vP - uView.xy; gl_Position = vec4(s.x / uView.z * 2.0 - 1.0, 1.0 - s.y / uView.w * 2.0, 0.0, 1.0); }`,Do=`
precision highp float;
in vec2 vP; uniform vec4 uView, uSpot, uWater; uniform vec2 uTilt; uniform vec4 uRings[8]; uniform float uNight, uSamples, uFlat; uniform vec3 uKey, uSky, uBounce, uShade, uStone, uFill, uLine, uPool, uGlaze, uGlow;
out vec4 outColor;                                              // uWater: level, time, liveliness, spring in the middle
const float R = 78.0, H = 30.0, INNER = 69.0; const vec3 L = vec3(-0.497, 0.865, 0.065);
float hash(vec3 p) { p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
// Height of the stone at a distance from the middle: a bowl with three shallow steps, a round rim and a small stone in the center.
float stone(float r) {
  float u = min(r / INNER, 1.0), bowl = 3.0 + 24.0 * (u - 0.05 * sin(u * 18.849556));
  float t = (r - 74.0) / 4.5, rim = H * (1.0 - 0.14 * t * t) ; float outside = H * 0.86 - (r - R) * 5.5;
  float h = r < INNER ? bowl : r < R ? mix(bowl, rim, smoothstep(INNER - 1.0, INNER + 2.5, r)) : outside;
  return max(h, 17.0 * (1.0 - smoothstep(3.2, 7.0, r)));
}
vec3 surface(vec3 p) { float r = length(p.xz), e = 0.6, d = (stone(r + e) - stone(r - e)) / (2.0 * e); vec2 o = p.xz / max(r, 0.01); return normalize(vec3(-o.x * d, 1.0, -o.y * d)); }
// Glaze: the color of the lip outside, that of the recess inside, deeper at its foot, and a line of clay on the crest.
vec3 glaze(vec3 p, float wet) {
  float r = length(p.xz); vec3 c = mix(uFill, uGlaze, smoothstep(INNER - 1.0, INNER + 2.5, r));
  c = mix(c, uPool, 0.75 * (exp(-pow((r - INNER + 6.0) / 7.0, 2.0)) + exp(-pow((r - 7.5) / 4.0, 2.0)) * 0.7) + 0.30 * smoothstep(H - 6.0, 0.0, p.y) * step(R, r));
  c = mix(c, uLine, 0.85 * exp(-pow((r - 74.6) / 0.85, 2.0)) + 0.8 * smoothstep(2.6, 1.6, p.y) * step(R, r)); return mix(c, uPool, wet * 0.35);
}
vec3 rock(vec3 p, float wet) {
  float coarse = noise(p * 0.10 + 3.0), fine = noise(p * 0.55), grain = noise(p * 1.9);
  vec3 c = uStone * (0.80 + 0.26 * coarse + 0.20 * fine + 0.16 * (grain - 0.5)); c = mix(c, c * vec3(0.80, 0.90, 0.72), smoothstep(0.55, 0.85, coarse) * 0.45);
  c *= 1.0 - 0.35 * smoothstep(0.70, 0.78, noise(p * 0.8 + 9.0)); return c * mix(1.0, 0.52, wet);
}
vec3 bump(vec3 p, vec3 n) { float e = 0.7, a = noise(p * 0.55); return normalize(n + 0.55 * vec3(a - noise((p + vec3(e, 0, 0)) * 0.55), a - noise((p + vec3(0, e, 0)) * 0.55), a - noise((p + vec3(0, 0, e)) * 0.55))); }
float lit(vec3 p) { float s = 1.0; for (int i = 1; i < 9; i++) { vec3 q = p + L * (float(i) * 3.4); s = min(s, 0.5 + (q.y - stone(length(q.xz))) * 0.22); } return clamp(s, 0.0, 1.0); }
vec3 shadeRock(vec3 p, float wet) {
  vec3 n = surface(p); if (uFlat < 0.999) n = normalize(mix(bump(p, n), n, uFlat)); float r = length(p.xz), depth = r < INNER ? smoothstep(0.0, H, p.y) : 1.0;
  float ao = mix(0.55, 1.0, depth) * (r > R ? mix(0.42, 1.0, smoothstep(-2.0, 22.0, p.y)) : 1.0), l = max(dot(n, L), 0.0) * lit(p + n * 0.8);
  vec3 light = uKey * l + mix(uBounce, uSky, n.y * 0.5 + 0.5) * ao; vec3 c = vec3(0.0);
  if (uFlat > 0.001) {
    float nh = max(dot(n, normalize(L + vec3(0.0, uTilt.x, uTilt.y))), 0.0); vec3 flat_ = uKey * 0.865 + uSky, warm = 1.0 - 0.36 * uPool / max(max(uPool.r, uPool.g), uPool.b), dim = min(light / flat_, 1.0);
    c = glaze(p, wet) * max(light, flat_ * (1.0 - (1.0 - dim) * warm)) + uGlow * uKey * (0.30 * pow(nh, 70.0) + 0.07 * pow(nh, 11.0)) * (0.3 + 0.7 * ao) * smoothstep(0.0, 0.4, l);
  }
  if (uFlat < 0.999) c = mix(rock(p, wet) * light, c, uFlat);
  return c;
}
// Slope of the water: rings that run out from where something touched it, and a light shiver.
vec2 waves(vec2 p) {
  vec2 s = vec2(0.0); float t = uWater.y;
  for (int i = 0; i < 8; i++) { vec4 w = uRings[i]; vec2 d = p - w.xy; float r = length(d) + 0.01, front = w.z * 34.0, x = r - front; s += d / r * sin(x * 0.95) * exp(-x * x * 0.018) * w.w * exp(-w.z * 1.9) / (1.0 + r * 0.03); }
  float r = length(p) + 0.01; s += p / r * sin(r * 0.80 - t * 9.0) * uWater.w * 0.34 * exp(-r * 0.045);
  s += uWater.z * 0.075 * vec2(sin(p.x * 0.21 + p.y * 0.13 + t * 1.7) + sin(p.y * 0.33 - t * 2.3), cos(p.y * 0.19 - p.x * 0.16 + t * 1.5) + sin(p.x * 0.29 + t * 2.1));
  return s;
}
float caustic(vec2 p) { float t = uWater.y * 0.9; vec2 q = p * 0.115; float c = 0.0; for (int i = 0; i < 3; i++) { q += vec2(sin(q.y * 1.7 + t), cos(q.x * 1.6 - t * 0.8)) * 0.62; c += abs(sin(q.x * 1.3 + q.y)); q *= 1.25; } return pow(clamp(1.35 - c * 0.52, 0.0, 1.0), 3.0); }
vec4 look(vec2 s, out float depthOut) {
  vec4 seen = vec4(0.0); float slope = uTilt.y / uTilt.x, z0 = s.y / uTilt.x; depthOut = 1.0; float level = uWater.x, y = H + 1.0; bool hit = false;
  // Down the line of sight, one pixel at a time, then closer in on the surface.
  for (int i = 0; i < 33; i++) { vec3 p = vec3(s.x, y, z0 + y * slope); if (y < stone(length(p.xz))) { hit = true; break; } y -= 1.0; if (y < 0.0) break; }
  if (hit) { float lo = y, hi = y + 1.0; for (int i = 0; i < 4; i++) { float m = 0.5 * (lo + hi); if (m < stone(length(vec2(s.x, z0 + m * slope)))) lo = m; else hi = m; } y = hi; }
  vec3 w = vec3(s.x, level, z0 + level * slope); float rw = length(w.xz);
  if (level > 3.2 && rw < INNER + 3.0 && stone(rw) < level && (!hit || y <= level + 0.02)) {
    float deep = level - stone(rw);
    vec2 g = waves(w.xz) * smoothstep(0.0, 3.0, deep); vec3 n = normalize(vec3(-g.x, 2.4, -g.y)), v = vec3(0.0, uTilt.x, uTilt.y);
    // The bottom, seen through the bent line of sight.
    vec3 d = refract(-v, n, 0.752); d /= max(-d.y, 0.2); float h = level; vec3 b = w; for (int i = 0; i < 14; i++) { b = w + d * (level - h); if (h < stone(length(b.xz))) break; h -= 1.8; }
    b.y = max(stone(length(b.xz)), 2.0); float far = max(level - b.y, 0.0);
    vec3 bottom = shadeRock(b, 0.55) + mix(uStone, uFill, uFlat) * uKey * caustic(b.xz + g * 5.0) * 0.55 * smoothstep(0.5, 5.0, far) * max(uWater.z, 0.35);
    vec3 tint = mix(vec3(0.10, 0.44, 0.56), vec3(0.05, 0.17, 0.42), uNight); vec3 c = mix(tint * (uSky * 0.9 + uKey * 0.18), bottom, exp(-far * vec3(0.150, 0.070, 0.050) - mix(vec3(0.42, 0.14, 0.06), vec3(0.75, 0.50, 0.25), uNight)));
    vec3 r = reflect(-v, n); float fresnel = 0.05 + 0.95 * pow(1.0 - max(dot(n, v), 0.0), 4.0);
    vec3 sky = mix(mix(vec3(0.72, 0.80, 0.86), vec3(0.93, 0.97, 1.0), clamp(r.y, 0.0, 1.0)), mix(vec3(0.05, 0.07, 0.12), vec3(0.34, 0.44, 0.68), pow(clamp(0.5 - r.x * 0.9 - r.z * 0.3, 0.0, 1.0), 2.0)), uNight);
    c = mix(c, sky, clamp(fresnel * 1.9, 0.0, 0.85));
    float glint = pow(max(dot(r, normalize(vec3(-0.22, 0.66, -0.72))), 0.0), 180.0); c += mix(vec3(1.0), vec3(0.75, 0.88, 1.15), uNight) * glint * 1.3;
    c = mix(c, c + uSky * 0.55, 1.0 - smoothstep(0.0, 1.1, deep));                               // the bright line where water meets stone
    float foam = uWater.w * smoothstep(13.0, 3.0, rw) * smoothstep(0.42, 0.75, noise(vec3(w.xz * 0.55, uWater.y * 5.0))); c = mix(c, vec3(0.92, 0.96, 1.0) * (uSky + uKey * 0.5), foam * 0.8);
    float depth = (uSpot.w + w.z - (uView.y + uView.w * 0.5) / uTilt.x) * uTilt.y + w.y * uTilt.x; depthOut = 0.5 - depth / 8000.0; seen = vec4(c, 1.0);
  } else if (!hit) { vec2 q = (s - vec2(9.0, 8.0)) / vec2(1.0, uTilt.x); float a = (1.0 - smoothstep(R - 14.0, R + 16.0, length(q))) * 0.42 + (1.0 - smoothstep(R - 3.0, R + 9.0, length((s - vec2(2.0, 2.0)) / vec2(1.0, uTilt.x)))) * 0.25; seen = vec4(uShade, -max(a, 1e-4));
  } else {
  vec3 p = vec3(s.x, y, z0 + y * slope); float r = length(p.xz); float wet = r < INNER + 2.0 ? 1.0 - smoothstep(level, level + 3.0, p.y + 1.5 * noise(p * 0.3)) : 0.0;
  float depth = (uSpot.w + p.z - (uView.y + uView.w * 0.5) / uTilt.x) * uTilt.y + p.y * uTilt.x; depthOut = 0.5 - depth / 8000.0;
  seen = vec4(shadeRock(p, wet * 0.8), 1.0);
  }
  return seen;
}
void main() {
  vec4 sum = vec4(0.0); float depth = 1.0, near = 1.0; float e = 0.5 / uSpot.z;
  for (int i = 0; i < 4; i++) { if (float(i) >= uSamples) break; vec2 o = vec2(i == 0 ? -0.375 : i == 1 ? 0.125 : i == 2 ? 0.375 : -0.125, i == 0 ? -0.125 : i == 1 ? -0.375 : i == 2 ? 0.125 : 0.375) * 2.0 * e; float d; vec4 c = look(vP + o, d); near = min(near, d);
    sum += c.a < 0.0 ? vec4(c.rgb * -c.a, -c.a) : vec4(pow(clamp(c.rgb / (1.0 + 0.10 * c.rgb), 0.0, 1.0), vec3(1.0 / 2.2)), 1.0); }
  if (sum.a < 0.004) discard; outColor = sum / uSamples; gl_FragDepth = near;
}`;var Ts=1600,Mn=1400,As=5e3,Jc=["sweep","swirl","dive","scatter","wave","split"],re=Math.PI*2,Oe=(s,t,e)=>{let i=yt((e-s)/(t-s),0,1);return i*i*(3-2*i)},H=(s=0,t=1)=>s+Math.random()*(t-s),se=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-e*i)),Hi=s=>s-re*Math.round(s/re);function Oo(s,t,e,i,n){let r=t+"Speed",o=s[t]-e,a=s[r]||0;if(o===0&&a===0)return;let l=(a+i*o)*n,c=Math.exp(-i*n);a=(a-i*l)*c;let h=(o+l)*c;Math.abs(h)<.0012&&Math.abs(a)<.01&&(h=a=0),s[t]=e+h,s[r]=a,s.moving=!0}var rs=(s,t,e,i)=>{let n=se(s,t,e,i);return Math.abs(n-t)<.0015?t:n},Or=class{constructor(t){let e=Nr[t];Object.assign(this,{species:t,info:e,seed:H(0,100),sizeFactor:H(.95,1.05),scale:1,moving:!0,turnSide:Math.random()<.5?-1:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pitch:e.pitch,roll:0,mode:"fly",home:null,spot:null,wait:0,timeLeft:1,flightTime:1,maneuver:null,exit:null,fold:0,beatPhase:H(0,re),beatSize:1,flare:0,legs:1,tail:.3,tailPitch:0,headYaw:0,headPitch:0,neck:0,puff:1,blink:0,gray:0,doze:0,peek:0,tuck:0,alpha:1,alphaTarget:1,crest:e.crest,sink:.3,gate:null,descent:null,stretch:0,move:"",moveTime:0,moveLength:1,moveSide:1,rest:H(1,14),meal:0,peckTime:0,peckGoal:null,lookYaw:H(-.5,.5),lookPitch:0,glanceTimer:H(0,1),stance:0,hop:0,spotSpeed:0,lastSpotHeight:0,flutter:0,glide:0,age:0,walk:0}),this.scale=e.pixels*this.sizeFactor}},bn=class{constructor(){this.birds=[],this.bits=[],this.heaps=[],this.time=0,this.bag=[],this.lastKind="",this.theme=He.songbirds,this.reduced=!1,this.pace=1,this.breath=!0,this.inAir=0,this.changed=!0,this.pointer={x:-1e4,y:-1e4,moved:0},this.view={left:0,top:0,width:1,height:1},this.windAngle=H(0,re)}wind(t,e){let i=this.time,n=this.windAngle+.6*Math.sin(i*.13)+.3*Math.sin(i*.31+1.7),r=.5+.5*Math.sin((t*Math.cos(n)+e*Math.sin(n))*.004-i*1.5)*Math.sin(i*.7+t*.0011);return[Math.cos(n)*r,Math.sin(n)*r*.6,r]}chooseKind(t){let e=Jc.filter(i=>i!==t&&i!==this.lastKind);return this.lastKind=e[Math.floor(Math.random()*e.length)]}nextSpecies(){if(!this.bag.length){this.bag=[...this.theme.birds];for(let t=this.bag.length-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[this.bag[t],this.bag[e]]=[this.bag[e],this.bag[t]]}}return this.bag.pop()}fits(t,e){return e.species!=null?t.species===e.species:this.theme.birds.includes(t.species)}goal(t){return t.beside||this.spotWorld(t.home,t.spot)}spotWorld(t,e){return[t.x+e.x,e.h||0,(t.y+e.y)/Zt]}settle(t,e,i={}){let n=new Map(e.map(u=>[u.key,u])),r=[];for(let u of t.birds){let m=u.spot&&n.get(u.spot.key);m&&this.fits(u,m)?(u.spot=m,n.delete(m.key)):r.push(u)}for(let u=r.length-1;u>=0;u--){let m=r[u];if(m.mode==="perch")for(let v of n.values()){if(!this.fits(m,v))continue;let y=this.spotWorld(t,v);if(Math.hypot(m.x-y[0],m.y-y[1],m.z-y[2])<5){this.soothe(m),m.spot=v,n.delete(v.key),r.splice(u,1);break}}}if(!n.size&&!r.length)return;let o=i.kind||this.chooseKind(t.lastKind);t.lastKind=o;let a=this.planFlight(o,t,i),l=(u,m,v,y)=>{let p=-1,f=v;for(let x=0;x<u.length;x++){let _=u[x];if(!_||!this.fits(_,y))continue;let S=Math.hypot(_.x-m[0],_.z-m[2],_.y-m[1])*H(.85,1.25);S<f&&(p=x,f=S)}return p},c=[...n.values()],h=[];if(!i.keepOrder)for(let u=c.length-1;u>0;u--){let m=Math.floor(Math.random()*(u+1));[c[u],c[m]]=[c[m],c[u]]}let d=this.birds.filter(u=>!u.home&&u.mode==="fly"&&u.alpha>.5);for(let u of c){let m=this.spotWorld(t,u),v=this.reduced?-1:l(r,m,1e9,u),y;v>=0?(y=r[v],r.splice(v,1)):!this.reduced&&t.visible&&!i.instant&&(v=l(d,m,620,u))>=0?(y=d[v],d.splice(v,1),this.adopt(y,t)):(y=this.callIn(t,u,a,i),h.push(y)),y&&(this.soothe(y),y.spot=u,(y.mode!=="perch"||!y.fresh)&&this.send(y,a,i),y.fresh=!1)}for(let u of r)this.release(u,a)}planFlight(t,e,i){let n=i.angle??H(0,re),r=i.reach??yt(Math.max(e.width,90)*.55,60,170);return{kind:t,angle:n,strength:r*H(.75,1.45),turn:Math.random()<.5?-1:1,spin:H(3.5,6.5),climb:H(.7,1.5),cx:e.x+e.width/2,cz:(e.y+e.height/2)/Zt,straggler:0,order:0,exitAngle:i.exitAngle??(Math.random()<.5?Math.PI:0)+H(-.5,.5),enterSide:i.enterSide??0}}adopt(t,e){t.home=e,e.birds.push(t),t.exit=null}callIn(t,e,i,n){if(this.birds.length>=Ts)return null;let r=new Or(e.species??this.nextSpecies());this.birds.push(r),this.adopt(r,t),r.gray=e.gray||0,r.doze=e.doze||0;let[o,a,l]=this.spotWorld(t,e);if(this.reduced||n.instant||!t.visible||n.onSpot)return Object.assign(r,{x:o,y:a,z:l,mode:"perch",fold:n.onSpot?0:1,legs:0,yaw:e.yaw||0,fresh:!0,tuck:e.tuck||0}),this.reduced&&(r.alpha=0,r.alphaTarget=1),r;let c=this.view,h=o-c.left,d=i.enterSide||(h+H(-160,160)<c.width/2?-1:1);i.enterSide=i.enterSide||d;let u=r.scale*3+H(0,150);r.x=d<0?c.left-u:c.left+c.width+u,r.y=H(50,210),r.z=l+(H(-120,120)+Math.sin(i.angle)*160)/Zt;let m=l*Zt-c.top,v=Math.abs(o-r.x);return!n.grand&&m<v*.62&&(r.x=o+H(-190,190)+Math.cos(i.angle)*160,r.y=(m+u)/ke*.55+40,r.z=l-(m+u)*.55/Zt),r.vx=(o-r.x)*1.1,r.vy=0,r.vz=(l-r.z)*1.1,r.yaw=Math.atan2(r.vx,r.vz),r.pitch=0,r.fromAfar=!0,r}send(t,e,i={}){if(this.reduced)return;let[n,r,o]=this.goal(t),a=Math.hypot(n-t.x,r-t.y,o-t.z),l=yt((t.scale-21)/11,0,1),c=i.quick||0;e.order++;let h=.02+l*.09+H(0,.11),d=.52+a/1900+l*.06+H(0,.14);t.fromAfar&&(h=0,d=(i.grand?yt(.62+a/1500,.75,1.5):yt(.5+a/1900,.58,.9))+H(0,.14)+l*.05,t.fromAfar=!1),e.kind==="wave"&&(h+=yt((t.x-t.home.x)/Math.max(t.home.width,1),0,1)*.12),e.straggler<2&&e.order>4&&Math.random()<.1&&(e.straggler++,h+=H(.14,.26),d+=.08),c&&(h*=.3,d=Bt(d,.34+a/1700,c)),i.delay&&(h+=i.delay(t.spot)),t.mode==="ready"?t.wait=Math.min(t.wait,h):(t.wait=t.mode==="perch"?h:0,t.mode=t.mode==="perch"?"ready":"fly");let u=yt(a/90,.35,1),m=n-t.x;t.descent=null,t.sink=Bt(.34,.27,c)+l*.03+H(0,.04),t.gate=[-Math.sign(m||H(-1,1))*H(6,30)*u,H(20,34)*Bt(1,.7,c)*(1+l*.2),-H(8,24)*u/Zt],t.timeLeft=t.flightTime=Math.max(d,t.sink+.24);let v=yt(a/200,.35,1.6);t.maneuver={kind:e.kind,angle:e.angle,strength:e.strength*v*H(.75,1.25)*(c?.4:1),turn:e.turn,spin:e.spin,climb:e.climb*H(.8,1.25),phase:H(-.35,.35),own:H(0,re),side:Math.random()<.5?-1:1,cx:e.cx,cz:e.cz}}release(t,e){let i=t.home;if(i){let h=i.birds.indexOf(t);h>=0&&i.birds.splice(h,1)}if(this.soothe(t),t.home=null,t.spot=null,t.descent=null,this.reduced){t.mode="fade",t.alphaTarget=0;return}if(i&&!i.visible){t.mode="gone";return}let n=this.view,r=e.exitAngle+H(-.3,.3),a=(Math.cos(r)>=0?1:-1)>0?n.left+n.width+90:n.left-90,l=Math.abs(a-t.x);t.exit=[a,H(140,320),t.z+Math.sin(r)*l*.5-H(40,260)];let c=yt((t.scale-21)/11,0,1);t.wait=t.mode==="perch"?.01+c*.07+H(0,.12):0,t.mode=t.mode==="perch"?"ready":"fly",e.straggler<2&&Math.random()<.08&&t.wait&&(e.straggler++,t.wait+=H(.2,.4)),t.timeLeft=t.flightTime=.75+l/1250+H(0,.25),t.maneuver={kind:e.kind,angle:e.angle,strength:e.strength*1.5*H(.8,1.3),turn:e.turn,spin:e.spin,climb:e.climb,phase:H(-.35,.35),own:H(0,re),side:Math.random()<.5?-1:1,cx:e.cx,cz:e.cz}}takeOff(t){let e=t.maneuver,i=H(150,230)*(t.exit?1.25:1)*yt(t.flightTime/.7,.45,1.1);t.mode="fly",t.vy+=i;let n=90,r=e.angle+H(-.3,.3);e.kind==="scatter"?(r=Math.atan2(t.z-e.cz,t.x-e.cx)+H(-.5,.5),n=250):e.kind==="swirl"?(r=Math.atan2(t.z-e.cz,t.x-e.cx)+e.turn*1.4,n=190):e.kind==="dive"&&(t.vy+=130,n=40),n*=yt(t.flightTime/.7,.3,1.1),t.vx+=Math.cos(r)*n,t.vz+=Math.sin(r)*n}detour(t,e){let i=t.maneuver,n=i.strength*e*e,r=[0,0,0];if(i.kind==="sweep")r[0]=Math.cos(i.angle)*n*1.7,r[2]=Math.sin(i.angle)*n*1.7,r[1]=n*.5;else if(i.kind==="swirl"){let o=i.angle+i.phase+i.turn*i.spin*(1-e);r[0]=Math.cos(o)*n*1.6,r[2]=Math.sin(o)*n*1.8,r[1]=n*.7}else i.kind==="dive"?(r[1]=n*2.5*i.climb,r[0]=Math.cos(i.own)*n*.35):i.kind==="scatter"?(r[0]=Math.cos(i.own)*n*1.9,r[2]=Math.sin(i.own)*n*1.9,r[1]=n*(.4+.6*i.climb)):i.kind==="wave"?(r[1]=n*(1+.9*Math.sin(e*9+t.x*.02)),r[2]=Math.sin(e*7+t.x*.015)*n*.9):(r[0]=-Math.sin(i.angle)*i.side*n*1.9,r[2]=Math.cos(i.angle)*i.side*n*1.9,r[1]=n*.6);return r}step(t){this.time+=t;let e=56,i=new Map,n=this.birds;this.inAir=0,this.odd=!this.odd,this.watchPointer(t);for(let r of n)if(r.mode==="fly"){this.inAir++;let o=Math.floor(r.x/e)*4096+Math.floor(r.z/e),a=i.get(o);a?a.push(r):i.set(o,[r])}this.busy=!1;for(let r=0;r<n.length;r++){let o=n[r];if(o.age+=t,o.moving=!1,o.mode==="ready"&&(o.wait-=t,o.wait<=0&&this.takeOff(o)),o.mode==="fly")this.fly(o,t,i,e,(r&1)===(this.odd?1:0)),o.moving=!0;else if(o.mode==="perch"&&o.home&&!o.home.visible){this.soothe(o);let c=this.spotWorld(o.home,o.spot);o.x=c[0],o.y=c[1],o.z=c[2],o.meal=0}else o.mode!=="gone"&&this.perch(o,t);o.alpha!==o.alphaTarget&&(o.alpha=yt(o.alpha+Math.sign(o.alphaTarget-o.alpha)*t/.22,0,1),o.moving=!0),o.mode==="fade"&&o.alpha<=0&&(o.mode="gone");let a=o.spot&&o.spot.gray||0,l=o.spot&&o.spot.doze||0;o.gray!==a&&(o.gray=rs(o.gray,a,6,t),o.moving=!0),o.doze!==l&&(o.doze=rs(o.doze,l,4,t),o.moving=!0),(o.moving||o.mode==="gone")&&(this.changed=!0,(o.mode==="fly"||o.mode==="ready"||o.mode==="perch"&&o.meal>0||o.hop||o.spot?.fly)&&(this.busy=!0))}this.stepBits(t),n.some(r=>r.mode==="gone")&&(this.birds=n.filter(r=>r.mode!=="gone"))}addSeeds(t,e,i=this.theme.seed){if(!this.reduced){for(let[n,r,o=0]of e){let a=i[Math.floor(Math.random()*i.length)];this.bits.length<Mn&&this.bits.push({control:t,x:n,z:r/Zt,y:o,ground:o,size:Vi[a]*H(.9,1.12),kind:Ai[a],angle:H(0,re),alpha:1,stretch:1,drop:H(8,24),age:0,seed:!0})}this.changed=!0}}clearSeeds(t){for(let e of this.bits)e.control===t&&e.seed&&(e.gone=!0)}splash(t,e,i,n,r){if(!this.reduced)for(let o=0;o<n&&this.bits.length<Mn;o++){let a=H(0,re),l=H(.25,1)*r;this.bits.push({x:t,y:e,z:i,vx:Math.cos(a)*l*.6,vy:l*H(.8,1.5),vz:Math.sin(a)*l*.6,size:H(1,2.2),kind:Ai.drop,angle:0,alpha:1,stretch:1,age:0,floor:e-2})}}stepBits(t){let e=this.bits;if(!e.length)return;let i=!1;e.some(n=>!n.seed||n.drop>0||n.gone)&&(this.busy=!0);for(let n of e)if(n.age+=t,n.seed)n.drop>0&&(n.fall=(n.fall||60)+900*t,n.drop=Math.max(0,n.drop-n.fall*t),this.changed=!0),n.gone?(n.alpha-=t/.12,this.changed=!0,n.alpha<=0&&(n.dead=i=!0)):(n.age>1.6&&!n.control.birds.some(r=>r.mode!=="perch"||r.meal>0)&&Math.random()<t*9||n.age>9)&&(n.gone=!0);else{this.changed=!0,n.vy-=640*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t;let r=n.vx,o=n.vz*Zt-n.vy*ke;n.angle=Math.atan2(o,r),n.stretch=1+Math.min(Math.hypot(r,o)/210,2.2),(n.y<n.floor||n.age>3)&&(n.dead=i=!0,n.onLand?.(n))}i&&(this.bits=e.filter(n=>!n.dead))}beginDescent(t,e){let i=t.sink,n=[t.x-e[0],Math.max(t.y-e[1],0),t.z-e[2]],r=[t.vx,t.vy,t.vz],o=n.map((a,l)=>l===1?yt(r[1]*i,-2.6*a,0):a<0?yt(r[l]*i,0,-2.6*a):yt(r[l]*i,-2.6*a,0));t.descent={rel:n,start:o,end:[0,-.35*n[1],0],T:i,t:0}}descend(t,e,i){let n=t.descent;n.t=Math.min(n.t+e,n.T),t.timeLeft=n.T-n.t;let r=n.t/n.T,o=(1+2*r)*(1-r)*(1-r),a=r*(1-r)*(1-r),l=r*r*(r-1),c=x=>n.rel[x]*o+n.start[x]*a+n.end[x]*l,h=i[0]+c(0),d=i[1]+c(1),u=i[2]+c(2),m=1/Math.max(e,.001),v=(h-t.x)*m,y=(u-t.z)*m,p=(v-t.vx)*m,f=(y-t.vz)*m;return t.x=h,t.z=u,t.y=d,t.vx=v,t.vy=0,t.vz=y,[p,f]}fly(t,e,i,n,r){let o=e>.012?2:1,a=e/o,l=0,c=0,h=0;if(r&&!t.descent){let nt=0,Y=0,ht=0,et=0,mt=Math.floor(t.x/n),z=Math.floor(t.z/n),it=t.scale*1.7,wt=t.x-mt*n<n/2?-1:0,Tt=t.z-z*n<n/2?-1:0;for(let At=wt;At<wt+2;At++)for(let Ut=Tt;Ut<Tt+2;Ut++){let qt=i.get((mt+At)*4096+z+Ut);if(qt)for(let Nt of qt){if(Nt===t)continue;let Ot=t.x-Nt.x,oe=t.y-Nt.y,Ht=t.z-Nt.z,X=Ot*Ot+oe*oe+Ht*Ht;if(X>it*it||X<1e-4)continue;let be=Math.sqrt(X),kt=(1-be/it)/be;if(nt+=Ot*kt,Y+=oe*kt,ht+=Ht*kt,++et>7)break}}t.pushX=nt,t.pushY=Y,t.pushZ=ht}let d=t.pushX||0,u=t.pushY||0,m=t.pushZ||0,[v,y]=this.wind(t.x,t.z),p=!!t.home&&!t.aloft,f,x=0,_=0,S=0,T=p?this.goal(t):null,I=t.gate;if(p?(f=[T[0]+I[0],T[1]+I[1],T[2]+I[2]],x=-I[0]/t.sink,_=-I[1]/t.sink*.8,S=-I[2]/t.sink):t.aloft||(f=t.exit,x=Math.sign(f[0]-t.x)*620,_=40),t.aloft)[l,h]=this.circle(t,e);else if(t.descent)[l,h]=this.descend(t,e,T);else for(let nt=0;nt<o;nt++){t.timeLeft-=a;let Y=p?t.timeLeft-t.sink:t.timeLeft,ht=p?t.flightTime-t.sink:t.flightTime,et=Math.max(Y,.07),mt=yt(Y/ht,0,1),z=this.detour(t,mt),it=Oe(.05,.4,Y);l=6*(f[0]+z[0]-t.x-t.vx*et)/(et*et)-2*(x-t.vx)/et,c=6*(f[1]+z[1]-t.y-t.vy*et)/(et*et)-2*(_-t.vy)/et,h=6*(f[2]+z[2]-t.z-t.vz*et)/(et*et)-2*(S-t.vz)/et;let wt=Math.hypot(l,c,h),Tt=5200+9e3*(1-it)+Math.max(0,.9-t.flightTime)*9e3;if(wt>Tt){let Ot=Tt/wt;l*=Ot,c*=Ot,h*=Ot}l+=(d*2300+v*520)*it,c+=u*2300*it,h+=(m*2300+y*520)*it;let At=p?T[1]+I[1]*.6:t.scale*.35;if(t.y<At&&it>.2&&(c+=(At-t.y)*420-Math.min(t.vy,0)*14),t.vx+=l*a,t.vy+=c*a,t.vz+=h*a,t.x+=t.vx*a,t.y+=t.vy*a,t.z+=t.vz*a,Y>0)continue;if(!p)break;let Ut=t.x-T[0],qt=t.y-T[1],Nt=(t.z-T[2])*Zt;if(Math.abs(Ut)<60&&qt>I[1]*.4&&qt<I[1]*2.4&&Nt<3&&Nt>-60&&t.vy<30){this.beginDescent(t,T);break}t.timeLeft=t.sink}if(!p&&!t.aloft){let nt=this.view,Y=t.z*Zt-t.y*ke,ht=70;if(t.x<nt.left-ht||t.x>nt.left+nt.width+ht||Y<nt.top-ht||Y>nt.top+nt.height+ht){t.mode="gone";return}t.timeLeft<=0&&(t.timeLeft=.4,t.exit=[t.x+Math.sign(t.vx||1)*500,t.y+40,t.z])}else p&&t.descent&&t.timeLeft<=0&&(t.mode="perch",t.descent=null,t.vx=t.vy=t.vz=0,t.move="",t.rest=H(1.5,12),t.stance=0,t.lastSpotHeight=t.spot.h||0,t.y=T[1],t.headYawSpeed=t.headPitchSpeed=0,t.lookYaw=H(-.6,.6),t.lookPitch=0,t.stepX=t.stepZ=0,t.beside||this.beginMeal(t));t.stretch=se(t.stretch,t.descent?.1:0,14,e);let P=Math.hypot(t.vx,t.vz),G=p?1-Oe(.1,.3,t.timeLeft):0,b=P>25?Math.atan2(t.vx,t.vz):t.yaw,C=p&&t.timeLeft<.16?t.spot.yaw||0:b;t.yaw=Hi(t.yaw+Hi(C-t.yaw)*(1-Math.exp(-e*(P>200?16:11))));let J=l*Math.cos(t.yaw)-h*Math.sin(t.yaw);t.roll=se(t.roll,yt(-J/1500,-1.15,1.15)*(1-G),11,e),t.pitch=se(t.pitch,Bt(yt(Math.atan2(t.vy,P+60)*.75+.12,-.95,.95),.98,G),15,e),t.flare=se(t.flare,G,22,e);let dt=t.flightTime-t.timeLeft,at=yt(.62+t.vy/260+(dt<.25?.5:0)+G*.6,0,1.15),D=dt>.3&&t.timeLeft>.32&&t.vy<60;t.glide=se(t.glide,D&&Math.sin(this.time*(t.scale>28?3.1:5.5)+t.seed)>(t.scale>28?0:.25)?1:0,14,e),t.beatSize=se(t.beatSize,Bt(.55+.5*at,.05,t.glide),16,e),t.beatPhase+=re*t.info.beat*(.78+.45*at)*e;let q=t.scale>28?0:t.glide*.35;t.fold=se(t.fold,Math.max(q,0),22,e),t.legs=se(t.legs,p&&t.timeLeft<.26?-1:1,18,e),t.tail=se(t.tail,.14+.62*G+Math.abs(t.roll)*.22+(dt<.2?.3:0),14,e),t.tailPitch=se(t.tailPitch,-.1-.5*G,12,e),t.headYaw=se(t.headYaw,yt(-t.roll*.35,-.5,.5),10,e),t.headPitch=se(t.headPitch,-.08-.25*G,10,e),t.neck=se(t.neck,0,12,e),t.puff=se(t.puff,.92,10,e),t.tuck=se(t.tuck,0,14,e),t.blink=0,t.flutter=0,t.peek=0,t.hop=0,t.crest=se(t.crest,t.info.crest*Bt(.45,1,G),8,e)}perch(t,e){let i=t.spot||{},n=i.fly?1:0,r=this.reduced;t.home&&t.spot&&t.mode==="perch"&&this.stay(t,i,e);let o=i.gray||0,a=Math.max(o,i.doze||0),l=i.doze&&t.seed%5<1.5,c=i.tuck||(i.doze&&!l?1:0),h=a||c,d=i.pitch??t.info.pitch,u=d,m=0,v=1,y=1.04,p=.07,f=t.info.tailUp,x=t.lookYaw,_=t.lookPitch,S=8.5,T=0,I=(i.yaw||0)+t.stance,P=9,G=t.meal>0&&t.mode==="perch"&&!h&&!r?this.dine(t,e):0;if(G===1){let at=t.peckDown;u=Bt(d*.8,i.pitch?-.12:-.6,at),_=Bt(-.25,i.pitch?-1.3:-1.05,at),x=0,S=22,f+=.14*at,P=20,I=t.peckYaw}else if(G===2)_=t.swallow-t.mealPause<.32?.38:t.lookPitch,x=t.swallow-t.mealPause<.25?0:t.lookYaw,S=12;else{!n&&!r&&this.idle(t,e,h,i);let at=t.move?yt(t.moveTime/t.moveLength,0,1):0,D=Math.sin(at*Math.PI)**2,q=Oe(0,.22,at)*(1-Oe(.78,1,at));if(t.move==="preen")x=Bt(x,t.moveSide*2.2,q),_=Bt(_,-.5+.13*Math.cos(at*re*3),q),S=7.5,v=1-.06*q,y+=.05*q;else if(t.move==="fluff")y+=.15*D,p+=.18*D,v=1-.08*D;else if(t.move==="stretch")v=1-.4*D,u-=.22*D,p+=.28*D;else if(t.move==="snack"){let Y=q*(.5-.5*Math.cos(at*re*3));u=Bt(d,-.35,Y),_=-.85*Y,x=0,S=14,P=12}else if(t.move==="flick")f+=.26*D;else if(t.move==="sip"){let Y=Oe(.02,.2,at)*(1-Oe(.34,.5,at)),ht=Oe(.45,.62,at)*(1-Oe(.85,1,at));u=d-(d+.62)*Y+.12*ht,_=-.95*Y+.75*ht,x=0,S=16}else if(t.move==="bathe"){let Y=q*(.5+.5*Math.cos(at*re*3+Math.PI));u=d-.75*q,_=-.5*Y,v=1-.5*q,y+=.12*q,T=-.3*q,t.beatPhase+=re*5.5*e,m=.1*q*Math.sin(at*re*5)}else t.move==="shake"&&(m=.22*q*Math.sin(t.moveTime*44),y+=.18*q,v=1-.2*q,P=40);let nt=t.move==="peek"?q:0;if(t.peek!==nt&&(t.peek=rs(t.peek,nt,18,e),t.moving=!0),i.look&&(x=yt(Hi(-I)+t.lookYaw*.15,-1.6,1.6),_=.4),a){let Y=t.info.long>1;x=Math.sin(t.seed*7)*.5,_=(Y?-.3:-.55)+.25*t.peek,u=Y?.72:u-.12,S=6}h&&(y=1.13+(t.move==="fluff"?.1*D:0)+(a&&!r&&this.breath?.03*Math.sin(this.time*(1.5+t.seed%1*.3)+t.seed):0))}if(t.tuck!==c&&(t.tuck=rs(t.tuck,c,7,e),t.moving=!0),t.tuck>0){let at=t.seed%2<1?1:-1;x=Bt(x,at*2.75,t.tuck),_=Bt(_,-.35,t.tuck),u=Bt(u,i.pitch??.35,t.tuck)}t.mode==="ready"&&(u-=.25,T=-.16,v=.8,y=.96,P=20);let b=Math.max(t.flutter,n);b>.02?(t.beatPhase+=re*t.info.beat*1.15*e,t.beatSize=se(t.beatSize,n?.95:.8,10,e),v=Math.min(v,1-(1-(1-b)**2)),t.moving=!0):t.move==="bathe"&&(t.beatSize=.55,t.moving=!0),n&&(u=.35);let C=(at,D,q)=>{if(t[at]!==D){let nt=t[at];t[at]=rs(nt,D,q,e),Math.abs(t[at]-nt)>1e-5&&(t.moving=!0)}};C("fold",v,n?20:13),C("flare",n?.35:0,9),C("legs",n?-.8:0,20),C("stretch",T,t.mode==="ready"?20:11),C("tail",p+.4*b,14),C("tailPitch",f,13),C("puff",y,14),C("neck",Math.max(a*(t.info.long>1?.45:.8),t.tuck,.25),9),C("pitch",u,P),C("roll",m,P*1.6),C("crest",t.info.crest*(h?.6:1),6);let J=Hi(I-t.yaw);Math.abs(J)>.002?(t.yaw=Hi(t.yaw+J*(1-Math.exp(-e*(G===1?14:8)))),t.moving=!0):t.yaw=Hi(I),Oo(t,"headYaw",yt(x,-2.8,2.8),S,e),Oo(t,"headPitch",_,S,e);let dt=a>.5||t.tuck>.5||t.blinkTime>0&&!r?1:0;t.blinkTime=Math.max(0,(t.blinkTime||0)-e),t.blink!==dt&&(t.blink=dt,t.moving=!0)}stay(t,e,i){let n=this.goal(t),r=n[0]+(t.stepX||0)-t.x,o=n[2]+(t.stepZ||0)-t.z,a=Math.hypot(r,o);if(e.glue)(a>.01||t.y!==n[1])&&(t.x+=r,t.z+=o,t.y=n[1],t.moving=!0);else{if(a>(e.reach||30))return this.send(t,this.planFlight(this.chooseKind(""),t.home,{reach:40}),{quick:1});if(a>.02){let d=Math.min(a,(26+a*7)*i);t.x+=r/a*d,t.z+=o/a*d,t.moving=!0,a>4?(t.walk+=d,t.hop=Math.abs(Math.sin(t.walk/t.scale*5.2))*t.scale*.05):t.hop*=.8}else t.hop&&(t.hop=t.hop<.05?0:t.hop*.7,t.moving=!0)}!e.glue&&t.y!==n[1]&&(t.y=Math.abs(t.y-n[1])<.02?n[1]:se(t.y,n[1],26,i),t.moving=!0);let l=e.h||0,c=(l-t.lastSpotHeight)/Math.max(i,.001);t.lastSpotHeight=l,t.spotSpeed=Math.abs(c)+Math.abs(t.spotSpeed)<.5?0:se(t.spotSpeed,c,14,i);let h=e.fly?1:yt((Math.abs(t.spotSpeed)-70)/120,0,.7);t.flutter=h===0&&t.flutter<.01?0:se(t.flutter,h,12,i)}beginMeal(t,e=H(0,.12)){let i=t.home.meal;if(!i||!t.home.feeds||this.reduced){t.meal=0;return}i.start??=this.time;let n=i.start+i.length;t.late=Math.random()<.25,t.meal=1,t.mealEnd=Math.max(this.time+Math.min(1.1,i.length),n+(t.late?H(.1,.6):H(-.28,.02)*i.length)),t.pecks=Math.floor(H(2,5)),t.peckLength=H(.28,.4),t.peckTime=-e,t.peckGoal=null,t.mealPause=0,t.peckDown=0,t.pecked=!1}endMeal(t){t.meal=0,t.peckDown=0,t.peckGoal=null,t.mealPause=0,t.stepX=t.stepZ=0,t.stance=0,t.rest=H(1.5,10)}dine(t,e){let i=t.home,n=i.meal;if(t.moving=!0,!i.feeds)return this.endMeal(t),0;if(t.mealPause>0){if(t.mealPause-=e,t.mealPause>0)return 2;if(this.time>t.mealEnd||!i.feeds)return this.endMeal(t),0;t.pecks=Math.floor(H(2,5)),t.peckLength=H(.28,.4),t.peckTime=0,t.peckGoal=null}if(!t.peckGoal){if(t.peckGoal=this.nextSeed(t),!t.peckGoal)return this.endMeal(t),0;let o=t.peckGoal,a=i.x+o.x-t.x,l=i.y/Zt+o.z-t.z,c=t.spot.yaw||0,h=t.spot.pitch?.18:t.info.long>1?.45:.75;t.peckYaw=Math.hypot(a,l)<4?c+t.stance:c+yt(Hi(Math.atan2(a,l)-c),-h,h)}t.peckTime+=e;let r=t.peckTime/t.peckLength;if(t.peckDown=r<0?0:Oe(0,.38,r)*(1-Oe(.58,1,r)),r>.45&&!t.pecked){t.pecked=!0;let o=t.peckGoal,a=n.total*(this.time-n.start)/n.length;!o.gone&&n.eaten<a&&(o.gone=!0,n.eaten++,Math.random()<.4&&o.kind!==Ai.millet&&this.bits.push({x:i.x+o.x,y:o.y+2,z:i.y/Zt+o.z,vx:H(-40,40),vy:H(50,110),vz:H(-30,30),size:1.7,kind:Ai.husk,angle:0,alpha:1,stretch:1,age:0,floor:o.y-1}))}return r<1||(t.peckTime=0,t.pecked=!1,t.peckGoal=null,t.peckLength=H(.28,.4),--t.pecks>0&&this.time<t.mealEnd+.3)?1:(t.mealPause=H(.45,.95)*Math.min(1,n.length/2),t.swallow=t.mealPause,t.lookYaw=yt((Math.random()<.5?-1:1)*H(.25,.95),-1,1),t.lookPitch=H(0,.15),Math.random()<.5&&(t.stance=H(-.28,.28),t.spot.glue||(t.stepX=H(-.1,.1)*t.scale,t.stepZ=H(-.07,.07)*t.scale)),2)}nextSeed(t){if(t.home.seedFor)return t.home.seedFor(t);let e=null,i=1e9,n=t.scale*1.55;for(let r of this.bits){if(!r.seed||r.gone||r.control!==t.home)continue;let o=Math.hypot(r.control.x+r.x-t.x,(r.control.y/Zt+r.z-t.z)*.8);if(o>n)continue;let a=o*H(.6,1.4)+(r.wanted&&r.wanted!==t&&r.wanted.peckGoal===r?n*.5:0);a<i&&(e=r,i=a)}return e&&(e.wanted=t),e}start(t,e,i){t.move=e,t.moveTime=0,t.moveLength=i,t.moveSide=Math.random()<.5?-1:1}idle(t,e,i,n){t.move&&(t.moving=!0,t.moveTime+=e,t.moveTime>=t.moveLength&&(t.move=""));let r=this.pointer;if(!i&&!n.look&&(t.glanceTimer-=e)<0){let c=r.x-t.x,h=r.y-(t.z*Zt-t.y*ke),d=c*c+h*h;if(t.glanceTimer=H(.7,2.2)*this.pace,d<28900&&d>64&&this.time-r.moved<5){let u=Hi(Math.atan2(c,h/Zt)-t.yaw);if(Math.abs(u)<2){let m=t.lookYaw+yt(yt(u,-1.5,1.5)-t.lookYaw,-1.2,1.2),v=t.home;Math.abs(m-t.lookYaw)>.3&&v&&this.time-(v.glancedAt||0)<.16?t.glanceTimer=H(.1,.5):Math.abs(m-t.lookYaw)>.3&&(v&&(v.glancedAt=this.time),t.lookYaw=m,t.lookPitch=.08,t.move==="preen"&&(t.move=""),t.watching=!0)}}else t.watching&&(t.watching=!1,t.lookYaw=H(-.6,.6),t.lookPitch=0)}if(t.move||(t.rest-=e)>0||this.pace>1&&this.time%6>2.2)return;let o=t.home,a=o?o.birds.reduce((c,h)=>c+(h.move&&h.move!=="shake"?1:0),0):0;if(o&&a>=Math.max(1,Math.round(o.birds.length*.12))){t.rest=H(.6,3);return}let l=Math.random();if(t.rest=H(7,22)*this.pace,Math.random()<.5&&(t.blinkTime=.13),n.wet)return t.rest=H(1.4,4.5),this.start(t,n.wet,n.wet==="sip"?H(1.3,1.7):H(1.2,1.6));if(n.snack&&l<.6)return t.rest=H(4,9)*this.pace,this.start(t,"snack",H(1.5,2));if(i)return l<.35?this.start(t,"fluff",H(1.2,1.7)):l<.75?this.start(t,"peek",H(1.4,2.4)):t.stance=H(-.25,.25);l<.46?(t.lookYaw=yt(t.lookYaw+(Math.random()<.5?-1:1)*H(.4,1.1),-1.1,1.1),t.lookPitch=H(-.12,.2)):l<.6?t.stance=H(-.35,.35):l<.76?this.start(t,"preen",H(1.8,2.8)):l<.88?this.start(t,"fluff",H(1,1.5)):l<.94?this.start(t,"stretch",H(1.1,1.5)):this.start(t,"flick",.7)}};var Fo=({THEMES:s,CLEAN:t,SEED_SIZE:e})=>{let i=(E,k,F)=>E<k?k:E>F?F:E,n=(E,k,F)=>E+(k-E)*F,r=(E,k,F)=>{let M=i((F-E)/(k-E),0,1);return M*M*(3-2*M)},o=Math.PI*2,a=(E,k)=>(...F)=>Object.assign(k(...F),{plan:[E,F]}),l=a("roundRect",(E,k,F,M,g)=>{let R=(B,U)=>{let O=Math.abs(B-E-F/2)-F/2+g,W=Math.abs(U-k-M/2)-M/2+g;return Math.hypot(Math.max(O,0),Math.max(W,0))+Math.min(Math.max(O,W),0)-g},A=[],N=Math.max(6,Math.round(g/2.5));for(let[B,U,O]of[[E+F-g,k+g,-.5],[E+F-g,k+M-g,0],[E+g,k+M-g,.5],[E+g,k+g,1]])for(let W=0;W<=N;W++){let pt=(O+W/N*.5)*Math.PI;A.push([B+Math.cos(pt)*g,U+Math.sin(pt)*g])}return R.loops=[d(A)],R.rect=[E,k,F,M,g],R}),c=(E,k,F)=>l(E-F,k-F,2*F,2*F,F),h=a("heart",(E,k)=>{let F=[];for(let R=0;R<88;R++){let A=R/88*o,N=Math.sin(A);F.push([E/2+16*N*N*N/33*E,k*.42-(13*Math.cos(A)-5*Math.cos(2*A)-2*Math.cos(3*A)-Math.cos(4*A))/30.5*k])}let g=(R,A)=>{let N=1e9,B=!1;for(let U=0,O=87;U<88;O=U++){let[W,pt]=F[O],[vt,tt]=F[U],st=vt-W,ot=tt-pt,lt=i(((R-W)*st+(A-pt)*ot)/(st*st+ot*ot),0,1),xt=R-W-st*lt,ut=A-pt-ot*lt;N=Math.min(N,xt*xt+ut*ut),pt>A!=tt>A&&R<st*(A-pt)/ot+W&&(B=!B)}return Math.sqrt(N)*(B?-1:1)};return g.loops=[d(F)],g});function d(E){let k=[],M=0;for(let R=0;R<E.length;R++){let A=E[R],N=E[(R+1)%E.length],B=Math.hypot(N[0]-A[0],N[1]-A[1]);if(B<1e-6)continue;let U=M;for(;U<B;U+=1.5)k.push([n(A[0],N[0],U/B),n(A[1],N[1],U/B)]);M=U-B}let g=k.length;for(let R=0;R<g;R++){let A=k[(R+g-2)%g],N=k[(R+2)%g],B=N[0]-A[0],U=N[1]-A[1],O=Math.hypot(B,U)||1;k[R][2]=U/O,k[R][3]=-B/O}return{points:k,length:g*1.5,at(R,A){let N=(R/1.5%g+g)%g,B=Math.floor(N),U=N-B,O=k[B],W=k[(B+1)%g];return[n(O[0],W[0],U)+n(O[2],W[2],U)*A,n(O[1],W[1],U)+n(O[3],W[3],U)*A,O[2],O[3]]}}}let u=46,m=(E,k=1)=>`rgba(${E[0]|0},${E[1]|0},${E[2]|0},${k})`,v=(E,k)=>E.map(F=>i(F*k,0,255)),y=E=>{let k=E>>>0||1;return(F=0,M=1)=>{k=k+1831565813|0;let g=Math.imul(k^k>>>15,1|k);return g=g+Math.imul(g^g>>>7,61|g)^g,F+((g^g>>>14)>>>0)/4294967296*(M-F)}},p=(E,k,F)=>{E.beginPath(),k.forEach((M,g)=>g?E.lineTo(M[0],M[1]):E.moveTo(M[0],M[1])),F&&E.closePath()},f=(E,k)=>E.points.map(F=>[F[0]+F[2]*k,F[1]+F[3]*k]);function x(E,k,F,M,g,R){E.save(),E.shadowColor=k,E.shadowBlur=F*E.scaling,E.shadowOffsetX=(4e3+M)*E.scaling,E.shadowOffsetY=g*E.scaling,E.translate(-4e3,0),R(),E.restore()}let _=(E,k,F,M="")=>{if(E.rect){let[O,W,pt,vt,tt]=E.rect;return`<rect class="${F}" x="${O-k}" y="${W-k}" width="${pt+2*k}" height="${vt+2*k}" rx="${tt+k}" ${M}/>`}let g=E.loops[0].points,R=g.map(O=>O[0]),A=g.map(O=>O[1]),N=(Math.min(...R)+Math.max(...R))/2,B=(Math.min(...A)+Math.max(...A))/2,U=1+k/(Math.max(...R)-N);return`<path class="${F}" stroke-linejoin="round" d="M${g.map(O=>(N+(O[0]-N)*U).toFixed(1)+","+(B+(O[1]-B)*U).toFixed(1)).join("L")}Z" ${M}/>`},S=(E,k={})=>Object.assign(T(E,k),{clean:{shape:E,rim:k.rim||6,...k.floor===!1?{kind:"rail",haze:!0}:{},...k.clean}}),T=a("weave",(E,{rim:k=6,floor:F=!0,seed:M=1})=>function*(g,R){let A=y(M*7919),N=O=>{g.beginPath();for(let W of E.loops)f(W,W.inner?-O:O).forEach((pt,vt)=>vt?g.lineTo(pt[0],pt[1]):g.moveTo(pt[0],pt[1])),g.closePath()},B=(O,W)=>{g.lineWidth=W;for(let pt of E.loops)p(g,f(pt,pt.inner?-O:O),!0),g.stroke()};g.lineCap=g.lineJoin="round",g.strokeStyle=g.fillStyle="#000";let U=F?()=>{N(k-1),g.fill("evenodd")}:()=>B(k/2,k-1);if(R.haze&&!F&&x(g,m(R.haze,.34),22,0,-6,()=>B(k/2,14)),x(g,m(R.shade,R.drop*.62),13,3,6,U),x(g,m(R.shade,R.drop),3,.8,1.6,U),yield,F){let O=1e9,W=-1e9;for(let vt of E.loops[0].points)O=Math.min(O,vt[1]),W=Math.max(W,vt[1]);let pt=g.createLinearGradient(0,O,0,W);pt.addColorStop(0,m(R.floorEdge)),pt.addColorStop(.55,m(R.floor)),pt.addColorStop(1,m(R.floor)),g.save(),N(1),g.fillStyle=pt,g.fill("evenodd"),g.clip("evenodd"),x(g,m(R.shade,R.inner),5,1.4,2.4,()=>B(2,4)),x(g,m(R.shade,R.inner*.7),1.5,.3,.7,()=>B(2,4)),g.restore(),yield}g.strokeStyle=m(R.gap),B(k/2,k-1.6);for(let O of E.loops){let W=O.inner?-1:1,pt=Math.round(O.length*k/18);for(let vt=0;vt<pt;vt++){vt%10===9&&(yield);let tt=vt/pt,st=A(.7,1.3),ot=Math.min(A(20,58),O.length*.22),lt=A(0,O.length),xt=R.twigs[Math.floor(A(0,R.twigs.length))],ut=A()<.5,Mt=ut?A(.02,.3):A(.7,.98),L=ut?A(.62,.98):A(.02,.38),ft=A(-.16,.16),rt=Math.max(3,Math.round(ot/5)),K=[];for(let ct=0;ct<=rt;ct++){let _t=ct/rt,gt=i(n(Mt,L,_t*_t*(3-2*_t))+ft*Math.sin(_t*Math.PI),.03,.97),Et=O.at(lt+_t*ot,W*(.5+gt*(k-1)));Et.push(gt*2-1),K.push(Et)}g.save(),g.translate(.35,.75),p(g,K),g.strokeStyle=m(R.gap,.42),g.lineWidth=st+.5,g.stroke(),g.restore();for(let ct=0;ct<rt;ct++){let _t=K[ct],gt=K[ct+1],Et=(_t[4]+gt[4])/2,It=Math.sqrt(1-Et*Et*.9),St=Math.max(0,(_t[2]*Et*-.46+_t[3]*Et*-.62)*W+It*.64),Gt=(.5+.66*St)*n(.8,1.08,tt);g.beginPath(),g.moveTo(_t[0],_t[1]),g.lineTo(gt[0],gt[1]),g.lineWidth=st*(ct===0||ct===rt-1?.8:1),g.strokeStyle=m(v(xt,Gt)),g.stroke(),tt>.45&&St>.62&&(g.beginPath(),g.moveTo(_t[0]-.2,_t[1]-.28),g.lineTo(gt[0]-.2,gt[1]-.28),g.lineWidth=st*.36,g.strokeStyle=R.frost?m(R.frost,A()<.55?A(.12,.6):0):m([255,250,234],.34),g.stroke())}}if(!O.inner)for(let vt=0,tt=Math.round(O.length/52);vt<tt;vt++){let st=(vt+A(.1,.9))/tt*O.length,ot=A()<.5?-1:1,lt=O.at(st,k*.6),xt=O.at(st+ot*A(8,13),k+A(.4,1.8)),ut=R.twigs[Math.floor(A(0,R.twigs.length))];g.beginPath(),g.moveTo(lt[0],lt[1]),g.lineTo(xt[0],xt[1]),g.lineWidth=A(.7,1.05),g.strokeStyle=m(v(ut,.86)),g.stroke()}if(R.snow&&!O.inner)for(let vt=0;vt<O.length;vt+=A(9,20)){if(O.at(vt,0)[3]>.1?A()<.8:A()<.12)continue;let st=A(8,24),ot=[];for(let lt=0;lt<=5;lt++)ot.push(O.at(vt+st*lt/5,k*(.62+.06*Math.sin(lt*2))));p(g,ot),g.lineWidth=A(1.6,3.1),g.strokeStyle=m([206,220,238],.9),g.stroke(),g.save(),g.translate(-.3,-.55),p(g,ot),g.lineWidth*=.72,g.strokeStyle=m(R.frost),g.stroke(),g.restore()}yield}}),I=E=>{let{from:[k,F],to:[M,g]}=E,R=(F+g)/2;return Object.assign(G(E),{clean:E.clean||!E.bare&&P(k,R,M)})},P=(E,k,F)=>({shape:l(E,k-4.5,F-E,9,4.5),rim:3.2,cove:4.2,deep:.65,haze:!0}),G=a("limb",({from:E,to:k,thick:F=[3.6,2],bend:M=2,twigs:g=3,seed:R=1,haze:A=!0,buds:N=!0,ties:B})=>function*(U,O){let W=y(R*104729),pt=k[0]-E[0],vt=k[1]-E[1],tt=Math.hypot(pt,vt),st=pt/tt,ot=vt/tt,lt=W(0,o),xt=[],ut=[],Mt=gt=>{let Et=M*(Math.sin(gt*tt/74+lt)*.6+Math.sin(gt*tt/31+lt*2)*.28)*Math.min(1,gt*8,(1-gt)*8+.4);return[E[0]+pt*gt-ot*Et,E[1]+vt*gt+st*Et]},L=[];for(let gt=0,Et=Math.max(8,Math.round(tt/4));gt<=Et;gt++){let It=gt/Et;L.push([...Mt(It),n(F[0],F[1],It)*(1+.07*Math.sin(It*tt/9+lt))])}xt.push(L);for(let gt=0;gt<g;gt++){let Et=i((gt+.5+W(-.28,.28))/g,.04,.96),It=Mt(Et),St=gt%2?1:-1,Gt=n(F[0],F[1],Et),ie=St*W(.45,.85),le=W(9,17)+Gt*1.5,je=[];for(let Ae=0;Ae<=5;Ae++){let Le=Ae/5,Ze=ie*(1-.35*Le),di=st*Math.cos(Ze)-ot*Math.sin(Ze),Mi=ot*Math.cos(Ze)+st*Math.sin(Ze);je.push([It[0]+di*le*Le,It[1]+Mi*le*Le,n(Gt*.5,.65,Le)])}xt.unshift(je);let we=je[5],Qe=je[4];if(N&&ut.push([we[0],we[1],Math.atan2(we[1]-Qe[1],we[0]-Qe[0]),W(1.5,2),W()<.6]),N&&W()<.6){let Ae=je[3];ut.push([Ae[0],Ae[1],Math.atan2(ot,st)+ie*1.9,1.25,!1])}}let ft=L[L.length-1],rt=L[L.length-3];N&&ut.push([ft[0],ft[1],Math.atan2(ft[1]-rt[1],ft[0]-rt[0]),F[1]*.95+.4,!0]);let K=(gt,Et,It)=>{let St=[],Gt=[];gt.forEach((ie,le)=>{let je=gt[Math.max(le-1,0)],we=gt[Math.min(le+1,gt.length-1)],Qe=we[0]-je[0],Ae=we[1]-je[1],Le=Math.hypot(Qe,Ae)||1,Ze=ie[2]*Et,di=ie[0]-.24*ie[2]*It,Mi=ie[1]-.46*ie[2]*It;St.push([di+Ae/Le*Ze,Mi-Qe/Le*Ze]),Gt.push([di-Ae/Le*Ze,Mi+Qe/Le*Ze])}),p(U,[...St,...Gt.reverse()],!0)},ct=()=>{for(let gt of xt)K(gt,1,0),U.fill()};U.lineCap=U.lineJoin="round",U.fillStyle=U.strokeStyle="#000",O.haze&&A&&(x(U,m(O.haze,.34),26,0,-8,()=>{U.lineWidth=13,p(U,L),U.stroke()}),yield),x(U,m(O.shade,O.drop*.55),10,3,7,ct),x(U,m(O.shade,O.drop*.9),2.5,.8,2,ct),yield;let _t=(gt,Et)=>Et<.5?gt[0].map((It,St)=>n(It,gt[1][St],Et*2)):gt[1].map((It,St)=>n(It,gt[2][St],Et*2-1));for(let gt of xt)for(let Et=0;Et<6;Et++)K(gt,1-Et/6*.9,Et/6),U.fillStyle=m(_t(O.bark,Et/5)),U.fill();yield,U.save(),U.beginPath(),K(L,1,0),U.clip();for(let gt=0,Et=tt/4;gt<Et;gt++){let It=W(0,.98),St=W(-.8,.9),Gt=Mt(It),ie=Mt(Math.min(1,It+W(5,15)/tt)),le=n(F[0],F[1],It);U.beginPath(),U.moveTo(Gt[0]-ot*St*le,Gt[1]+st*St*le),U.lineTo(ie[0]-ot*St*le,ie[1]+st*St*le),U.lineWidth=W(.35,.7),U.strokeStyle=W()<.6?m(O.mark,W(.12,.34)):m(O.bark[2],W(.2,.5)),U.stroke()}for(let gt=W(4,14);gt<tt;gt+=W(7,26)){let Et=Mt(gt/tt),It=n(F[0],F[1],gt/tt),St=W(-.7,.1),Gt=St+W(.5,1.1);U.beginPath(),U.moveTo(Et[0]-ot*St*It,Et[1]+st*St*It),U.quadraticCurveTo(Et[0]+st*.9-ot*(St+Gt)/2*It,Et[1]+ot*.9+st*(St+Gt)/2*It,Et[0]-ot*Gt*It,Et[1]+st*Gt*It),U.lineWidth=W(.5,1.1),U.strokeStyle=m(O.mark,W(.3,.62)),U.stroke()}if(U.restore(),yield,O.snow)for(let gt=0;gt<L.length-3;gt++){if(W()<.3)continue;let Et=L.slice(gt,gt+3).map(It=>[It[0],It[1]-It[2]*.72]);p(U,Et),U.lineWidth=L[gt][2]*W(.55,.85),U.strokeStyle=m([206,220,238],.95),U.stroke(),U.save(),U.translate(0,-.6),p(U,Et),U.lineWidth*=.7,U.strokeStyle=m(O.frost),U.stroke(),U.restore()}else if(O.frost)for(let gt of xt)for(let Et=0;Et<gt.length-1;Et++){if(W()<.35)continue;let It=gt[Et],St=gt[Et+1];U.beginPath(),U.moveTo(It[0]-.3*It[2],It[1]-It[2]*.78),U.lineTo(St[0]-.3*St[2],St[1]-St[2]*.78),U.lineWidth=W(.5,1.05),U.strokeStyle=m(O.frost,W(.18,.62)),U.stroke()}for(let[gt,Et,It,St,Gt]of ut)for(let ie=0;ie<4;ie++){let le=1-ie/4*.8;U.save(),U.translate(gt-.25*St*ie/4,Et-.4*St*ie/4),U.rotate(It),U.beginPath(),U.moveTo(-St*.7*le,0),U.bezierCurveTo(-St*.5*le,-St*1.25*le,St*1.1*le,-St*.95*le,St*2.1*le,0),U.bezierCurveTo(St*1.1*le,St*.95*le,-St*.5*le,St*1.25*le,-St*.7*le,0),U.fillStyle=m(_t(Gt?O.tip:O.bud,ie/3)),U.fill(),U.restore()}for(let gt of B||[]){let Et=Mt(gt),It=n(F[0],F[1],gt);for(let St=0;St<4;St++){let Gt=Et[0]+(St-1.5)*1.35;U.beginPath(),U.moveTo(Gt+.7,Et[1]-It-.5),U.quadraticCurveTo(Gt-.7,Et[1],Gt-.3,Et[1]+It+2.6),U.lineWidth=1.5,U.strokeStyle=m(O.mark,.55),U.stroke(),U.lineWidth=.95,U.strokeStyle=m(v(O.twine,.88+.08*St)),U.stroke()}}}),b=E=>Object.assign(C(E),{clean:Nt(E)}),C=a("basket",({x:E,y:k,rx:F=21,ry:M=11,deep:g=15,seed:R=1,kinds:A})=>function*(N,B){let U=y(R*6151),O=(st,ot,lt=0)=>[E+Math.cos(st)*F*ot,k+Math.sin(st)*M*ot+lt],W=()=>B.twigs[Math.floor(U(0,B.twigs.length))],pt=()=>{N.beginPath(),N.ellipse(E,k,F,M,0,Math.PI,o),N.bezierCurveTo(E+F*.98,k+g*.75,E+F*.62,k+M+g*.62,E,k+M+g*.62),N.bezierCurveTo(E-F*.62,k+M+g*.62,E-F*.98,k+g*.75,E-F,k)},vt=(st,ot,lt,xt)=>{N.beginPath(),st.forEach((ut,Mt)=>Mt?N.lineTo(ut[0],ut[1]):N.moveTo(ut[0],ut[1])),N.lineWidth=ot+.6,N.strokeStyle=m(B.gap,.5),N.save(),N.translate(.3,.7),N.stroke(),N.restore(),N.lineWidth=ot,N.strokeStyle=m(v(lt,xt)),N.stroke()};N.lineCap=N.lineJoin="round",N.fillStyle=N.strokeStyle="#000",B.haze&&x(N,m(B.haze,.34),20,0,0,()=>{pt(),N.fill()}),x(N,m(B.shade,B.drop*.8),9,4,6,()=>{pt(),N.fill()}),x(N,m(B.shade,B.drop),3,1,2,()=>{pt(),N.fill()}),yield,pt(),N.fillStyle=m(B.gap),N.fill(),N.save(),N.clip();for(let st=0;st<6;st++)for(let ot=0;ot<9;ot++){let lt=(st+U(-.2,.3))/5.4,xt=Math.PI*(ot/9+U(-.05,.02)),ut=xt+U(.5,.85),Mt=[],L=n(1,.6,lt*lt);for(let ft=0;ft<=6;ft++){let rt=n(xt,ut,ft/6);Mt.push([E+Math.cos(rt)*F*L*1.02,k+Math.sin(rt)*M*n(1.05,.95,lt)+lt*g*.62+(ot+st)%2*.5])}vt(Mt,U(.9,1.5),W(),(.62+.42*Math.max(0,-Math.cos((xt+ut)/2)*.5+.45))*n(1.05,.68,lt))}N.restore(),yield,N.save(),N.beginPath(),N.ellipse(E,k,F-2,M-1.6,0,0,o),N.fillStyle=m(B.gap.map((st,ot)=>n(st,B.floor[ot],.22))),N.fill(),N.clip(),x(N,m(B.shade,.6),5,2,3,()=>{N.lineWidth=5,N.beginPath(),N.ellipse(E,k,F,M,0,0,o),N.stroke()});let tt=[];for(let st=0;st<84;st++){let ot=U(0,o),lt=Math.sqrt(U())*.88;tt.push([E+Math.cos(ot)*F*lt,k+Math.sin(ot)*M*lt+1.4-(1-lt)*5.5,st])}tt.sort((st,ot)=>st[1]-ot[1]);for(let[st,ot,lt]of tt)dt(N,st,ot,e[A[lt%A.length]]*.98,U(0,o),A[lt%A.length],B);N.restore(),yield;for(let st=0;st<34;st++){let ot=U(0,o),lt=ot+U(.5,1.1),xt=U(.95,1.06),ut=[];for(let L=0;L<=7;L++)ut.push(O(n(ot,lt,L/7),xt+.03*Math.sin(L)));let Mt=(ot+lt)/2;vt(ut,U(.8,1.4),W(),.74+.36*i(-Math.cos(Mt)*.45-Math.sin(Mt)*.55+.4,0,1)),B.frost&&U()<(B.snow?.75:.45)&&(N.beginPath(),ut.forEach((L,ft)=>ft?N.lineTo(L[0]-.2,L[1]-.7):N.moveTo(L[0]-.2,L[1]-.7)),N.lineWidth=B.snow?1.1:.6,N.strokeStyle=m(B.frost,B.snow?.85:.4),N.stroke())}}),J={millet:[236,186,88],sunflower:[48,44,47],corn:[248,190,54],peanut:[214,168,110],nyjer:[66,55,46],safflower:[247,240,222]};function dt(E,k,F,M,g,R,A){let N=J[R],B=A.haze?.74:1,[U,O]={millet:[.62,.52],sunflower:[1,.5],corn:[.86,.66],peanut:[1.15,.5],nyjer:[.95,.3],safflower:[.86,.46]}[R];E.fillStyle=m(A.shade,.45),E.beginPath(),E.ellipse(k+.5,F+.8,M*U,M*O,g,0,o),E.fill(),E.fillStyle=m(v(N,.8*B)),E.beginPath(),E.ellipse(k,F,M*U,M*O,g,0,o),E.fill(),E.fillStyle=m(v(N,1.18*B)),E.beginPath(),E.ellipse(k-M*.14,F-M*.18,M*U*.58,M*O*.5,g,0,o),E.fill(),R==="sunflower"&&(E.strokeStyle=m([232,226,212],.8*B),E.lineWidth=M*.16,E.beginPath(),E.moveTo(k-Math.cos(g)*M*.7,F-Math.sin(g)*M*.7),E.lineTo(k+Math.cos(g)*M*.7,F+Math.sin(g)*M*.7),E.stroke())}let at={dish(E,k,F){let M=k*.55,g=Math.max(0,(E-M)/(k-M)),R=M-E;return{slope:E>M?-(.25*g+2.1*Math.pow(g,2.4)):1.75*r(0,k*.45,R)*Math.pow(1-r(k*.35,M+F,R),1.25),pool:Math.exp(-(((E+F*.36)/(F*.52))**2)),clay:.8*Math.exp(-(((E-M+k*.1)/(k*.115))**2)),fill:1-r(M-k*.42,M-k*.16,E),shade:1-.3*Math.exp(-(((E+F*.2)/(F*.8))**2))}},button(E,k){let F=at.dish(E,k,2),M=i((-1.4-E)/7.5,0,1);return E<-1.4&&(F.slope=-1.7*Math.pow(1-M,1.9)*r(0,.1,M)),F.pool=.9*Math.exp(-(((E+1.2)/1.1)**2)),F.shade=1-.42*Math.exp(-(((E+1.1)/1.2)**2)),F},tile(E){let k=i(1+E/3.6,0,1);return{slope:-(.15*k+2.3*Math.pow(k,2.2))+.2*Math.exp(-(((E+7)/2.4)**2)),pool:.35*Math.exp(-(((E+8)/3)**2)),clay:.5*Math.exp(-(((E+3.1)/.8)**2)),fill:1,shade:1}},rail(E,k){let F=(E-k/2)/(k/2);return{slope:-F/Math.sqrt(1.1-Math.min(F*F,1)),pool:0,clay:.75*Math.exp(-(((F+.05)/.26)**2)),fill:0,shade:1}}},D={},q=(E,k,F)=>D[[E,k,F]]??=(()=>{let M=-(F+9),g=Math.ceil((k+2-M)*8),R={low:M,n:g};for(let A of["slope","pool","clay","fill","shade"])R[A]=new Float32Array(g+1);for(let A=0;A<=g;A++){let N=at[E](Math.min(M+A/8,k),k,F);for(let B in N)R[B][A]=N[B]}return R})(),nt=E=>[1,3,5].map(k=>parseInt(E.slice(k,k+2),16)),Y=(E,k,F)=>E.map((M,g)=>n(M,k[g],F));function ht(E,k,F){let M=t[E],g=W=>nt(M[W]),R=nt(s[E].css.page),A=k.startsWith("tile"),N=g(A?"tile":"glaze"),B=g({level:M.level?"level":"on",base:"fill",tile:"tile",face:"face"}[k]||(/danger/.test(k)?"danger-on":"on")),U=k==="level"?v(B,.8):g(k==="face"||A&&k==="tile"?"fill":/danger/.test(k)?"danger-pool":/on$/i.test(k)?"on-pool":"pool"),O=g("clay");return F&&(N=Y(N,R,.45),B=Y(B,R,.42),U=Y(B,U,.22),O=Y(O,R,.62)),{glaze:N,fill:B,pool:U,clay:O,gloss:F?0:M.gloss??1,glow:M.glow||[1,1,1],speck:M.speck,moon:!!M.moon,airy:(k==="base"||k==="face")&&M.airy||1}}let et=[-.5,-.56,.661],mt=[-.2745,-.3074,.9111],z=Float32Array.from({length:256},(E,k)=>Math.pow(k/255,2.2)),it=Uint8ClampedArray.from({length:4097},(E,k)=>Math.pow(k/4096,1/2.2)*255),wt=Float32Array.from({length:1025},(E,k)=>Math.pow(k/1024,70)),Tt=Float32Array.from({length:1025},(E,k)=>Math.pow(k/1024,11)),At=E=>{if(E.rect){let[g,R,A,N]=E.rect;return[g,R,g+A,R+N]}let k=E.loops[0].points,F=k.map(g=>g[0]),M=k.map(g=>g[1]);return[Math.min(...F),Math.min(...M),Math.max(...F),Math.max(...M)]},Ut=(E,k,F)=>{E.beginPath();for(let M of k.loops)f(M,M.inner?-F:F).forEach((g,R)=>R?E.lineTo(g[0],g[1]):E.moveTo(g[0],g[1])),E.closePath()};function*qt(E,k,F,M){M||=k.off;let g=At(k.shape),{shape:R,kind:A="dish",rim:N=6,cove:B=i(Math.min(g[2]-g[0],g[3]-g[1])*.17,5,9),tint:U="base",only:O=!1,deep:W=1}=k,pt=s[F].wood,vt=ht(F,U,M),tt=A==="tile",st=tt?0:N,ot=(k.drop??1)*(M?.5:1);if(E.fillStyle=E.strokeStyle="#000",!O&&ot){let Pt=A==="rail"?()=>{E.lineWidth=N-1,p(E,f(R.loops[0],N/2),!0),E.stroke()}:()=>{Ut(E,R,st-.6),E.fill()};pt.haze&&k.haze&&x(E,m(pt.haze,.34),24,0,-7,()=>{E.lineWidth=14,p(E,f(R.loops[0],2),!0),E.stroke()}),tt?(x(E,m(pt.shade,pt.drop*1.1*ot),6,2.6,3.4,Pt),x(E,m(pt.shade,pt.drop*.9*ot),1.6,.6,.9,Pt)):(x(E,m(pt.shade,pt.drop*.75*ot),16,5,8,Pt),x(E,m(pt.shade,pt.drop*.95*ot),4,1.5,2.2,Pt)),yield}let lt=E.scaling,xt=Math.floor(g[0]-st-1),ut=Math.floor(g[1]-st-1),Mt=Math.ceil((g[2]+st+1-xt)*lt),L=Math.ceil((g[3]+st+1-ut)*lt),ft=Mt+2,rt=new Float32Array(ft*(L+2));if(R.rect){let[Pt,Ct,ve,Qt,ee]=R.rect,Ie=Pt+ve/2,bi=Ct+Qt/2,Bi=ve/2-ee,me=Qt/2-ee;for(let De=0,ei=0;De<L+2;De++){let ue=Math.abs((De-.5)/lt+ut-bi)-me;for(let $e=0;$e<ft;$e++,ei++){let Ti=Math.abs(($e-.5)/lt+xt-Ie)-Bi;rt[ei]=(Ti>0&&ue>0?Math.sqrt(Ti*Ti+ue*ue):Math.max(Ti,ue))-ee}}}else{for(let Pt=0,Ct=0;Pt<L+2;Pt++){for(let ve=0;ve<ft;ve++,Ct++)rt[Ct]=R((ve-.5)/lt+xt,(Pt-.5)/lt+ut);Pt%6===5&&(yield)}for(let Pt=0;Pt<5;Pt++){let Ct=rt.slice();for(let ve=1;ve<=L;ve++)for(let Qt=1,ee=ve*ft+1;Qt<=Mt;Qt++,ee++)if(Ct[ee]<1){let Ie=(Ct[ee-1]+Ct[ee+1]+Ct[ee-ft]+Ct[ee+ft])/4;rt[ee]=n(Ct[ee],Ie,r(1,-2,Ct[ee]))}yield}}yield;let{low:K,n:ct,slope:_t,pool:gt,clay:Et,fill:It,shade:St}=q(A,N,B),Gt=N*.55,ie=Ht(Mt,L),le=ie.getContext("2d",X),je=le.createImageData(Mt,L),we=je.data,[Qe,Ae,Le,Ze]=[vt.glaze,vt.fill,vt.pool,vt.clay].map(Pt=>Pt.map(Ct=>z[Math.round(Ct)])),di=M?.62:.5,Mi=1-di,ws=di+Mi*et[2],w=vt.gloss*.34,V=vt.gloss*.13,Z=Tt[Math.round(mt[2]*1024)]*V,j=A==="dish"?W:A==="button"?.35:0,Q=N+B*.3,Rt=B*1.7,Lt=Pt=>Math.round(-.75*Pt*lt)*ft+Math.round(-.66*Pt*lt),Ft=Lt(Q),Vt=Lt(Rt),Jt=rt.length,Xt=Math.max(...Le),Yt=Le.map(Pt=>1-(vt.moon?.12:.34)*Pt/Xt),pe=[Mt/2,L/2],Ve=Math.min(K,j?-B*1.7-Rt-1:K),xe=Le.map((Pt,Ct)=>n(n(Qe[Ct],Ae[Ct],It[0]),Pt,gt[0]*It[0]*.85)*(di*St[0]+Mi*et[2])/ws),ti=0;for(let Pt=0,Ct=0;Pt<L;Pt++){for(let ve=0;ve<Mt;ve++,Ct+=4){let Qt=(Pt+1)*ft+ve+1,ee=rt[Qt],Ie=(st-ee)*lt+.5;if(Ie<=0||(A==="rail"&&(Ie=Math.min(Ie,ee*lt+.5)),O&&(Ie=Math.min(Ie,1-r(-.8,.5,ee-Gt+N*.4))),Ie<=0))continue;let bi=1+((Math.imul(Math.imul(ve+71,374761393)^Math.imul(Pt+29,668265263),1274126177)>>>24)/255-.5)*(M?.05:.012),Bi=1+.045*((ve-pe[0])/Mt+1.2*(Pt-pe[1])/L);if(ee<Ve){let ye=Bi*bi*4096;we[Ct]=it[Math.min(xe[0]*ye,4096)|0],we[Ct+1]=it[Math.min(xe[1]*ye,4096)|0],we[Ct+2]=it[Math.min(xe[2]*ye,4096)|0],we[Ct+3]=255;continue}ti++;let me=i(Math.round((ee-K)*8),0,ct),De=_t[me]*(M?.8:ee<Gt?vt.airy:1),ei=0,ue=0,$e=1,Ti=1;if(De>.004||De<-.004){let ye=rt[Qt+1]-rt[Qt-1],ii=rt[Qt+ft]-rt[Qt-ft],is=Math.sqrt(ye*ye+ii*ii)||1;ei=-ye/is*De,ue=-ii/is*De,$e=1/Math.sqrt(1+ei*ei+ue*ue),ei*=$e,ue*=$e,vt.moon&&me*.125+K>Gt-3&&(Ti=.42+.58*r(-.5,.75,-(ye*.66+ii*.75)/is))}let an=0;if(j&&ee<Gt){let ye=Qt+Ft,ii=Qt+Vt,is=ye<0?9:rt[ye],Yc=ii<0?9:rt[ii];an=j*vt.airy*r(Gt,Gt-1.6,ee)*((vt.moon?.36:.45)*r(-B*.6,Gt+.5,is)+.16*r(-B*1.7,Gt,Yc))}let Gc=Math.max(ei*et[0]+ue*et[1]+$e*et[2],0)*(1-an),To=i(ei*mt[0]+ue*mt[1]+$e*mt[2],0,1)*1024|0,Lr=(di*St[me]*(.72+.28*$e)*(1-an*.35)+Mi*Gc)/ws*Bi,Wc=(wt[To]*w+Tt[To]*V-Z)*(1-an),Ao=It[me],Xc=gt[me]*Ao*.85,qc=O?0:Et[me]*.9*Ti;for(let ye=0;ye<3;ye++){let ii=Qe[ye]+(Ae[ye]-Qe[ye])*Ao;ii+=(Le[ye]-ii)*Xc,ii+=(Ze[ye]-ii)*qc,we[Ct+ye]=it[i((ii*(Lr<1?1-(1-Lr)*Yt[ye]:Lr)*bi+Wc*vt.glow[ye])*4096,0,4096)|0]}we[Ct+3]=255*Math.min(Ie,1)}ti>3e3&&(ti=0,yield)}if(le.putImageData(je,0,0),E.drawImage(ie,xt,ut,Mt/lt,L/lt),vt.speck&&!O){let Pt=y(Math.round(Mt*31+L*17+g[0]));E.save();for(let Ct=Math.round(Mt*L/lt/lt/75);Ct>0;Ct--){let ve=Math.round(Pt(1,Mt-1)),Qt=Math.round(Pt(1,L-1)),ee=rt[(Qt+1)*ft+ve+1];if(ee>st-1||A==="rail"&&ee<1)continue;let Ie=Pt(.22,.62);E.fillStyle=m(vt.speck,Pt(.12,.42)*(M?.6:1)),E.beginPath(),E.ellipse(xt+ve/lt,ut+Qt/lt,Ie,Ie*Pt(.6,1),Pt(0,3),0,o),E.fill()}E.restore()}yield}let Nt=a("bowl",({x:E,y:k,rx:F=21,ry:M=11,deep:g=15,seed:R=1})=>({box:[E-F-3,k-M-6,E+F+3,k+M+g],paint:function*(A,N,B){let U=ht(N,"tile",B),O=s[N].wood,W=s[N].seed,pt=y(R*6151),vt=k+M+g*.52,tt=s[N].light.night,st=()=>{A.beginPath(),A.ellipse(E,k,F,M,0,Math.PI,o),A.bezierCurveTo(E+F*.96,k+g*.85,E+F*.58,vt,E+F*.34,vt),A.lineTo(E-F*.34,vt),A.bezierCurveTo(E-F*.58,vt,E-F*.96,k+g*.85,E-F,k),A.closePath()},ot=()=>{st(),A.fill()},lt=(ct,_t)=>m(_t>1?Y(ct,[255,255,255],_t-1):v(ct,_t));A.fillStyle=A.strokeStyle="#000",x(A,m(O.shade,O.drop),10,5,6,ot),x(A,m(O.shade,O.drop*1.1),3,1.4,2,ot);let xt=A.createLinearGradient(E-F,0,E+F,0),ut=U.glaze;for(let[ct,_t]of[[0,.9],[.16,1.02],[.3,1.1],[.52,.96],[.82,.76],[1,.7]])xt.addColorStop(ct,lt(ut,tt?.4+_t*.6:_t));A.fillStyle=xt,st(),A.fill(),A.save(),st(),A.clip();let Mt=A.createLinearGradient(0,k+2,0,vt);Mt.addColorStop(0,m(U.pool,0)),Mt.addColorStop(.7,m(U.pool,.35)),Mt.addColorStop(.9,m(U.pool,.85)),Mt.addColorStop(.92,m(U.clay,.9)),Mt.addColorStop(1,m(v(U.clay,.7),.9)),A.fillStyle=Mt,A.fillRect(E-F,k,F*2,vt-k),B||(A.globalAlpha=tt?.5:.75,A.lineCap="round",A.lineWidth=2.2,A.strokeStyle=m(U.glow.map(ct=>ct*255),.75),A.filter=`blur(${.8*A.scaling}px)`,A.beginPath(),A.moveTo(E-F*.66,k+M*.95),A.quadraticCurveTo(E-F*.6,k+M*1.2,E-F*.44,k+M*1.45),A.stroke(),A.filter="none"),A.restore(),yield;let L=ht(N,"base",B),ft=A.createLinearGradient(E-F,k-M,E+F,k+M);ft.addColorStop(0,lt(L.pool,.7)),ft.addColorStop(.6,lt(L.pool,.95)),ft.addColorStop(1,lt(L.fill,1.05)),A.save(),A.beginPath(),A.ellipse(E,k,F-1,M-.8,0,0,o),A.fillStyle=ft,A.fill(),A.clip();let rt=[];for(let ct=0;ct<84;ct++){let _t=pt(0,o),gt=Math.sqrt(pt())*.84;rt.push([E+Math.cos(_t)*F*gt,k+Math.sin(_t)*M*gt+2-(1-gt)*5.5,ct])}rt.sort((ct,_t)=>ct[1]-_t[1]);for(let[ct,_t,gt]of rt)dt(A,ct,_t,e[W[gt%W.length]]*.98,pt(0,o),W[gt%W.length],O);A.lineWidth=5,x(A,m(O.shade,.45),4,2,2.5,()=>{A.beginPath(),A.ellipse(E,k,F+1,M+1,0,0,o),A.stroke()}),A.restore(),yield,A.lineWidth=2.6;let K=A.createLinearGradient(E-F,k-M,E+F*.7,k+M);K.addColorStop(0,lt(ut,1.12)),K.addColorStop(1,lt(ut,.8)),A.strokeStyle=K,A.beginPath(),A.ellipse(E,k,F-.6,M-.4,0,0,o),A.stroke(),A.lineWidth=.95,A.strokeStyle=m(U.clay,.95),A.beginPath(),A.ellipse(E,k,F-.3,M-.2,0,0,o),A.stroke(),B||(A.lineWidth=.9,A.lineCap="round",A.strokeStyle=m(U.glow.map(ct=>ct*255),.9),A.beginPath(),A.ellipse(E,k,F-1.5,M-1.3,0,Math.PI*.86,Math.PI*1.34),A.stroke()),yield}}));function*Ot(E,k,F,M){let g=[1e9,1e9,-1e9,-1e9];if(!E.length)return{canvas:Ht(1,1),box:[0,0,1,1]};for(let W of E){let pt=W.box||At(W.shape),vt=(W.kind==="tile"?2:W.rim??6)+(W.only?1:W.haze&&s[k].wood.haze?38:W.kind==="tile"?10:24);g[0]=Math.min(g[0],pt[0]-vt),g[1]=Math.min(g[1],pt[1]-vt),g[2]=Math.max(g[2],pt[2]+vt),g[3]=Math.max(g[3],pt[3]+vt)}let[R,A]=g.map(Math.floor),N=Math.ceil(g[2])-R,B=Math.ceil(g[3])-A,[U,O]=be(R,A,N,B,M);yield;for(let W of E)O.save(),yield*W.paint?W.paint(O,k,F):qt(O,W,k,F),O.restore();return{canvas:U,box:[R,A,N,B]}}function*oe(E,k,F,M,g){let[R,A]=be(-u,-u,k+u*2,F+u*2,g);yield;for(let N of E)A.save(),yield*N(A,s[M].wood),A.restore();return{canvas:R,box:[-u,-u,k+u*2,F+u*2]}}let Ht=(E,k)=>typeof OffscreenCanvas>"u"?Object.assign(document.createElement("canvas"),{width:E,height:k}):new OffscreenCanvas(E,k),X={willReadFrequently:!0};function be(E,k,F,M,g){let R=Ht(Math.round(F*g),Math.round(M*g)),A=R.getContext("2d",X);return A.scaling=g,A.scale(g,g),A.translate(-E,-k),[R,A]}function*kt({style:E,sets:k,theme:F,off:M,width:g,height:R,scale:A}){let N=[];for(let B of k)N.push(E==="nest"?yield*oe(B,g,R,F,A):yield*Ot(B,F,M,A));return N}let Wt={roundRect:l,heart:h,weave:T,limb:G,basket:C,bowl:Nt},zt=E=>E?.plan?{made:E.plan[0],from:zt(E.plan[1])}:Array.isArray(E)?E.map(zt):E&&typeof E=="object"?Object.fromEntries(Object.entries(E).map(([k,F])=>[k,zt(F)])):E,he=E=>E?.made?Wt[E.made](...he(E.from)):Array.isArray(E)?E.map(he):E&&typeof E=="object"?Object.fromEntries(Object.entries(E).map(([k,F])=>[k,he(F)])):E,Dt={rate:30,bands:32,low:55,high:9e3,sample:22050};function*$t({samples:E}){let F=Math.floor(E.length/Dt.sample*Dt.rate),M=new Uint8Array(F*Dt.bands),g=new Float32Array(1024),R=new Float32Array(1024),A=new Float32Array(1024/2),N=Dt.sample/1024,B=Float32Array.from({length:1024},(vt,tt)=>.42-.5*Math.cos(o*tt/1024)+.08*Math.cos(2*o*tt/1024)),U=Float32Array.from({length:1024/2},(vt,tt)=>Math.cos(o*tt/1024)),O=Float32Array.from({length:1024/2},(vt,tt)=>-Math.sin(o*tt/1024)),W=Uint16Array.from({length:1024},(vt,tt)=>{let st=0;for(let ot=1,lt=512;ot<1024;ot<<=1,lt>>=1)tt&ot&&(st|=lt);return st}),pt=vt=>Dt.low*Math.pow(Dt.high/Dt.low,vt/Dt.bands)/N;for(let vt=0;vt<F;vt++){let tt=Math.floor(vt*Dt.sample/Dt.rate)-512;for(let st=0;st<1024;st++){let ot=E[tt+st]||0;g[W[st]]=ot*B[st],R[W[st]]=0}for(let st=2;st<=1024;st*=2)for(let ot=st/2,lt=1024/st,xt=0;xt<1024;xt+=st)for(let ut=0,Mt=0;ut<ot;ut++,Mt+=lt){let L=xt+ut,ft=L+ot,rt=g[ft]*U[Mt]-R[ft]*O[Mt],K=g[ft]*O[Mt]+R[ft]*U[Mt];g[ft]=g[L]-rt,R[ft]=R[L]-K,g[L]+=rt,R[L]+=K}for(let st=0;st<1024/2;st++)A[st]=A[st]*.36+Math.sqrt(g[st]*g[st]+R[st]*R[st])/1024*.64;for(let st=0;st<Dt.bands;st++){let ot=Math.floor(pt(st)),lt=Math.max(pt(st+1),ot+1),xt=0,ut=0;for(let Mt=ot;Mt<lt;Mt++,ut++)xt+=i((20*Math.log10(A[Mt]+1e-9)+82)/64,0,1);M[vt*Dt.bands+st]=255*xt/ut}vt%8===7&&(yield)}return M}return{SONG:Dt,TRAY_PAD:u,roundRect:l,circle:c,heart:h,outline:_,nest:S,branch:I,groove:P,cup:b,paintOrder:kt,listenTo:$t,pack:zt,unpack:he}},zo={THEMES:He,CLEAN:Ur,SEED_SIZE:Vi},{SONG:Rs,TRAY_PAD:gm,roundRect:Ge,circle:Re,heart:Bo,outline:Fr,nest:wi,branch:as,groove:Vo,cup:Ho,paintOrder:Go,listenTo:Wo,pack:Xo,unpack:vm}=Fo(zo),qo=()=>`'use strict'; const { paintOrder, listenTo, unpack } = (${Fo})(${JSON.stringify(zo)});
      onmessage = ({ data: { kind, data } }) => { const work = kind === 'song' ? listenTo(data) : paintOrder(unpack(data)); let step; do step = work.next(); while (!step.done);
        if (kind === 'song') return postMessage(step.value, [step.value.buffer]); const pictures = step.value.map(p => ({ box: p.box, bitmap: p.canvas.transferToImageBitmap() })); postMessage(pictures, pictures.map(p => p.bitmap)); };`;/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Kc=0,Yo=1,jc=2;var fc=1,Qc=2,ki=3,tn=0,Ke=1,ci=2;var Ji=0,Hn=1,Zo=2,$o=3,Jo=4,eo=5,un=100,th=101,eh=102,Ko=103,jo=104,ih=200,yr=201,nh=202,sh=203,ga=204,Xn=205,rh=206,ah=207,oh=208,lh=209,ch=210,hh=211,dh=212,uh=213,fh=214,ph=0,io=1,mh=2,js=3,gh=4,vh=5,xh=6,yh=7,pc=0,_h=1,Mh=2,Ki=0,bh=1,wh=2,Sh=3,Eh=4,Th=5;var mc=300,qn=301,Yn=302,va=303,xa=304,_r=306,ya=1e3,mi=1001,_a=1002,qe=1003,Qo=1004;var zr=1005;var li=1006,Ah=1007;var ps=1008;var ji=1009,Rh=1010,Ch=1011,no=1012,gc=1013,Zi=1014,$i=1015,ms=1016,vc=1017,xc=1018,pn=1020,Ph=1021,gi=1023,Lh=1024,Ih=1025,mn=1026,Zn=1027,kh=1028,yc=1029,Nh=1030,_c=1031,Mc=1033,Br=33776,Vr=33777,Hr=33778,Gr=33779,tl=35840,el=35841,il=35842,nl=35843,Uh=36196,sl=37492,rl=37496,al=37808,ol=37809,ll=37810,cl=37811,hl=37812,dl=37813,ul=37814,fl=37815,pl=37816,ml=37817,gl=37818,vl=37819,xl=37820,yl=37821,Wr=36492,_l=36494,Ml=36495,Dh=36283,bl=36284,wl=36285,Sl=36286;var Qs=2300,tr=2301,Xr=2302,El=2400,Tl=2401,Al=2402;var bc=3e3,gn=3001,Oh=3200,Fh=3201,zh=0,Bh=1,hi="",Ne="srgb",vi="srgb-linear",so="display-p3",Mr="display-p3-linear",er="linear",fe="srgb",ir="rec709",nr="p3";var wn=7680;var Rl=519,Vh=512,Hh=513,Gh=514,Wh=515,Xh=516,qh=517,Yh=518,Zh=519,Ma=35044,wc=35048;var gs="300 es",ba=1035,Di=2e3,sr=2001,en=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qr=Math.PI/180,wa=180/Math.PI;function Qi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fe[s&255]+Fe[s>>8&255]+Fe[s>>16&255]+Fe[s>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]).toLowerCase()}function Je(s,t,e){return Math.max(t,Math.min(e,s))}function $h(s,t){return(s%t+t)%t}function Yr(s,t,e){return(1-e)*s+e*t}function Cl(s){return(s&s-1)===0&&s!==0}function Sa(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ui(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function de(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ae=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class s{constructor(t,e,i,n,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],m=i[5],v=i[8],y=n[0],p=n[3],f=n[6],x=n[1],_=n[4],S=n[7],T=n[2],I=n[5],P=n[8];return r[0]=o*y+a*x+l*T,r[3]=o*p+a*_+l*I,r[6]=o*f+a*S+l*P,r[1]=c*y+h*x+d*T,r[4]=c*p+h*_+d*I,r[7]=c*f+h*S+d*P,r[2]=u*y+m*x+v*T,r[5]=u*p+m*_+v*I,r[8]=u*f+m*S+v*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,m=c*r-o*l,v=e*d+i*u+n*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return t[0]=d*y,t[1]=(n*c-h*i)*y,t[2]=(a*i-n*o)*y,t[3]=u*y,t[4]=(h*e-n*l)*y,t[5]=(n*r-a*e)*y,t[6]=m*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zr.makeScale(t,e)),this}rotate(t){return this.premultiply(Zr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zr=new jt;function Sc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function rr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Jh(){let s=rr("canvas");return s.style.display="block",s}var Pl={};function us(s){s in Pl||(Pl[s]=!0,console.warn(s))}var Ll=new jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Il=new jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Cs={[vi]:{transfer:er,primaries:ir,toReference:s=>s,fromReference:s=>s},[Ne]:{transfer:fe,primaries:ir,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Mr]:{transfer:er,primaries:nr,toReference:s=>s.applyMatrix3(Il),fromReference:s=>s.applyMatrix3(Ll)},[so]:{transfer:fe,primaries:nr,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Il),fromReference:s=>s.applyMatrix3(Ll).convertLinearToSRGB()}},Kh=new Set([vi,Mr]),ce={enabled:!0,_workingColorSpace:vi,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(s){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!s},get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Kh.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let i=Cs[t].toReference,n=Cs[e].fromReference;return n(i(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Cs[s].primaries},getTransfer:function(s){return s===hi?er:Cs[s].transfer}};function Gn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $r(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Sn,ar=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Sn===void 0&&(Sn=rr("canvas")),Sn.width=t.width,Sn.height=t.height;let i=Sn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Sn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=rr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Gn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gn(e[i]/255)*255):e[i]=Gn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jh=0,or=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=Qi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Jr(n[o].image)):r.push(Jr(n[o]))}else r=Jr(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Jr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ar.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qh=0,xi=class s extends en{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=mi,n=mi,r=li,o=ps,a=gi,l=ji,c=s.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Qi(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(us("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===gn?Ne:hi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ya:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case _a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ya:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case _a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return us("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ne?gn:bc}set encoding(t){us("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===gn?Ne:hi}};xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=mc;xi.DEFAULT_ANISOTROPY=1;var _e=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],v=l[9],y=l[2],p=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(v+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,S=(m+1)/2,T=(f+1)/2,I=(h+u)/4,P=(d+y)/4,G=(v+p)/4;return _>S&&_>T?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=I/i,r=P/i):S>T?S<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(S),i=I/n,r=G/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=P/r,n=G/r),this.set(i,n,r,e),this}let x=Math.sqrt((p-v)*(p-v)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-v)/x,this.y=(d-y)/x,this.z=(u-h)/x,this.w=Math.acos((c+m+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends en{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let n={width:t,height:e,depth:1};i.encoding!==void 0&&(us("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===gn?Ne:hi),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new xi(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new or(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fi=class extends Ea{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},lr=class extends xi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=qe,this.minFilter=qe,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ta=class extends xi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=qe,this.minFilter=qe,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[o+0],m=r[o+1],v=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=v,t[e+3]=y;return}if(d!==y||l!==u||c!==m||h!==v){let p=1-a,f=l*u+c*m+h*v+d*y,x=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let T=Math.sqrt(_),I=Math.atan2(T,f*x);p=Math.sin(p*I)/T,a=Math.sin(a*I)/T}let S=a*x;if(l=l*p+u*S,c=c*p+m*S,h=h*p+v*S,d=d*p+y*S,p===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[o],u=r[o+1],m=r[o+2],v=r[o+3];return t[e]=a*v+h*d+l*m-c*u,t[e+1]=l*v+h*u+c*d-a*m,t[e+2]=c*v+h*m+a*u-l*d,t[e+3]=h*v-a*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),d=a(r/2),u=l(i/2),m=l(n/2),v=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*m*v,this._y=c*m*d-u*h*v,this._z=c*h*v+u*m*d,this._w=c*h*d-u*m*v;break;case"YXZ":this._x=u*h*d+c*m*v,this._y=c*m*d-u*h*v,this._z=c*h*v-u*m*d,this._w=c*h*d+u*m*v;break;case"ZXY":this._x=u*h*d-c*m*v,this._y=c*m*d+u*h*v,this._z=c*h*v+u*m*d,this._w=c*h*d-u*m*v;break;case"ZYX":this._x=u*h*d-c*m*v,this._y=c*m*d+u*h*v,this._z=c*h*v-u*m*d,this._w=c*h*d+u*m*v;break;case"YZX":this._x=u*h*d+c*m*v,this._y=c*m*d+u*h*v,this._z=c*h*v-u*m*d,this._w=c*h*d-u*m*v;break;case"XZY":this._x=u*h*d-c*m*v,this._y=c*m*d-u*h*v,this._z=c*h*v+u*m*d,this._w=c*h*d+u*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e!==!1&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-n)*m}else if(i>a&&i>d){let m=2*Math.sqrt(1+i-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(n+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-i-d);this._w=(r-c)/m,this._x=(n+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-i-a);this._w=(o-n)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*n+e*this._y,this._z=m*r+e*this._z,this.normalize(),this._onChangeCallback(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),n=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(n),i*Math.sin(r),i*Math.cos(r),e*Math.sin(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=n+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Kr.copy(this).projectOnVector(t),this.sub(Kr)}reflect(t){return this.sub(Kr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kr=new $,kl=new nn,vn=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ps.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ps.copy(i.boundingBox)),Ps.applyMatrix4(t.matrixWorld),this.union(Ps)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(os),Ls.subVectors(this.max,os),En.subVectors(t.a,os),Tn.subVectors(t.b,os),An.subVectors(t.c,os),Gi.subVectors(Tn,En),Wi.subVectors(An,Tn),on.subVectors(En,An);let e=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-on.z,on.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,on.z,0,-on.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-on.y,on.x,0];return!jr(e,En,Tn,An,Ls)||(e=[1,0,0,0,1,0,0,0,1],!jr(e,En,Tn,An,Ls))?!1:(Is.crossVectors(Gi,Wi),e=[Is.x,Is.y,Is.z],jr(e,En,Tn,An,Ls))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ri=[new $,new $,new $,new $,new $,new $,new $,new $],ui=new $,Ps=new vn,En=new $,Tn=new $,An=new $,Gi=new $,Wi=new $,on=new $,os=new $,Ls=new $,Is=new $,ln=new $;function jr(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){ln.fromArray(s,r);let a=n.x*Math.abs(ln.x)+n.y*Math.abs(ln.y)+n.z*Math.abs(ln.z),l=t.dot(ln),c=e.dot(ln),h=i.dot(ln);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var td=new vn,ls=new $,Qr=new $,vs=class{constructor(t=new $,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):td.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ls.subVectors(t,this.center);let e=ls.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ls,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ls.copy(t.center).add(Qr)),this.expandByPoint(ls.copy(t.center).sub(Qr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ci=new $,ta=new $,ks=new $,Xi=new $,ea=new $,Ns=new $,ia=new $,Aa=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ta.copy(t).add(e).multiplyScalar(.5),ks.copy(e).sub(t).normalize(),Xi.copy(this.origin).sub(ta);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ks),a=Xi.dot(this.direction),l=-Xi.dot(ks),c=Xi.lengthSq(),h=Math.abs(1-o*o),d,u,m,v;if(h>0)if(d=o*l-a,u=o*a-l,v=r*h,d>=0)if(u>=-v)if(u<=v){let y=1/h;d*=y,u*=y,m=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u<=-v?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=v?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(ta).addScaledVector(ks,u),m}intersectSphere(t,e){Ci.subVectors(t.center,this.origin);let i=Ci.dot(this.direction),n=Ci.dot(Ci)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,i,n,r){ea.subVectors(e,t),Ns.subVectors(i,t),ia.crossVectors(ea,Ns);let o=this.direction.dot(ia),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,t);let l=a*this.direction.dot(Ns.crossVectors(Xi,Ns));if(l<0)return null;let c=a*this.direction.dot(ea.cross(Xi));if(c<0||l+c>o)return null;let h=-a*Xi.dot(ia);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class s{constructor(t,e,i,n,r,o,a,l,c,h,d,u,m,v,y,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,d,u,m,v,y,p)}set(t,e,i,n,r,o,a,l,c,h,d,u,m,v,y,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=n,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=v,f[11]=y,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Rn.setFromMatrixColumn(t,0).length(),r=1/Rn.setFromMatrixColumn(t,1).length(),o=1/Rn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*d,v=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+v*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=v+m*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,m=l*d,v=c*h,y=c*d;e[0]=u+y*a,e[4]=v*a-m,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=m*a-v,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,m=l*d,v=c*h,y=c*d;e[0]=u-y*a,e[4]=-o*d,e[8]=v+m*a,e[1]=m+v*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,m=o*d,v=a*h,y=a*d;e[0]=l*h,e[4]=v*c-m,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=m*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,m=o*c,v=a*l,y=a*c;e[0]=l*h,e[4]=y-u*d,e[8]=v*d+m,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*d+v,e[10]=u-y*d}else if(t.order==="XZY"){let u=o*l,m=o*c,v=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=o*h,e[9]=m*d-v,e[2]=v*d-m,e[6]=a*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ed,t,id)}lookAt(t,e,i){let n=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),qi.crossVectors(i,ni),qi.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),qi.crossVectors(i,ni)),qi.normalize(),Us.crossVectors(ni,qi),n[0]=qi.x,n[4]=Us.x,n[8]=ni.x,n[1]=qi.y,n[5]=Us.y,n[9]=ni.y,n[2]=qi.z,n[6]=Us.z,n[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],m=i[13],v=i[2],y=i[6],p=i[10],f=i[14],x=i[3],_=i[7],S=i[11],T=i[15],I=n[0],P=n[4],G=n[8],b=n[12],C=n[1],J=n[5],dt=n[9],at=n[13],D=n[2],q=n[6],nt=n[10],Y=n[14],ht=n[3],et=n[7],mt=n[11],z=n[15];return r[0]=o*I+a*C+l*D+c*ht,r[4]=o*P+a*J+l*q+c*et,r[8]=o*G+a*dt+l*nt+c*mt,r[12]=o*b+a*at+l*Y+c*z,r[1]=h*I+d*C+u*D+m*ht,r[5]=h*P+d*J+u*q+m*et,r[9]=h*G+d*dt+u*nt+m*mt,r[13]=h*b+d*at+u*Y+m*z,r[2]=v*I+y*C+p*D+f*ht,r[6]=v*P+y*J+p*q+f*et,r[10]=v*G+y*dt+p*nt+f*mt,r[14]=v*b+y*at+p*Y+f*z,r[3]=x*I+_*C+S*D+T*ht,r[7]=x*P+_*J+S*q+T*et,r[11]=x*G+_*dt+S*nt+T*mt,r[15]=x*b+_*at+S*Y+T*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],v=t[3],y=t[7],p=t[11],f=t[15];return v*(+r*l*d-n*c*d-r*a*u+i*c*u+n*a*m-i*l*m)+y*(+e*l*m-e*c*u+r*o*u-n*o*m+n*c*h-r*l*h)+p*(+e*c*d-e*a*m-r*o*d+i*o*m+r*a*h-i*c*h)+f*(-n*a*h-e*l*d+e*a*u+n*o*d-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],v=t[12],y=t[13],p=t[14],f=t[15],x=d*p*c-y*u*c+y*l*m-a*p*m-d*l*f+a*u*f,_=v*u*c-h*p*c-v*l*m+o*p*m+h*l*f-o*u*f,S=h*y*c-v*d*c+v*a*m-o*y*m-h*a*f+o*d*f,T=v*d*l-h*y*l-v*a*u+o*y*u+h*a*p-o*d*p,I=e*x+i*_+n*S+r*T;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/I;return t[0]=x*P,t[1]=(y*u*r-d*p*r-y*n*m+i*p*m+d*n*f-i*u*f)*P,t[2]=(a*p*r-y*l*r+y*n*c-i*p*c-a*n*f+i*l*f)*P,t[3]=(d*l*r-a*u*r-d*n*c+i*u*c+a*n*m-i*l*m)*P,t[4]=_*P,t[5]=(h*p*r-v*u*r+v*n*m-e*p*m-h*n*f+e*u*f)*P,t[6]=(v*l*r-o*p*r-v*n*c+e*p*c+o*n*f-e*l*f)*P,t[7]=(o*u*r-h*l*r+h*n*c-e*u*c-o*n*m+e*l*m)*P,t[8]=S*P,t[9]=(v*d*r-h*y*r-v*i*m+e*y*m+h*i*f-e*d*f)*P,t[10]=(o*y*r-v*a*r+v*i*c-e*y*c-o*i*f+e*a*f)*P,t[11]=(h*a*r-o*d*r-h*i*c+e*d*c+o*i*m-e*a*m)*P,t[12]=T*P,t[13]=(h*y*n-v*d*n+v*i*u-e*y*u-h*i*p+e*d*p)*P,t[14]=(v*a*n-o*y*n-v*i*l+e*y*l+o*i*p-e*a*p)*P,t[15]=(o*d*n-h*a*n+h*i*l-e*d*l-o*i*u+e*a*u)*P,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,m=r*h,v=r*d,y=o*h,p=o*d,f=a*d,x=l*c,_=l*h,S=l*d,T=i.x,I=i.y,P=i.z;return n[0]=(1-(y+f))*T,n[1]=(m+S)*T,n[2]=(v-_)*T,n[3]=0,n[4]=(m-S)*I,n[5]=(1-(u+f))*I,n[6]=(p+x)*I,n[7]=0,n[8]=(v+_)*P,n[9]=(p-x)*P,n[10]=(1-(u+y))*P,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=Rn.set(n[0],n[1],n[2]).length(),o=Rn.set(n[4],n[5],n[6]).length(),a=Rn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],fi.copy(this);let c=1/r,h=1/o,d=1/a;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=d,fi.elements[9]*=d,fi.elements[10]*=d,e.setFromRotationMatrix(fi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=Di){let l=this.elements,c=2*r/(e-t),h=2*r/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n),m,v;if(a===Di)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===sr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Di){let l=this.elements,c=1/(e-t),h=1/(i-n),d=1/(o-r),u=(e+t)*c,m=(i+n)*h,v,y;if(a===Di)v=(o+r)*d,y=-2*d;else if(a===sr)v=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=y,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Rn=new $,fi=new Be,ed=new $(0,0,0),id=new $(1,1,1),qi=new $,Us=new $,ni=new $,Nl=new Be,Ul=new nn,cr=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],m=n[10];switch(e){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ul.setFromEuler(this),this.setFromQuaternion(Ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cr.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nd=0,Dl=new $,Cn=new nn,Pi=new Be,Ds=new $,cs=new $,sd=new $,rd=new nn,Ol=new $(1,0,0),Fl=new $(0,1,0),zl=new $(0,0,1),ad={type:"added"},od={type:"removed"},yi=class s extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new $,e=new cr,i=new nn,n=new $(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Be},normalMatrix:{value:new jt}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cn.setFromAxisAngle(t,e),this.quaternion.multiply(Cn),this}rotateOnWorldAxis(t,e){return Cn.setFromAxisAngle(t,e),this.quaternion.premultiply(Cn),this}rotateX(t){return this.rotateOnAxis(Ol,t)}rotateY(t){return this.rotateOnAxis(Fl,t)}rotateZ(t){return this.rotateOnAxis(zl,t)}translateOnAxis(t,e){return Dl.copy(t).applyQuaternion(this.quaternion),this.position.add(Dl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ol,t)}translateY(t){return this.translateOnAxis(Fl,t)}translateZ(t){return this.translateOnAxis(zl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ds.copy(t):Ds.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(cs,Ds,this.up):Pi.lookAt(Ds,cs,this.up),this.quaternion.setFromRotationMatrix(Pi),n&&(Pi.extractRotation(n.matrixWorld),Cn.setFromRotationMatrix(Pi),this.quaternion.premultiply(Cn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(ad)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(od)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e){let i=[];this[t]===e&&i.push(this);for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectsByProperty(t,e);o.length>0&&(i=i.concat(o))}return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++){let a=n[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),m=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};yi.DEFAULT_UP=new $(0,1,0);yi.DEFAULT_MATRIX_AUTO_UPDATE=!0;yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new $,Li=new $,na=new $,Ii=new $,Pn=new $,Ln=new $,Bl=new $,sa=new $,ra=new $,aa=new $,Os=!1,zn=class s{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),pi.subVectors(t,e),n.cross(pi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){pi.subVectors(n,e),Li.subVectors(i,e),na.subVectors(t,e);let o=pi.dot(pi),a=pi.dot(Li),l=pi.dot(na),c=Li.dot(Li),h=Li.dot(na),d=o*c-a*a;if(d===0)return r.set(-2,-1,-1);let u=1/d,m=(c*l-a*h)*u,v=(o*h-a*l)*u;return r.set(1-m-v,v,m)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ii),Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getUV(t,e,i,n,r,o,a,l){return Os===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Os=!0),this.getInterpolation(t,e,i,n,r,o,a,l)}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,Ii),l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l}static isFrontFacing(t,e,i,n){return pi.subVectors(i,e),Li.subVectors(t,e),pi.cross(Li).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),pi.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,n,r){return Os===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Os=!0),s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Pn.subVectors(n,i),Ln.subVectors(r,i),sa.subVectors(t,i);let l=Pn.dot(sa),c=Ln.dot(sa);if(l<=0&&c<=0)return e.copy(i);ra.subVectors(t,n);let h=Pn.dot(ra),d=Ln.dot(ra);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Pn,o);aa.subVectors(t,r);let m=Pn.dot(aa),v=Ln.dot(aa);if(v>=0&&m<=v)return e.copy(r);let y=m*c-l*v;if(y<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(i).addScaledVector(Ln,a);let p=h*v-m*d;if(p<=0&&d-h>=0&&m-v>=0)return Bl.subVectors(r,n),a=(d-h)/(d-h+(m-v)),e.copy(n).addScaledVector(Bl,a);let f=1/(p+y+u);return o=y*f,a=u*f,e.copy(i).addScaledVector(Pn,o).addScaledVector(Ln,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ec={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function oa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ne=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=ce.workingColorSpace){if(t=$h(t,1),e=Je(e,0,1),i=Je(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=oa(o,r,t+1/3),this.g=oa(o,r,t),this.b=oa(o,r,t-1/3)}return ce.toWorkingColorSpace(this,n),this}setStyle(t,e=Ne){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let i=Ec[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return ce.fromWorkingColorSpace(ze.copy(this),t),Math.round(Je(ze.r*255,0,255))*65536+Math.round(Je(ze.g*255,0,255))*256+Math.round(Je(ze.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(ze.copy(this),e);let i=ze.r,n=ze.g,r=ze.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Ne){ce.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,i=ze.g,n=ze.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(Fs);let i=Yr(Yi.h,Fs.h,e),n=Yr(Yi.s,Fs.s,e),r=Yr(Yi.l,Fs.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new ne;ne.NAMES=Ec;var ld=0,$n=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Hn,this.side=tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ga,this.blendDst=Xn,this.blendEquation=un,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wn,this.stencilZFail=wn,this.stencilZPass=wn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hn&&(i.blending=this.blending),this.side!==tn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ga&&(i.blendSrc=this.blendSrc),this.blendDst!==Xn&&(i.blendDst=this.blendDst),this.blendEquation!==un&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},dr=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Me=new $,zs=new ae,Ue=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ma,this.updateRange={offset:0,count:-1},this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)zs.fromBufferAttribute(this,e),zs.applyMatrix3(t),this.setXY(e,zs.x,zs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=de(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),n=de(n,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ma&&(t.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(t.updateRange=this.updateRange),t}};var ur=class extends Ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var fr=class extends Ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Oi=class extends Ue{constructor(t,e,i){super(new Float32Array(t),e,i)}};var cd=0,oi=new Be,la=new yi,In=new $,si=new vn,hs=new vn,Ce=new $,sn=class s extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sc(t)?fr:ur)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,i){return oi.makeTranslation(t,e,i),this.applyMatrix4(oi),this}scale(t,e,i){return oi.makeScale(t,e,i),this.applyMatrix4(oi),this}lookAt(t){return la.lookAt(t),la.updateMatrix(),this.applyMatrix4(la.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(In).negate(),this.translate(In.x,In.y,In.z),this}setFromPoints(t){let e=[];for(let i=0,n=t.length;i<n;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Oi(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];si.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(si.min,hs.min),si.expandByPoint(Ce),Ce.addVectors(si.max,hs.max),si.expandByPoint(Ce)):(si.expandByPoint(hs.min),si.expandByPoint(hs.max))}si.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ce.fromBufferAttribute(a,c),l&&(In.fromBufferAttribute(t,c),Ce.add(In)),n=Math.max(n,i.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,n=e.position.array,r=e.normal.array,o=e.uv.array,a=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let C=0;C<a;C++)c[C]=new $,h[C]=new $;let d=new $,u=new $,m=new $,v=new ae,y=new ae,p=new ae,f=new $,x=new $;function _(C,J,dt){d.fromArray(n,C*3),u.fromArray(n,J*3),m.fromArray(n,dt*3),v.fromArray(o,C*2),y.fromArray(o,J*2),p.fromArray(o,dt*2),u.sub(d),m.sub(d),y.sub(v),p.sub(v);let at=1/(y.x*p.y-p.x*y.y);isFinite(at)&&(f.copy(u).multiplyScalar(p.y).addScaledVector(m,-y.y).multiplyScalar(at),x.copy(m).multiplyScalar(y.x).addScaledVector(u,-p.x).multiplyScalar(at),c[C].add(f),c[J].add(f),c[dt].add(f),h[C].add(x),h[J].add(x),h[dt].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let C=0,J=S.length;C<J;++C){let dt=S[C],at=dt.start,D=dt.count;for(let q=at,nt=at+D;q<nt;q+=3)_(i[q+0],i[q+1],i[q+2])}let T=new $,I=new $,P=new $,G=new $;function b(C){P.fromArray(r,C*3),G.copy(P);let J=c[C];T.copy(J),T.sub(P.multiplyScalar(P.dot(J))).normalize(),I.crossVectors(G,J);let at=I.dot(h[C])<0?-1:1;l[C*4]=T.x,l[C*4+1]=T.y,l[C*4+2]=T.z,l[C*4+3]=at}for(let C=0,J=S.length;C<J;++C){let dt=S[C],at=dt.start,D=dt.count;for(let q=at,nt=at+D;q<nt;q+=3)b(i[q+0]),b(i[q+1]),b(i[q+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let n=new $,r=new $,o=new $,a=new $,l=new $,c=new $,h=new $,d=new $;if(t)for(let u=0,m=t.count;u<m;u+=3){let v=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);n.fromBufferAttribute(e,v),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(n,r),h.cross(d),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),m=0,v=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?m=l[y]*a.data.stride+a.offset:m=l[y]*h;for(let f=0;f<h;f++)u[v++]=c[m++]}return new Ue(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=t(u,i);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vl=new Be,cn=new Aa,Bs=new vs,Hl=new $,kn=new $,Nn=new $,Un=new $,ca=new $,Vs=new $,Hs=new ae,Gs=new ae,Ws=new ae,Gl=new $,Wl=new $,Xl=new $,Xs=new $,qs=new $,ai=class extends yi{constructor(t=new sn,e=new dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){Vs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(ca.fromBufferAttribute(d,t),o?Vs.addScaledVector(ca,h):Vs.addScaledVector(ca.sub(e),h))}e.add(Vs)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bs.copy(i.boundingSphere),Bs.applyMatrix4(r),cn.copy(t.ray).recast(t.near),!(Bs.containsPoint(cn.origin)===!1&&(cn.intersectSphere(Bs,Hl)===null||cn.origin.distanceToSquared(Hl)>(t.far-t.near)**2))&&(Vl.copy(r).invert(),cn.copy(t.ray).applyMatrix4(Vl),!(i.boundingBox!==null&&cn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,cn)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,y=u.length;v<y;v++){let p=u[v],f=o[p.materialIndex],x=Math.max(p.start,m.start),_=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let S=x,T=_;S<T;S+=3){let I=a.getX(S),P=a.getX(S+1),G=a.getX(S+2);n=Ys(this,f,t,i,c,h,d,I,P,G),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let v=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let p=v,f=y;p<f;p+=3){let x=a.getX(p),_=a.getX(p+1),S=a.getX(p+2);n=Ys(this,o,t,i,c,h,d,x,_,S),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,y=u.length;v<y;v++){let p=u[v],f=o[p.materialIndex],x=Math.max(p.start,m.start),_=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=x,T=_;S<T;S+=3){let I=S,P=S+1,G=S+2;n=Ys(this,f,t,i,c,h,d,I,P,G),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let v=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let p=v,f=y;p<f;p+=3){let x=p,_=p+1,S=p+2;n=Ys(this,o,t,i,c,h,d,x,_,S),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function hd(s,t,e,i,n,r,o,a){let l;if(t.side===Ke?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===tn,a),l===null)return null;qs.copy(a),qs.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(qs);return c<e.near||c>e.far?null:{distance:c,point:qs.clone(),object:s}}function Ys(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,kn),s.getVertexPosition(l,Nn),s.getVertexPosition(c,Un);let h=hd(s,t,e,i,kn,Nn,Un,Xs);if(h){n&&(Hs.fromBufferAttribute(n,a),Gs.fromBufferAttribute(n,l),Ws.fromBufferAttribute(n,c),h.uv=zn.getInterpolation(Xs,kn,Nn,Un,Hs,Gs,Ws,new ae)),r&&(Hs.fromBufferAttribute(r,a),Gs.fromBufferAttribute(r,l),Ws.fromBufferAttribute(r,c),h.uv1=zn.getInterpolation(Xs,kn,Nn,Un,Hs,Gs,Ws,new ae),h.uv2=h.uv1),o&&(Gl.fromBufferAttribute(o,a),Wl.fromBufferAttribute(o,l),Xl.fromBufferAttribute(o,c),h.normal=zn.getInterpolation(Xs,kn,Nn,Un,Gl,Wl,Xl,new $),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new $,materialIndex:0};zn.getNormal(kn,Nn,Un,d.normal),h.face=d}return h}var xs=class s extends sn{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,m=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,n,o,2),v("x","z","y",1,-1,t,i,-e,n,o,3),v("x","y","z",1,-1,t,e,i,n,r,4),v("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Oi(c,3)),this.setAttribute("normal",new Oi(h,3)),this.setAttribute("uv",new Oi(d,2));function v(y,p,f,x,_,S,T,I,P,G,b){let C=S/P,J=T/G,dt=S/2,at=T/2,D=I/2,q=P+1,nt=G+1,Y=0,ht=0,et=new $;for(let mt=0;mt<nt;mt++){let z=mt*J-at;for(let it=0;it<q;it++){let wt=it*C-dt;et[y]=wt*x,et[p]=z*_,et[f]=D,c.push(et.x,et.y,et.z),et[y]=0,et[p]=0,et[f]=I>0?1:-1,h.push(et.x,et.y,et.z),d.push(it/P),d.push(1-mt/G),Y+=1}}for(let mt=0;mt<G;mt++)for(let z=0;z<P;z++){let it=u+z+q*mt,wt=u+z+q*(mt+1),Tt=u+(z+1)+q*(mt+1),At=u+(z+1)+q*mt;l.push(it,wt,At),l.push(wt,Tt,At),ht+=6}a.addGroup(m,ht,b),m+=ht,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Jn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Xe(s){let t={};for(let e=0;e<s.length;e++){let i=Jn(s[e]);for(let n in i)t[n]=i[n]}return t}function dd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Tc(s){return s.getRenderTarget()===null?s.outputColorSpace:ce.workingColorSpace}var ud={clone:Jn,merge:Xe},fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ei=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jn(t.uniforms),this.uniformsGroups=dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Kn=class extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=class extends Kn{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Dn=-90,On=1,Ra=class extends yi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ri(Dn,On,t,e);n.layers=this.layers,this.add(n);let r=new ri(Dn,On,t,e);r.layers=this.layers,this.add(r);let o=new ri(Dn,On,t,e);o.layers=this.layers,this.add(o);let a=new ri(Dn,On,t,e);a.layers=this.layers,this.add(a);let l=new ri(Dn,On,t,e);l.layers=this.layers,this.add(l);let c=new ri(Dn,On,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},pr=class extends xi{constructor(t,e,i,n,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:qn,super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ca=class extends Fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];e.encoding!==void 0&&(us("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===gn?Ne:hi),this.texture=new pr(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:li}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new xs(5,5,5),r=new Ei({name:"CubemapFromEquirect",uniforms:Jn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ke,blending:Ji});r.uniforms.tEquirect.value=e;let o=new ai(n,r),a=e.minFilter;return e.minFilter===ps&&(e.minFilter=li),new Ra(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},ha=new $,md=new $,gd=new jt,Ni=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=ha.subVectors(i,e).cross(md.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ha),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gd.getNormalMatrix(t),n=this.coplanarPoint(ha).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hn=new vs,Zs=new $,mr=class{constructor(t=new Ni,e=new Ni,i=new Ni,n=new Ni,r=new Ni,o=new Ni){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Di){let i=this.planes,n=t.elements,r=n[0],o=n[1],a=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],m=n[8],v=n[9],y=n[10],p=n[11],f=n[12],x=n[13],_=n[14],S=n[15];if(i[0].setComponents(l-r,u-c,p-m,S-f).normalize(),i[1].setComponents(l+r,u+c,p+m,S+f).normalize(),i[2].setComponents(l+o,u+h,p+v,S+x).normalize(),i[3].setComponents(l-o,u-h,p-v,S-x).normalize(),i[4].setComponents(l-a,u-d,p-y,S-_).normalize(),e===Di)i[5].setComponents(l+a,u+d,p+y,S+_).normalize();else if(e===sr)i[5].setComponents(a,d,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hn)}intersectsSprite(t){return hn.center.set(0,0,0),hn.radius=.7071067811865476,hn.applyMatrix4(t.matrixWorld),this.intersectsSphere(hn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Zs.x=n.normal.x>0?t.max.x:t.min.x,Zs.y=n.normal.y>0?t.max.y:t.min.y,Zs.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ac(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function vd(s,t){let e=t.isWebGL2,i=new WeakMap;function n(c,h){let d=c.array,u=c.usage,m=s.createBuffer();s.bindBuffer(h,m),s.bufferData(h,d,u),c.onUploadCallback();let v;if(d instanceof Float32Array)v=s.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=s.SHORT;else if(d instanceof Uint32Array)v=s.UNSIGNED_INT;else if(d instanceof Int32Array)v=s.INT;else if(d instanceof Int8Array)v=s.BYTE;else if(d instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version}}function r(c,h,d){let u=h.array,m=h.updateRange;s.bindBuffer(d,c),m.count===-1?s.bufferSubData(d,0,u):(e?s.bufferSubData(d,m.offset*u.BYTES_PER_ELEMENT,u,m.offset,m.count):s.bufferSubData(d,m.offset*u.BYTES_PER_ELEMENT,u.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(s.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=i.get(c);(!u||u.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=i.get(c);d===void 0?i.set(c,n(c,h)):d.version<c.version&&(r(d.buffer,c,h),d.version=c.version)}return{get:o,remove:a,update:l}}var Pa=class s extends sn{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,d=t/a,u=e/l,m=[],v=[],y=[],p=[];for(let f=0;f<h;f++){let x=f*u-o;for(let _=0;_<c;_++){let S=_*d-r;v.push(S,-x,0),y.push(0,0,1),p.push(_/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<a;x++){let _=x+c*f,S=x+c*(f+1),T=x+1+c*(f+1),I=x+1+c*f;m.push(_,S,I),m.push(S,T,I)}this.setIndex(m),this.setAttribute("position",new Oi(v,3)),this.setAttribute("normal",new Oi(y,3)),this.setAttribute("uv",new Oi(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ad=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Cd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Pd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,zd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Vd=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Hd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yd=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Zd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,su=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ru=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,au=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ou=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,cu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,hu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,du=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fu=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	anisotropyV /= material.anisotropy;
	material.anisotropy = saturate( material.anisotropy );
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x - tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x + tbn[ 0 ] * anisotropyV.y;
#endif`,mu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gu=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_u=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,bu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,wu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Su=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Tu=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Au=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ru=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cu=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Lu=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Iu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,ku=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Nu=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Uu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Du=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ou=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fu=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,zu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Xu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$u=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ju=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ku=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,ju=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Qu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,tf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ef=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,sf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,af=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,of=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,hf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,df=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,mf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bf=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,wf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Sf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ef=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Af=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pf=`#include <common>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Lf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,If=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Uf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Df=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Of=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ff=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Vf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Xf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qf=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$f=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Kt={alphahash_fragment:xd,alphahash_pars_fragment:yd,alphamap_fragment:_d,alphamap_pars_fragment:Md,alphatest_fragment:bd,alphatest_pars_fragment:wd,aomap_fragment:Sd,aomap_pars_fragment:Ed,begin_vertex:Td,beginnormal_vertex:Ad,bsdfs:Rd,iridescence_fragment:Cd,bumpmap_pars_fragment:Pd,clipping_planes_fragment:Ld,clipping_planes_pars_fragment:Id,clipping_planes_pars_vertex:kd,clipping_planes_vertex:Nd,color_fragment:Ud,color_pars_fragment:Dd,color_pars_vertex:Od,color_vertex:Fd,common:zd,cube_uv_reflection_fragment:Bd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Hd,displacementmap_vertex:Gd,emissivemap_fragment:Wd,emissivemap_pars_fragment:Xd,colorspace_fragment:qd,colorspace_pars_fragment:Yd,envmap_fragment:Zd,envmap_common_pars_fragment:$d,envmap_pars_fragment:Jd,envmap_pars_vertex:Kd,envmap_physical_pars_fragment:cu,envmap_vertex:jd,fog_vertex:Qd,fog_pars_vertex:tu,fog_fragment:eu,fog_pars_fragment:iu,gradientmap_pars_fragment:nu,lightmap_fragment:su,lightmap_pars_fragment:ru,lights_lambert_fragment:au,lights_lambert_pars_fragment:ou,lights_pars_begin:lu,lights_toon_fragment:hu,lights_toon_pars_fragment:du,lights_phong_fragment:uu,lights_phong_pars_fragment:fu,lights_physical_fragment:pu,lights_physical_pars_fragment:mu,lights_fragment_begin:gu,lights_fragment_maps:vu,lights_fragment_end:xu,logdepthbuf_fragment:yu,logdepthbuf_pars_fragment:_u,logdepthbuf_pars_vertex:Mu,logdepthbuf_vertex:bu,map_fragment:wu,map_pars_fragment:Su,map_particle_fragment:Eu,map_particle_pars_fragment:Tu,metalnessmap_fragment:Au,metalnessmap_pars_fragment:Ru,morphcolor_vertex:Cu,morphnormal_vertex:Pu,morphtarget_pars_vertex:Lu,morphtarget_vertex:Iu,normal_fragment_begin:ku,normal_fragment_maps:Nu,normal_pars_fragment:Uu,normal_pars_vertex:Du,normal_vertex:Ou,normalmap_pars_fragment:Fu,clearcoat_normal_fragment_begin:zu,clearcoat_normal_fragment_maps:Bu,clearcoat_pars_fragment:Vu,iridescence_pars_fragment:Hu,opaque_fragment:Gu,packing:Wu,premultiplied_alpha_fragment:Xu,project_vertex:qu,dithering_fragment:Yu,dithering_pars_fragment:Zu,roughnessmap_fragment:$u,roughnessmap_pars_fragment:Ju,shadowmap_pars_fragment:Ku,shadowmap_pars_vertex:ju,shadowmap_vertex:Qu,shadowmask_pars_fragment:tf,skinbase_vertex:ef,skinning_pars_vertex:nf,skinning_vertex:sf,skinnormal_vertex:rf,specularmap_fragment:af,specularmap_pars_fragment:of,tonemapping_fragment:lf,tonemapping_pars_fragment:cf,transmission_fragment:hf,transmission_pars_fragment:df,uv_pars_fragment:uf,uv_pars_vertex:ff,uv_vertex:pf,worldpos_vertex:mf,background_vert:gf,background_frag:vf,backgroundCube_vert:xf,backgroundCube_frag:yf,cube_vert:_f,cube_frag:Mf,depth_vert:bf,depth_frag:wf,distanceRGBA_vert:Sf,distanceRGBA_frag:Ef,equirect_vert:Tf,equirect_frag:Af,linedashed_vert:Rf,linedashed_frag:Cf,meshbasic_vert:Pf,meshbasic_frag:Lf,meshlambert_vert:If,meshlambert_frag:kf,meshmatcap_vert:Nf,meshmatcap_frag:Uf,meshnormal_vert:Df,meshnormal_frag:Of,meshphong_vert:Ff,meshphong_frag:zf,meshphysical_vert:Bf,meshphysical_frag:Vf,meshtoon_vert:Hf,meshtoon_frag:Gf,points_vert:Wf,points_frag:Xf,shadow_vert:qf,shadow_frag:Yf,sprite_vert:Zf,sprite_frag:$f},bt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Si={basic:{uniforms:Xe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Xe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Xe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Xe([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Xe([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Xe([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Xe([bt.points,bt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Xe([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Xe([bt.common,bt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Xe([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Xe([bt.sprite,bt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Xe([bt.common,bt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Xe([bt.lights,bt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Si.physical={uniforms:Xe([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var $s={r:0,b:0,g:0};function Jf(s,t,e,i,n,r,o){let a=new ne(0),l=r===!0?0:1,c,h,d=null,u=0,m=null;function v(p,f){let x=!1,_=f.isScene===!0?f.background:null;_&&_.isTexture&&(_=(f.backgroundBlurriness>0?e:t).get(_)),_===null?y(a,l):_&&_.isColor&&(y(_,1),x=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),_&&(_.isCubeTexture||_.mapping===_r)?(h===void 0&&(h=new ai(new xs(1,1,1),new Ei({name:"BackgroundCubeMaterial",uniforms:Jn(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=ce.getTransfer(_.colorSpace)!==fe,(d!==_||u!==_.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,m=s.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ai(new Pa(2,2),new Ei({name:"BackgroundMaterial",uniforms:Jn(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=ce.getTransfer(_.colorSpace)!==fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,m=s.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function y(p,f){p.getRGB($s,Tc(s)),i.buffers.color.setClear($s.r,$s.g,$s.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(p,f=1){a.set(p),l=f,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,y(a,l)},render:v}}function Kf(s,t,e,i){let n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=p(null),c=l,h=!1;function d(D,q,nt,Y,ht){let et=!1;if(o){let mt=y(Y,nt,q);c!==mt&&(c=mt,m(c.object)),et=f(D,Y,nt,ht),et&&x(D,Y,nt,ht)}else{let mt=q.wireframe===!0;(c.geometry!==Y.id||c.program!==nt.id||c.wireframe!==mt)&&(c.geometry=Y.id,c.program=nt.id,c.wireframe=mt,et=!0)}ht!==null&&e.update(ht,s.ELEMENT_ARRAY_BUFFER),(et||h)&&(h=!1,G(D,q,nt,Y),ht!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ht).buffer))}function u(){return i.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function m(D){return i.isWebGL2?s.bindVertexArray(D):r.bindVertexArrayOES(D)}function v(D){return i.isWebGL2?s.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function y(D,q,nt){let Y=nt.wireframe===!0,ht=a[D.id];ht===void 0&&(ht={},a[D.id]=ht);let et=ht[q.id];et===void 0&&(et={},ht[q.id]=et);let mt=et[Y];return mt===void 0&&(mt=p(u()),et[Y]=mt),mt}function p(D){let q=[],nt=[],Y=[];for(let ht=0;ht<n;ht++)q[ht]=0,nt[ht]=0,Y[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:nt,attributeDivisors:Y,object:D,attributes:{},index:null}}function f(D,q,nt,Y){let ht=c.attributes,et=q.attributes,mt=0,z=nt.getAttributes();for(let it in z)if(z[it].location>=0){let Tt=ht[it],At=et[it];if(At===void 0&&(it==="instanceMatrix"&&D.instanceMatrix&&(At=D.instanceMatrix),it==="instanceColor"&&D.instanceColor&&(At=D.instanceColor)),Tt===void 0||Tt.attribute!==At||At&&Tt.data!==At.data)return!0;mt++}return c.attributesNum!==mt||c.index!==Y}function x(D,q,nt,Y){let ht={},et=q.attributes,mt=0,z=nt.getAttributes();for(let it in z)if(z[it].location>=0){let Tt=et[it];Tt===void 0&&(it==="instanceMatrix"&&D.instanceMatrix&&(Tt=D.instanceMatrix),it==="instanceColor"&&D.instanceColor&&(Tt=D.instanceColor));let At={};At.attribute=Tt,Tt&&Tt.data&&(At.data=Tt.data),ht[it]=At,mt++}c.attributes=ht,c.attributesNum=mt,c.index=Y}function _(){let D=c.newAttributes;for(let q=0,nt=D.length;q<nt;q++)D[q]=0}function S(D){T(D,0)}function T(D,q){let nt=c.newAttributes,Y=c.enabledAttributes,ht=c.attributeDivisors;nt[D]=1,Y[D]===0&&(s.enableVertexAttribArray(D),Y[D]=1),ht[D]!==q&&((i.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,q),ht[D]=q)}function I(){let D=c.newAttributes,q=c.enabledAttributes;for(let nt=0,Y=q.length;nt<Y;nt++)q[nt]!==D[nt]&&(s.disableVertexAttribArray(nt),q[nt]=0)}function P(D,q,nt,Y,ht,et,mt){mt===!0?s.vertexAttribIPointer(D,q,nt,ht,et):s.vertexAttribPointer(D,q,nt,Y,ht,et)}function G(D,q,nt,Y){if(i.isWebGL2===!1&&(D.isInstancedMesh||Y.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let ht=Y.attributes,et=nt.getAttributes(),mt=q.defaultAttributeValues;for(let z in et){let it=et[z];if(it.location>=0){let wt=ht[z];if(wt===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(wt=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(wt=D.instanceColor)),wt!==void 0){let Tt=wt.normalized,At=wt.itemSize,Ut=e.get(wt);if(Ut===void 0)continue;let qt=Ut.buffer,Nt=Ut.type,Ot=Ut.bytesPerElement,oe=i.isWebGL2===!0&&(Nt===s.INT||Nt===s.UNSIGNED_INT||wt.gpuType===gc);if(wt.isInterleavedBufferAttribute){let Ht=wt.data,X=Ht.stride,be=wt.offset;if(Ht.isInstancedInterleavedBuffer){for(let kt=0;kt<it.locationSize;kt++)T(it.location+kt,Ht.meshPerAttribute);D.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let kt=0;kt<it.locationSize;kt++)S(it.location+kt);s.bindBuffer(s.ARRAY_BUFFER,qt);for(let kt=0;kt<it.locationSize;kt++)P(it.location+kt,At/it.locationSize,Nt,Tt,X*Ot,(be+At/it.locationSize*kt)*Ot,oe)}else{if(wt.isInstancedBufferAttribute){for(let Ht=0;Ht<it.locationSize;Ht++)T(it.location+Ht,wt.meshPerAttribute);D.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Ht=0;Ht<it.locationSize;Ht++)S(it.location+Ht);s.bindBuffer(s.ARRAY_BUFFER,qt);for(let Ht=0;Ht<it.locationSize;Ht++)P(it.location+Ht,At/it.locationSize,Nt,Tt,At*Ot,At/it.locationSize*Ht*Ot,oe)}}else if(mt!==void 0){let Tt=mt[z];if(Tt!==void 0)switch(Tt.length){case 2:s.vertexAttrib2fv(it.location,Tt);break;case 3:s.vertexAttrib3fv(it.location,Tt);break;case 4:s.vertexAttrib4fv(it.location,Tt);break;default:s.vertexAttrib1fv(it.location,Tt)}}}}I()}function b(){dt();for(let D in a){let q=a[D];for(let nt in q){let Y=q[nt];for(let ht in Y)v(Y[ht].object),delete Y[ht];delete q[nt]}delete a[D]}}function C(D){if(a[D.id]===void 0)return;let q=a[D.id];for(let nt in q){let Y=q[nt];for(let ht in Y)v(Y[ht].object),delete Y[ht];delete q[nt]}delete a[D.id]}function J(D){for(let q in a){let nt=a[q];if(nt[D.id]===void 0)continue;let Y=nt[D.id];for(let ht in Y)v(Y[ht].object),delete Y[ht];delete nt[D.id]}}function dt(){at(),h=!0,c!==l&&(c=l,m(c.object))}function at(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:dt,resetDefaultState:at,dispose:b,releaseStatesOfGeometry:C,releaseStatesOfProgram:J,initAttributes:_,enableAttribute:S,disableUnusedAttributes:I}}function jf(s,t,e,i){let n=i.isWebGL2,r;function o(c){r=c}function a(c,h){s.drawArrays(r,c,h),e.update(h,r,1)}function l(c,h,d){if(d===0)return;let u,m;if(n)u=s,m="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[m](r,c,h,d),e.update(h,r,d)}this.setMode=o,this.render=a,this.renderInstances=l}function Qf(s,t,e){let i;function n(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),f=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=u>0,S=o||t.has("OES_texture_float"),T=_&&S,I=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:n,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:m,maxCubemapSize:v,maxAttributes:y,maxVertexUniforms:p,maxVaryings:f,maxFragmentUniforms:x,vertexTextures:_,floatFragmentTextures:S,floatVertexTextures:T,maxSamples:I}}function tp(s){let t=this,e=null,i=0,n=!1,r=!1,o=new Ni,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||n;return n=u,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let v=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,f=s.get(d);if(!n||v===null||v.length===0||r&&!p)r?h(null):c();else{let x=r?0:i,_=x*4,S=f.clippingState||null;l.value=S,S=h(v,u,_,m);for(let T=0;T!==_;++T)S[T]=e[T];f.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,m,v){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,v!==!0||p===null){let f=m+y*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<f)&&(p=new Float32Array(f));for(let _=0,S=m;_!==y;++_,S+=4)o.copy(d[_]).applyMatrix4(x,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function ep(s){let t=new WeakMap;function e(o,a){return a===va?o.mapping=qn:a===xa&&(o.mapping=Yn),o}function i(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){let a=o.mapping;if(a===va||a===xa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ca(l.height/2);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var La=class extends Kn{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bn=4,ql=[.125,.215,.35,.446,.526,.582],fn=20,da=new La,Yl=new ne,ua=null,fa=0,pa=0,dn=(1+Math.sqrt(5))/2,Fn=1/dn,Zl=[new $(1,1,1),new $(-1,1,1),new $(1,1,-1),new $(-1,1,-1),new $(0,dn,Fn),new $(0,dn,-Fn),new $(Fn,0,dn),new $(-Fn,0,dn),new $(dn,Fn,0),new $(-dn,Fn,0)],gr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){ua=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ua,fa,pa),t.scissorTest=!1,Js(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qn||t.mapping===Yn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ua=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:ms,format:gi,colorSpace:vi,depthBuffer:!1},n=$l(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$l(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ip(r)),this._blurMaterial=np(r,t,e)}return n}_compileMaterial(t){let e=new ai(this._lodPlanes[0],t);this._renderer.compile(e,da)}_sceneToCubeUV(t,e,i,n){let a=new ri(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Yl),h.toneMapping=Ki,h.autoClear=!1;let m=new dr({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),v=new ai(new xs,m),y=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,y=!0):(m.color.copy(Yl),y=!0);for(let f=0;f<6;f++){let x=f%3;x===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):x===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let _=this._cubeSize;Js(n,x*_,f>2?_:0,_,_),h.setRenderTarget(n),y&&h.render(v,a),h.render(t,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===qn||t.mapping===Yn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jl());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new ai(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Js(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,da)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let r=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),o=Zl[(n-1)%Zl.length];this._blur(t,n-1,n,r,o)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ai(this._lodPlanes[n],c),u=c.uniforms,m=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*fn-1),y=r/v,p=isFinite(r)?1+Math.floor(h*y):fn;p>fn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${fn}`);let f=[],x=0;for(let P=0;P<fn;++P){let G=P/y,b=Math.exp(-G*G/2);f.push(b),P===0?x+=b:P<p&&(x+=2*b)}for(let P=0;P<f.length;P++)f[P]=f[P]/x;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=v,u.mipInt.value=_-i;let S=this._sizeLods[n],T=3*S*(n>_-Bn?n-_+Bn:0),I=4*(this._cubeSize-S);Js(e,T,I,3*S,2*S),l.setRenderTarget(e),l.render(d,da)}};function ip(s){let t=[],e=[],i=[],n=s,r=s-Bn+1+ql.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let l=1/a;o>s-Bn?l=ql[o-s+Bn-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,v=6,y=3,p=2,f=1,x=new Float32Array(y*v*m),_=new Float32Array(p*v*m),S=new Float32Array(f*v*m);for(let I=0;I<m;I++){let P=I%3*2/3-1,G=I>2?0:-1,b=[P,G,0,P+2/3,G,0,P+2/3,G+1,0,P,G,0,P+2/3,G+1,0,P,G+1,0];x.set(b,y*v*I),_.set(u,p*v*I);let C=[I,I,I,I,I,I];S.set(C,f*v*I)}let T=new sn;T.setAttribute("position",new Ue(x,y)),T.setAttribute("uv",new Ue(_,p)),T.setAttribute("faceIndex",new Ue(S,f)),t.push(T),n>Bn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function $l(s,t,e){let i=new Fi(s,t,e);return i.texture.mapping=_r,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Js(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function np(s,t,e){let i=new Float32Array(fn),n=new $(0,1,0);return new Ei({name:"SphericalGaussianBlur",defines:{n:fn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:ro(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Jl(){return new Ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ro(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Kl(){return new Ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ro(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function ro(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sp(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===va||l===xa,h=l===qn||l===Yn;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new gr(s)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(c&&d&&d.height>0||h&&d&&n(d)){e===null&&(e=new gr(s));let u=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function n(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function rp(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?e("EXT_color_buffer_float"):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let n=e(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function ap(s,t,e,i){let n={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let v in u.attributes)t.remove(u.attributes[v]);for(let v in u.morphAttributes){let y=u.morphAttributes[v];for(let p=0,f=y.length;p<f;p++)t.remove(y[p])}u.removeEventListener("dispose",o),delete n[u.id];let m=r.get(u);m&&(t.remove(m),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return n[u.id]===!0||(u.addEventListener("dispose",o),n[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let v in u)t.update(u[v],s.ARRAY_BUFFER);let m=d.morphAttributes;for(let v in m){let y=m[v];for(let p=0,f=y.length;p<f;p++)t.update(y[p],s.ARRAY_BUFFER)}}function c(d){let u=[],m=d.index,v=d.attributes.position,y=0;if(m!==null){let x=m.array;y=m.version;for(let _=0,S=x.length;_<S;_+=3){let T=x[_+0],I=x[_+1],P=x[_+2];u.push(T,I,I,P,P,T)}}else if(v!==void 0){let x=v.array;y=v.version;for(let _=0,S=x.length/3-1;_<S;_+=3){let T=_+0,I=_+1,P=_+2;u.push(T,I,I,P,P,T)}}else return;let p=new(Sc(u)?fr:ur)(u,1);p.version=y;let f=r.get(d);f&&t.remove(f),r.set(d,p)}function h(d){let u=r.get(d);if(u){let m=d.index;m!==null&&u.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function op(s,t,e,i){let n=i.isWebGL2,r;function o(u){r=u}let a,l;function c(u){a=u.type,l=u.bytesPerElement}function h(u,m){s.drawElements(r,m,a,u*l),e.update(m,r,1)}function d(u,m,v){if(v===0)return;let y,p;if(n)y=s,p="drawElementsInstanced";else if(y=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[p](r,m,a,u*l,v),e.update(m,r,v)}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=d}function lp(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function cp(s,t){return s[0]-t[0]}function hp(s,t){return Math.abs(t[1])-Math.abs(s[1])}function dp(s,t,e){let i={},n=new Float32Array(8),r=new WeakMap,o=new _e,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,d){let u=c.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=m!==void 0?m.length:0,y=r.get(h);if(y===void 0||y.count!==v){let D=function(){dt.dispose(),r.delete(h),h.removeEventListener("dispose",D)};y!==void 0&&y.texture.dispose();let x=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,T=h.morphAttributes.position||[],I=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],G=0;x===!0&&(G=1),_===!0&&(G=2),S===!0&&(G=3);let b=h.attributes.position.count*G,C=1;b>t.maxTextureSize&&(C=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let J=new Float32Array(b*C*4*v),dt=new lr(J,b,C,v);dt.type=$i,dt.needsUpdate=!0;let at=G*4;for(let q=0;q<v;q++){let nt=T[q],Y=I[q],ht=P[q],et=b*C*4*q;for(let mt=0;mt<nt.count;mt++){let z=mt*at;x===!0&&(o.fromBufferAttribute(nt,mt),J[et+z+0]=o.x,J[et+z+1]=o.y,J[et+z+2]=o.z,J[et+z+3]=0),_===!0&&(o.fromBufferAttribute(Y,mt),J[et+z+4]=o.x,J[et+z+5]=o.y,J[et+z+6]=o.z,J[et+z+7]=0),S===!0&&(o.fromBufferAttribute(ht,mt),J[et+z+8]=o.x,J[et+z+9]=o.y,J[et+z+10]=o.z,J[et+z+11]=ht.itemSize===4?o.w:1)}}y={count:v,texture:dt,size:new ae(b,C)},r.set(h,y),h.addEventListener("dispose",D)}let p=0;for(let x=0;x<u.length;x++)p+=u[x];let f=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(s,"morphTargetBaseInfluence",f),d.getUniforms().setValue(s,"morphTargetInfluences",u),d.getUniforms().setValue(s,"morphTargetsTexture",y.texture,e),d.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}else{let m=u===void 0?0:u.length,v=i[h.id];if(v===void 0||v.length!==m){v=[];for(let _=0;_<m;_++)v[_]=[_,0];i[h.id]=v}for(let _=0;_<m;_++){let S=v[_];S[0]=_,S[1]=u[_]}v.sort(hp);for(let _=0;_<8;_++)_<m&&v[_][1]?(a[_][0]=v[_][0],a[_][1]=v[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(cp);let y=h.morphAttributes.position,p=h.morphAttributes.normal,f=0;for(let _=0;_<8;_++){let S=a[_],T=S[0],I=S[1];T!==Number.MAX_SAFE_INTEGER&&I?(y&&h.getAttribute("morphTarget"+_)!==y[T]&&h.setAttribute("morphTarget"+_,y[T]),p&&h.getAttribute("morphNormal"+_)!==p[T]&&h.setAttribute("morphNormal"+_,p[T]),n[_]=I,f+=I):(y&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),p&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),n[_]=0)}let x=h.morphTargetsRelative?1:1-f;d.getUniforms().setValue(s,"morphTargetBaseInfluence",x),d.getUniforms().setValue(s,"morphTargetInfluences",n)}}return{update:l}}function up(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function o(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Rc=new xi,Cc=new lr,Pc=new Ta,Lc=new pr,jl=[],Ql=[],tc=new Float32Array(16),ec=new Float32Array(9),ic=new Float32Array(4);function Qn(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=jl[n];if(r===void 0&&(r=new Float32Array(n),jl[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Se(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ee(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function br(s,t){let e=Ql[t];e===void 0&&(e=new Int32Array(t),Ql[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function fp(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function pp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2fv(this.addr,t),Ee(e,t)}}function mp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;s.uniform3fv(this.addr,t),Ee(e,t)}}function gp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4fv(this.addr,t),Ee(e,t)}}function vp(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Se(e,i))return;ic.set(i),s.uniformMatrix2fv(this.addr,!1,ic),Ee(e,i)}}function xp(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Se(e,i))return;ec.set(i),s.uniformMatrix3fv(this.addr,!1,ec),Ee(e,i)}}function yp(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Se(e,i))return;tc.set(i),s.uniformMatrix4fv(this.addr,!1,tc),Ee(e,i)}}function _p(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Mp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2iv(this.addr,t),Ee(e,t)}}function bp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;s.uniform3iv(this.addr,t),Ee(e,t)}}function wp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4iv(this.addr,t),Ee(e,t)}}function Sp(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ep(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2uiv(this.addr,t),Ee(e,t)}}function Tp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;s.uniform3uiv(this.addr,t),Ee(e,t)}}function Ap(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4uiv(this.addr,t),Ee(e,t)}}function Rp(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2D(t||Rc,n)}function Cp(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Pc,n)}function Pp(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Lc,n)}function Lp(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Cc,n)}function Ip(s){switch(s){case 5126:return fp;case 35664:return pp;case 35665:return mp;case 35666:return gp;case 35674:return vp;case 35675:return xp;case 35676:return yp;case 5124:case 35670:return _p;case 35667:case 35671:return Mp;case 35668:case 35672:return bp;case 35669:case 35673:return wp;case 5125:return Sp;case 36294:return Ep;case 36295:return Tp;case 36296:return Ap;case 35678:case 36198:case 36298:case 36306:case 35682:return Rp;case 35679:case 36299:case 36307:return Cp;case 35680:case 36300:case 36308:case 36293:return Pp;case 36289:case 36303:case 36311:case 36292:return Lp}}function kp(s,t){s.uniform1fv(this.addr,t)}function Np(s,t){let e=Qn(t,this.size,2);s.uniform2fv(this.addr,e)}function Up(s,t){let e=Qn(t,this.size,3);s.uniform3fv(this.addr,e)}function Dp(s,t){let e=Qn(t,this.size,4);s.uniform4fv(this.addr,e)}function Op(s,t){let e=Qn(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Fp(s,t){let e=Qn(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function zp(s,t){let e=Qn(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Bp(s,t){s.uniform1iv(this.addr,t)}function Vp(s,t){s.uniform2iv(this.addr,t)}function Hp(s,t){s.uniform3iv(this.addr,t)}function Gp(s,t){s.uniform4iv(this.addr,t)}function Wp(s,t){s.uniform1uiv(this.addr,t)}function Xp(s,t){s.uniform2uiv(this.addr,t)}function qp(s,t){s.uniform3uiv(this.addr,t)}function Yp(s,t){s.uniform4uiv(this.addr,t)}function Zp(s,t,e){let i=this.cache,n=t.length,r=br(e,n);Se(i,r)||(s.uniform1iv(this.addr,r),Ee(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Rc,r[o])}function $p(s,t,e){let i=this.cache,n=t.length,r=br(e,n);Se(i,r)||(s.uniform1iv(this.addr,r),Ee(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Pc,r[o])}function Jp(s,t,e){let i=this.cache,n=t.length,r=br(e,n);Se(i,r)||(s.uniform1iv(this.addr,r),Ee(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Lc,r[o])}function Kp(s,t,e){let i=this.cache,n=t.length,r=br(e,n);Se(i,r)||(s.uniform1iv(this.addr,r),Ee(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Cc,r[o])}function jp(s){switch(s){case 5126:return kp;case 35664:return Np;case 35665:return Up;case 35666:return Dp;case 35674:return Op;case 35675:return Fp;case 35676:return zp;case 5124:case 35670:return Bp;case 35667:case 35671:return Vp;case 35668:case 35672:return Hp;case 35669:case 35673:return Gp;case 5125:return Wp;case 36294:return Xp;case 36295:return qp;case 36296:return Yp;case 35678:case 36198:case 36298:case 36306:case 35682:return Zp;case 35679:case 36299:case 36307:return $p;case 35680:case 36300:case 36308:case 36293:return Jp;case 36289:case 36303:case 36311:case 36292:return Kp}}var Ia=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.setValue=Ip(e.type)}},ka=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.size=e.size,this.setValue=jp(e.type)}},Na=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},ma=/(\w+)(\])?(\[|\.)?/g;function nc(s,t){s.seq.push(t),s.map[t.id]=t}function Qp(s,t,e){let i=s.name,n=i.length;for(ma.lastIndex=0;;){let r=ma.exec(i),o=ma.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){nc(e,c===void 0?new Ia(a,s,t):new ka(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Na(a),nc(e,d)),e=d}}}var Wn=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);Qp(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function sc(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var t0=37297,e0=0;function i0(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function n0(s){let t=ce.getPrimaries(ce.workingColorSpace),e=ce.getPrimaries(s),i;switch(t===e?i="":t===nr&&e===ir?i="LinearDisplayP3ToLinearSRGB":t===ir&&e===nr&&(i="LinearSRGBToLinearDisplayP3"),s){case vi:case Mr:return[i,"LinearTransferOETF"];case Ne:case so:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[i,"LinearTransferOETF"]}}function rc(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+i0(s.getShaderSource(t),o)}else return n}function s0(s,t){let e=n0(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function r0(s,t){let e;switch(t){case bh:e="Linear";break;case wh:e="Reinhard";break;case Sh:e="OptimizedCineon";break;case Eh:e="ACESFilmic";break;case Th:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function a0(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ds).join(`
`)}function o0(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function l0(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ds(s){return s!==""}function ac(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function oc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ua(s){return s.replace(c0,d0)}var h0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function d0(s,t){let e=Kt[t];if(e===void 0){let i=h0.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ua(e)}var u0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lc(s){return s.replace(u0,f0)}function f0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function cc(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function p0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===fc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Qc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ki&&(t="SHADOWMAP_TYPE_VSM"),t}function m0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case qn:case Yn:t="ENVMAP_TYPE_CUBE";break;case _r:t="ENVMAP_TYPE_CUBE_UV";break}return t}function g0(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Yn&&(t="ENVMAP_MODE_REFRACTION"),t}function v0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case pc:t="ENVMAP_BLENDING_MULTIPLY";break;case _h:t="ENVMAP_BLENDING_MIX";break;case Mh:t="ENVMAP_BLENDING_ADD";break}return t}function x0(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function y0(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=p0(e),c=m0(e),h=g0(e),d=v0(e),u=x0(e),m=e.isWebGL2?"":a0(e),v=o0(r),y=n.createProgram(),p,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ds).join(`
`),p.length>0&&(p+=`
`),f=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ds).join(`
`),f.length>0&&(f+=`
`)):(p=[cc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),f=[m,cc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Ki?r0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,s0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ds).join(`
`)),o=Ua(o),o=ac(o,e),o=oc(o,e),a=Ua(a),a=ac(a,e),a=oc(a,e),o=lc(o),a=lc(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===gs?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=x+p+o,S=x+f+a,T=sc(n,n.VERTEX_SHADER,_),I=sc(n,n.FRAGMENT_SHADER,S);n.attachShader(y,T),n.attachShader(y,I),e.index0AttributeName!==void 0?n.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(y,0,"position"),n.linkProgram(y);function P(J){if(s.debug.checkShaderErrors){let dt=n.getProgramInfoLog(y).trim(),at=n.getShaderInfoLog(T).trim(),D=n.getShaderInfoLog(I).trim(),q=!0,nt=!0;if(n.getProgramParameter(y,n.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,y,T,I);else{let Y=rc(n,T,"vertex"),ht=rc(n,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(y,n.VALIDATE_STATUS)+`

Program Info Log: `+dt+`
`+Y+`
`+ht)}else dt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",dt):(at===""||D==="")&&(nt=!1);nt&&(J.diagnostics={runnable:q,programLog:dt,vertexShader:{log:at,prefix:p},fragmentShader:{log:D,prefix:f}})}n.deleteShader(T),n.deleteShader(I),G=new Wn(n,y),b=l0(n,y)}let G;this.getUniforms=function(){return G===void 0&&P(this),G};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(y,t0)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e0++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=I,this}var _0=0,Da=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Oa(t),e.set(t,i)),i}},Oa=class{constructor(t){this.id=_0++,this.code=t,this.usedTimes=0}};function M0(s,t,e,i,n,r,o){let a=new hr,l=new Da,c=[],h=n.isWebGL2,d=n.logarithmicDepthBuffer,u=n.vertexTextures,m=n.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return b===0?"uv":`uv${b}`}function p(b,C,J,dt,at){let D=dt.fog,q=at.geometry,nt=b.isMeshStandardMaterial?dt.environment:null,Y=(b.isMeshStandardMaterial?e:t).get(b.envMap||nt),ht=Y&&Y.mapping===_r?Y.image.height:null,et=v[b.type];b.precision!==null&&(m=n.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let mt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,z=mt!==void 0?mt.length:0,it=0;q.morphAttributes.position!==void 0&&(it=1),q.morphAttributes.normal!==void 0&&(it=2),q.morphAttributes.color!==void 0&&(it=3);let wt,Tt,At,Ut;if(et){let Et=Si[et];wt=Et.vertexShader,Tt=Et.fragmentShader}else wt=b.vertexShader,Tt=b.fragmentShader,l.update(b),At=l.getVertexShaderID(b),Ut=l.getFragmentShaderID(b);let qt=s.getRenderTarget(),Nt=at.isInstancedMesh===!0,Ot=!!b.map,oe=!!b.matcap,Ht=!!Y,X=!!b.aoMap,be=!!b.lightMap,kt=!!b.bumpMap,Wt=!!b.normalMap,zt=!!b.displacementMap,he=!!b.emissiveMap,Dt=!!b.metalnessMap,$t=!!b.roughnessMap,E=b.anisotropy>0,k=b.clearcoat>0,F=b.iridescence>0,M=b.sheen>0,g=b.transmission>0,R=E&&!!b.anisotropyMap,A=k&&!!b.clearcoatMap,N=k&&!!b.clearcoatNormalMap,B=k&&!!b.clearcoatRoughnessMap,U=F&&!!b.iridescenceMap,O=F&&!!b.iridescenceThicknessMap,W=M&&!!b.sheenColorMap,pt=M&&!!b.sheenRoughnessMap,vt=!!b.specularMap,tt=!!b.specularColorMap,st=!!b.specularIntensityMap,ot=g&&!!b.transmissionMap,lt=g&&!!b.thicknessMap,xt=!!b.gradientMap,ut=!!b.alphaMap,Mt=b.alphaTest>0,L=!!b.alphaHash,ft=!!b.extensions,rt=!!q.attributes.uv1,K=!!q.attributes.uv2,ct=!!q.attributes.uv3,_t=Ki;return b.toneMapped&&(qt===null||qt.isXRRenderTarget===!0)&&(_t=s.toneMapping),{isWebGL2:h,shaderID:et,shaderType:b.type,shaderName:b.name,vertexShader:wt,fragmentShader:Tt,defines:b.defines,customVertexShaderID:At,customFragmentShaderID:Ut,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,instancing:Nt,instancingColor:Nt&&at.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:qt===null?s.outputColorSpace:qt.isXRRenderTarget===!0?qt.texture.colorSpace:vi,map:Ot,matcap:oe,envMap:Ht,envMapMode:Ht&&Y.mapping,envMapCubeUVHeight:ht,aoMap:X,lightMap:be,bumpMap:kt,normalMap:Wt,displacementMap:u&&zt,emissiveMap:he,normalMapObjectSpace:Wt&&b.normalMapType===Bh,normalMapTangentSpace:Wt&&b.normalMapType===zh,metalnessMap:Dt,roughnessMap:$t,anisotropy:E,anisotropyMap:R,clearcoat:k,clearcoatMap:A,clearcoatNormalMap:N,clearcoatRoughnessMap:B,iridescence:F,iridescenceMap:U,iridescenceThicknessMap:O,sheen:M,sheenColorMap:W,sheenRoughnessMap:pt,specularMap:vt,specularColorMap:tt,specularIntensityMap:st,transmission:g,transmissionMap:ot,thicknessMap:lt,gradientMap:xt,opaque:b.transparent===!1&&b.blending===Hn,alphaMap:ut,alphaTest:Mt,alphaHash:L,combine:b.combine,mapUv:Ot&&y(b.map.channel),aoMapUv:X&&y(b.aoMap.channel),lightMapUv:be&&y(b.lightMap.channel),bumpMapUv:kt&&y(b.bumpMap.channel),normalMapUv:Wt&&y(b.normalMap.channel),displacementMapUv:zt&&y(b.displacementMap.channel),emissiveMapUv:he&&y(b.emissiveMap.channel),metalnessMapUv:Dt&&y(b.metalnessMap.channel),roughnessMapUv:$t&&y(b.roughnessMap.channel),anisotropyMapUv:R&&y(b.anisotropyMap.channel),clearcoatMapUv:A&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:N&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:U&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:O&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:W&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:pt&&y(b.sheenRoughnessMap.channel),specularMapUv:vt&&y(b.specularMap.channel),specularColorMapUv:tt&&y(b.specularColorMap.channel),specularIntensityMapUv:st&&y(b.specularIntensityMap.channel),transmissionMapUv:ot&&y(b.transmissionMap.channel),thicknessMapUv:lt&&y(b.thicknessMap.channel),alphaMapUv:ut&&y(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Wt||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,vertexUv1s:rt,vertexUv2s:K,vertexUv3s:ct,pointsUvs:at.isPoints===!0&&!!q.attributes.uv&&(Ot||ut),fog:!!D,useFog:b.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:at.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:it,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&J.length>0,shadowMapType:s.shadowMap.type,toneMapping:_t,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Ot&&b.map.isVideoTexture===!0&&ce.getTransfer(b.map.colorSpace)===fe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ci,flipSided:b.side===Ke,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:ft&&b.extensions.derivatives===!0,extensionFragDepth:ft&&b.extensions.fragDepth===!0,extensionDrawBuffers:ft&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:ft&&b.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function f(b){let C=[];if(b.shaderID?C.push(b.shaderID):(C.push(b.customVertexShaderID),C.push(b.customFragmentShaderID)),b.defines!==void 0)for(let J in b.defines)C.push(J),C.push(b.defines[J]);return b.isRawShaderMaterial===!1&&(x(C,b),_(C,b),C.push(s.outputColorSpace)),C.push(b.customProgramCacheKey),C.join()}function x(b,C){b.push(C.precision),b.push(C.outputColorSpace),b.push(C.envMapMode),b.push(C.envMapCubeUVHeight),b.push(C.mapUv),b.push(C.alphaMapUv),b.push(C.lightMapUv),b.push(C.aoMapUv),b.push(C.bumpMapUv),b.push(C.normalMapUv),b.push(C.displacementMapUv),b.push(C.emissiveMapUv),b.push(C.metalnessMapUv),b.push(C.roughnessMapUv),b.push(C.anisotropyMapUv),b.push(C.clearcoatMapUv),b.push(C.clearcoatNormalMapUv),b.push(C.clearcoatRoughnessMapUv),b.push(C.iridescenceMapUv),b.push(C.iridescenceThicknessMapUv),b.push(C.sheenColorMapUv),b.push(C.sheenRoughnessMapUv),b.push(C.specularMapUv),b.push(C.specularColorMapUv),b.push(C.specularIntensityMapUv),b.push(C.transmissionMapUv),b.push(C.thicknessMapUv),b.push(C.combine),b.push(C.fogExp2),b.push(C.sizeAttenuation),b.push(C.morphTargetsCount),b.push(C.morphAttributeCount),b.push(C.numDirLights),b.push(C.numPointLights),b.push(C.numSpotLights),b.push(C.numSpotLightMaps),b.push(C.numHemiLights),b.push(C.numRectAreaLights),b.push(C.numDirLightShadows),b.push(C.numPointLightShadows),b.push(C.numSpotLightShadows),b.push(C.numSpotLightShadowsWithMaps),b.push(C.numLightProbes),b.push(C.shadowMapType),b.push(C.toneMapping),b.push(C.numClippingPlanes),b.push(C.numClipIntersection),b.push(C.depthPacking)}function _(b,C){a.disableAll(),C.isWebGL2&&a.enable(0),C.supportsVertexTextures&&a.enable(1),C.instancing&&a.enable(2),C.instancingColor&&a.enable(3),C.matcap&&a.enable(4),C.envMap&&a.enable(5),C.normalMapObjectSpace&&a.enable(6),C.normalMapTangentSpace&&a.enable(7),C.clearcoat&&a.enable(8),C.iridescence&&a.enable(9),C.alphaTest&&a.enable(10),C.vertexColors&&a.enable(11),C.vertexAlphas&&a.enable(12),C.vertexUv1s&&a.enable(13),C.vertexUv2s&&a.enable(14),C.vertexUv3s&&a.enable(15),C.vertexTangents&&a.enable(16),C.anisotropy&&a.enable(17),C.alphaHash&&a.enable(18),b.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.skinning&&a.enable(4),C.morphTargets&&a.enable(5),C.morphNormals&&a.enable(6),C.morphColors&&a.enable(7),C.premultipliedAlpha&&a.enable(8),C.shadowMapEnabled&&a.enable(9),C.useLegacyLights&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function S(b){let C=v[b.type],J;if(C){let dt=Si[C];J=ud.clone(dt.uniforms)}else J=b.uniforms;return J}function T(b,C){let J;for(let dt=0,at=c.length;dt<at;dt++){let D=c[dt];if(D.cacheKey===C){J=D,++J.usedTimes;break}}return J===void 0&&(J=new y0(s,C,b,r),c.push(J)),J}function I(b){if(--b.usedTimes===0){let C=c.indexOf(b);c[C]=c[c.length-1],c.pop(),b.destroy()}}function P(b){l.remove(b)}function G(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:S,acquireProgram:T,releaseProgram:I,releaseShaderCache:P,programs:c,dispose:G}}function b0(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function i(r,o,a){s.get(r)[o]=a}function n(){s=new WeakMap}return{get:t,remove:e,update:i,dispose:n}}function w0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function hc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function dc(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(d,u,m,v,y,p){let f=s[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:m,groupOrder:v,renderOrder:d.renderOrder,z:y,group:p},s[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=m,f.groupOrder=v,f.renderOrder=d.renderOrder,f.z=y,f.group=p),t++,f}function a(d,u,m,v,y,p){let f=o(d,u,m,v,y,p);m.transmission>0?i.push(f):m.transparent===!0?n.push(f):e.push(f)}function l(d,u,m,v,y,p){let f=o(d,u,m,v,y,p);m.transmission>0?i.unshift(f):m.transparent===!0?n.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||w0),i.length>1&&i.sort(u||hc),n.length>1&&n.sort(u||hc)}function h(){for(let d=t,u=s.length;d<u;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:l,finish:h,sort:c}}function S0(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new dc,s.set(i,[o])):n>=r.length?(o=new dc,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function E0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new $,color:new ne};break;case"SpotLight":e={position:new $,direction:new $,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new $,halfWidth:new $,halfHeight:new $};break}return s[t.id]=e,e}}}function T0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var A0=0;function R0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function C0(s,t){let e=new E0,i=T0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new $);let r=new $,o=new Be,a=new Be;function l(h,d){let u=0,m=0,v=0;for(let dt=0;dt<9;dt++)n.probe[dt].set(0,0,0);let y=0,p=0,f=0,x=0,_=0,S=0,T=0,I=0,P=0,G=0,b=0;h.sort(R0);let C=d===!0?Math.PI:1;for(let dt=0,at=h.length;dt<at;dt++){let D=h[dt],q=D.color,nt=D.intensity,Y=D.distance,ht=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=q.r*nt*C,m+=q.g*nt*C,v+=q.b*nt*C;else if(D.isLightProbe){for(let et=0;et<9;et++)n.probe[et].addScaledVector(D.sh.coefficients[et],nt);b++}else if(D.isDirectionalLight){let et=e.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity*C),D.castShadow){let mt=D.shadow,z=i.get(D);z.shadowBias=mt.bias,z.shadowNormalBias=mt.normalBias,z.shadowRadius=mt.radius,z.shadowMapSize=mt.mapSize,n.directionalShadow[y]=z,n.directionalShadowMap[y]=ht,n.directionalShadowMatrix[y]=D.shadow.matrix,S++}n.directional[y]=et,y++}else if(D.isSpotLight){let et=e.get(D);et.position.setFromMatrixPosition(D.matrixWorld),et.color.copy(q).multiplyScalar(nt*C),et.distance=Y,et.coneCos=Math.cos(D.angle),et.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),et.decay=D.decay,n.spot[f]=et;let mt=D.shadow;if(D.map&&(n.spotLightMap[P]=D.map,P++,mt.updateMatrices(D),D.castShadow&&G++),n.spotLightMatrix[f]=mt.matrix,D.castShadow){let z=i.get(D);z.shadowBias=mt.bias,z.shadowNormalBias=mt.normalBias,z.shadowRadius=mt.radius,z.shadowMapSize=mt.mapSize,n.spotShadow[f]=z,n.spotShadowMap[f]=ht,I++}f++}else if(D.isRectAreaLight){let et=e.get(D);et.color.copy(q).multiplyScalar(nt),et.halfWidth.set(D.width*.5,0,0),et.halfHeight.set(0,D.height*.5,0),n.rectArea[x]=et,x++}else if(D.isPointLight){let et=e.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity*C),et.distance=D.distance,et.decay=D.decay,D.castShadow){let mt=D.shadow,z=i.get(D);z.shadowBias=mt.bias,z.shadowNormalBias=mt.normalBias,z.shadowRadius=mt.radius,z.shadowMapSize=mt.mapSize,z.shadowCameraNear=mt.camera.near,z.shadowCameraFar=mt.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=ht,n.pointShadowMatrix[p]=D.shadow.matrix,T++}n.point[p]=et,p++}else if(D.isHemisphereLight){let et=e.get(D);et.skyColor.copy(D.color).multiplyScalar(nt*C),et.groundColor.copy(D.groundColor).multiplyScalar(nt*C),n.hemi[_]=et,_++}}x>0&&(t.isWebGL2||s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=v;let J=n.hash;(J.directionalLength!==y||J.pointLength!==p||J.spotLength!==f||J.rectAreaLength!==x||J.hemiLength!==_||J.numDirectionalShadows!==S||J.numPointShadows!==T||J.numSpotShadows!==I||J.numSpotMaps!==P||J.numLightProbes!==b)&&(n.directional.length=y,n.spot.length=f,n.rectArea.length=x,n.point.length=p,n.hemi.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=I,n.spotShadowMap.length=I,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=I+P-G,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=G,n.numLightProbes=b,J.directionalLength=y,J.pointLength=p,J.spotLength=f,J.rectAreaLength=x,J.hemiLength=_,J.numDirectionalShadows=S,J.numPointShadows=T,J.numSpotShadows=I,J.numSpotMaps=P,J.numLightProbes=b,n.version=A0++)}function c(h,d){let u=0,m=0,v=0,y=0,p=0,f=d.matrixWorldInverse;for(let x=0,_=h.length;x<_;x++){let S=h[x];if(S.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(f),u++}else if(S.isSpotLight){let T=n.spot[v];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(f),v++}else if(S.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(f),a.identity(),o.copy(S.matrixWorld),o.premultiply(f),a.extractRotation(o),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let T=n.point[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(f),m++}else if(S.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(f),p++}}}return{setup:l,setupView:c,state:n}}function uc(s,t){let e=new C0(s,t),i=[],n=[];function r(){i.length=0,n.length=0}function o(d){i.push(d)}function a(d){n.push(d)}function l(d){e.setup(i,d)}function c(d){e.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:n,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function P0(s,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),l;return a===void 0?(l=new uc(s,t),e.set(r,[l])):o>=a.length?(l=new uc(s,t),a.push(l)):l=a[o],l}function n(){e=new WeakMap}return{get:i,dispose:n}}var Fa=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},za=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},L0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function k0(s,t,e){let i=new mr,n=new ae,r=new ae,o=new _e,a=new Fa({depthPacking:Fh}),l=new za,c={},h=e.maxTextureSize,d={[tn]:Ke,[Ke]:tn,[ci]:ci},u=new Ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:L0,fragmentShader:I0}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new sn;v.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ai(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fc;let f=this.type;this.render=function(T,I,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let G=s.getRenderTarget(),b=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),J=s.state;J.setBlending(Ji),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let dt=f!==ki&&this.type===ki,at=f===ki&&this.type!==ki;for(let D=0,q=T.length;D<q;D++){let nt=T[D],Y=nt.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;n.copy(Y.mapSize);let ht=Y.getFrameExtents();if(n.multiply(ht),r.copy(Y.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/ht.x),n.x=r.x*ht.x,Y.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/ht.y),n.y=r.y*ht.y,Y.mapSize.y=r.y)),Y.map===null||dt===!0||at===!0){let mt=this.type!==ki?{minFilter:qe,magFilter:qe}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Fi(n.x,n.y,mt),Y.map.texture.name=nt.name+".shadowMap",Y.camera.updateProjectionMatrix()}s.setRenderTarget(Y.map),s.clear();let et=Y.getViewportCount();for(let mt=0;mt<et;mt++){let z=Y.getViewport(mt);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),J.viewport(o),Y.updateMatrices(nt,mt),i=Y.getFrustum(),S(I,P,Y.camera,nt,this.type)}Y.isPointLightShadow!==!0&&this.type===ki&&x(Y,P),Y.needsUpdate=!1}f=this.type,p.needsUpdate=!1,s.setRenderTarget(G,b,C)};function x(T,I){let P=t.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Fi(n.x,n.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(I,null,P,u,y,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(I,null,P,m,y,null)}function _(T,I,P,G){let b=null,C=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)b=C;else if(b=P.isPointLight===!0?l:a,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let J=b.uuid,dt=I.uuid,at=c[J];at===void 0&&(at={},c[J]=at);let D=at[dt];D===void 0&&(D=b.clone(),at[dt]=D),b=D}if(b.visible=I.visible,b.wireframe=I.wireframe,G===ki?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:d[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let J=s.properties.get(b);J.light=P}return b}function S(T,I,P,G,b){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===ki)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let dt=t.update(T),at=T.material;if(Array.isArray(at)){let D=dt.groups;for(let q=0,nt=D.length;q<nt;q++){let Y=D[q],ht=at[Y.materialIndex];if(ht&&ht.visible){let et=_(T,ht,G,b);s.renderBufferDirect(P,null,dt,et,T,Y)}}}else if(at.visible){let D=_(T,at,G,b);s.renderBufferDirect(P,null,dt,D,T,null)}}let J=T.children;for(let dt=0,at=J.length;dt<at;dt++)S(J[dt],I,P,G,b)}}function N0(s,t,e){let i=e.isWebGL2;function n(){let L=!1,ft=new _e,rt=null,K=new _e(0,0,0,0);return{setMask:function(ct){rt!==ct&&!L&&(s.colorMask(ct,ct,ct,ct),rt=ct)},setLocked:function(ct){L=ct},setClear:function(ct,_t,gt,Et,It){It===!0&&(ct*=Et,_t*=Et,gt*=Et),ft.set(ct,_t,gt,Et),K.equals(ft)===!1&&(s.clearColor(ct,_t,gt,Et),K.copy(ft))},reset:function(){L=!1,rt=null,K.set(-1,0,0,0)}}}function r(){let L=!1,ft=null,rt=null,K=null;return{setTest:function(ct){ct?Ot(s.DEPTH_TEST):oe(s.DEPTH_TEST)},setMask:function(ct){ft!==ct&&!L&&(s.depthMask(ct),ft=ct)},setFunc:function(ct){if(rt!==ct){switch(ct){case ph:s.depthFunc(s.NEVER);break;case io:s.depthFunc(s.ALWAYS);break;case mh:s.depthFunc(s.LESS);break;case js:s.depthFunc(s.LEQUAL);break;case gh:s.depthFunc(s.EQUAL);break;case vh:s.depthFunc(s.GEQUAL);break;case xh:s.depthFunc(s.GREATER);break;case yh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}rt=ct}},setLocked:function(ct){L=ct},setClear:function(ct){K!==ct&&(s.clearDepth(ct),K=ct)},reset:function(){L=!1,ft=null,rt=null,K=null}}}function o(){let L=!1,ft=null,rt=null,K=null,ct=null,_t=null,gt=null,Et=null,It=null;return{setTest:function(St){L||(St?Ot(s.STENCIL_TEST):oe(s.STENCIL_TEST))},setMask:function(St){ft!==St&&!L&&(s.stencilMask(St),ft=St)},setFunc:function(St,Gt,ie){(rt!==St||K!==Gt||ct!==ie)&&(s.stencilFunc(St,Gt,ie),rt=St,K=Gt,ct=ie)},setOp:function(St,Gt,ie){(_t!==St||gt!==Gt||Et!==ie)&&(s.stencilOp(St,Gt,ie),_t=St,gt=Gt,Et=ie)},setLocked:function(St){L=St},setClear:function(St){It!==St&&(s.clearStencil(St),It=St)},reset:function(){L=!1,ft=null,rt=null,K=null,ct=null,_t=null,gt=null,Et=null,It=null}}}let a=new n,l=new r,c=new o,h=new WeakMap,d=new WeakMap,u={},m={},v=new WeakMap,y=[],p=null,f=!1,x=null,_=null,S=null,T=null,I=null,P=null,G=null,b=new ne(0,0,0),C=0,J=!1,dt=null,at=null,D=null,q=null,nt=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ht=!1,et=0,mt=s.getParameter(s.VERSION);mt.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(mt)[1]),ht=et>=1):mt.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(mt)[1]),ht=et>=2);let z=null,it={},wt=s.getParameter(s.SCISSOR_BOX),Tt=s.getParameter(s.VIEWPORT),At=new _e().fromArray(wt),Ut=new _e().fromArray(Tt);function qt(L,ft,rt,K){let ct=new Uint8Array(4),_t=s.createTexture();s.bindTexture(L,_t),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let gt=0;gt<rt;gt++)i&&(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)?s.texImage3D(ft,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(ft+gt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return _t}let Nt={};Nt[s.TEXTURE_2D]=qt(s.TEXTURE_2D,s.TEXTURE_2D,1),Nt[s.TEXTURE_CUBE_MAP]=qt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Nt[s.TEXTURE_2D_ARRAY]=qt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Nt[s.TEXTURE_3D]=qt(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ot(s.DEPTH_TEST),l.setFunc(js),Dt(!1),$t(Yo),Ot(s.CULL_FACE),zt(Ji);function Ot(L){u[L]!==!0&&(s.enable(L),u[L]=!0)}function oe(L){u[L]!==!1&&(s.disable(L),u[L]=!1)}function Ht(L,ft){return m[L]!==ft?(s.bindFramebuffer(L,ft),m[L]=ft,i&&(L===s.DRAW_FRAMEBUFFER&&(m[s.FRAMEBUFFER]=ft),L===s.FRAMEBUFFER&&(m[s.DRAW_FRAMEBUFFER]=ft)),!0):!1}function X(L,ft){let rt=y,K=!1;if(L)if(rt=v.get(ft),rt===void 0&&(rt=[],v.set(ft,rt)),L.isWebGLMultipleRenderTargets){let ct=L.texture;if(rt.length!==ct.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,gt=ct.length;_t<gt;_t++)rt[_t]=s.COLOR_ATTACHMENT0+_t;rt.length=ct.length,K=!0}}else rt[0]!==s.COLOR_ATTACHMENT0&&(rt[0]=s.COLOR_ATTACHMENT0,K=!0);else rt[0]!==s.BACK&&(rt[0]=s.BACK,K=!0);K&&(e.isWebGL2?s.drawBuffers(rt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(rt))}function be(L){return p!==L?(s.useProgram(L),p=L,!0):!1}let kt={[un]:s.FUNC_ADD,[th]:s.FUNC_SUBTRACT,[eh]:s.FUNC_REVERSE_SUBTRACT};if(i)kt[Ko]=s.MIN,kt[jo]=s.MAX;else{let L=t.get("EXT_blend_minmax");L!==null&&(kt[Ko]=L.MIN_EXT,kt[jo]=L.MAX_EXT)}let Wt={[ih]:s.ZERO,[yr]:s.ONE,[nh]:s.SRC_COLOR,[ga]:s.SRC_ALPHA,[ch]:s.SRC_ALPHA_SATURATE,[oh]:s.DST_COLOR,[rh]:s.DST_ALPHA,[sh]:s.ONE_MINUS_SRC_COLOR,[Xn]:s.ONE_MINUS_SRC_ALPHA,[lh]:s.ONE_MINUS_DST_COLOR,[ah]:s.ONE_MINUS_DST_ALPHA,[hh]:s.CONSTANT_COLOR,[dh]:s.ONE_MINUS_CONSTANT_COLOR,[uh]:s.CONSTANT_ALPHA,[fh]:s.ONE_MINUS_CONSTANT_ALPHA};function zt(L,ft,rt,K,ct,_t,gt,Et,It,St){if(L===Ji){f===!0&&(oe(s.BLEND),f=!1);return}if(f===!1&&(Ot(s.BLEND),f=!0),L!==eo){if(L!==x||St!==J){if((_!==un||I!==un)&&(s.blendEquation(s.FUNC_ADD),_=un,I=un),St)switch(L){case Hn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zo:s.blendFunc(s.ONE,s.ONE);break;case $o:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Jo:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Hn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zo:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case $o:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Jo:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}S=null,T=null,P=null,G=null,b.set(0,0,0),C=0,x=L,J=St}return}ct=ct||ft,_t=_t||rt,gt=gt||K,(ft!==_||ct!==I)&&(s.blendEquationSeparate(kt[ft],kt[ct]),_=ft,I=ct),(rt!==S||K!==T||_t!==P||gt!==G)&&(s.blendFuncSeparate(Wt[rt],Wt[K],Wt[_t],Wt[gt]),S=rt,T=K,P=_t,G=gt),(Et.equals(b)===!1||It!==C)&&(s.blendColor(Et.r,Et.g,Et.b,It),b.copy(Et),C=It),x=L,J=!1}function he(L,ft){L.side===ci?oe(s.CULL_FACE):Ot(s.CULL_FACE);let rt=L.side===Ke;ft&&(rt=!rt),Dt(rt),L.blending===Hn&&L.transparent===!1?zt(Ji):zt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),l.setFunc(L.depthFunc),l.setTest(L.depthTest),l.setMask(L.depthWrite),a.setMask(L.colorWrite);let K=L.stencilWrite;c.setTest(K),K&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),k(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Ot(s.SAMPLE_ALPHA_TO_COVERAGE):oe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(L){dt!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),dt=L)}function $t(L){L!==Kc?(Ot(s.CULL_FACE),L!==at&&(L===Yo?s.cullFace(s.BACK):L===jc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):oe(s.CULL_FACE),at=L}function E(L){L!==D&&(ht&&s.lineWidth(L),D=L)}function k(L,ft,rt){L?(Ot(s.POLYGON_OFFSET_FILL),(q!==ft||nt!==rt)&&(s.polygonOffset(ft,rt),q=ft,nt=rt)):oe(s.POLYGON_OFFSET_FILL)}function F(L){L?Ot(s.SCISSOR_TEST):oe(s.SCISSOR_TEST)}function M(L){L===void 0&&(L=s.TEXTURE0+Y-1),z!==L&&(s.activeTexture(L),z=L)}function g(L,ft,rt){rt===void 0&&(z===null?rt=s.TEXTURE0+Y-1:rt=z);let K=it[rt];K===void 0&&(K={type:void 0,texture:void 0},it[rt]=K),(K.type!==L||K.texture!==ft)&&(z!==rt&&(s.activeTexture(rt),z=rt),s.bindTexture(L,ft||Nt[L]),K.type=L,K.texture=ft)}function R(){let L=it[z];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function A(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function N(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function B(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function U(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function O(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function vt(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ot(L){At.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),At.copy(L))}function lt(L){Ut.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Ut.copy(L))}function xt(L,ft){let rt=d.get(ft);rt===void 0&&(rt=new WeakMap,d.set(ft,rt));let K=rt.get(L);K===void 0&&(K=s.getUniformBlockIndex(ft,L.name),rt.set(L,K))}function ut(L,ft){let K=d.get(ft).get(L);h.get(ft)!==K&&(s.uniformBlockBinding(ft,K,L.__bindingPointIndex),h.set(ft,K))}function Mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),i===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},z=null,it={},m={},v=new WeakMap,y=[],p=null,f=!1,x=null,_=null,S=null,T=null,I=null,P=null,G=null,b=new ne(0,0,0),C=0,J=!1,dt=null,at=null,D=null,q=null,nt=null,At.set(0,0,s.canvas.width,s.canvas.height),Ut.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ot,disable:oe,bindFramebuffer:Ht,drawBuffers:X,useProgram:be,setBlending:zt,setMaterial:he,setFlipSided:Dt,setCullFace:$t,setLineWidth:E,setPolygonOffset:k,setScissorTest:F,activeTexture:M,bindTexture:g,unbindTexture:R,compressedTexImage2D:A,compressedTexImage3D:N,texImage2D:tt,texImage3D:st,updateUBOMapping:xt,uniformBlockBinding:ut,texStorage2D:pt,texStorage3D:vt,texSubImage2D:B,texSubImage3D:U,compressedTexSubImage2D:O,compressedTexSubImage3D:W,scissor:ot,viewport:lt,reset:Mt}}function U0(s,t,e,i,n,r,o){let a=n.isWebGL2,l=n.maxTextures,c=n.maxCubemapSize,h=n.maxTextureSize,d=n.maxSamples,u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new WeakMap,y,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(M,g){return f?new OffscreenCanvas(M,g):rr("canvas")}function _(M,g,R,A){let N=1;if((M.width>A||M.height>A)&&(N=A/Math.max(M.width,M.height)),N<1||g===!0)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap){let B=g?Sa:Math.floor,U=B(N*M.width),O=B(N*M.height);y===void 0&&(y=x(U,O));let W=R?x(U,O):y;return W.width=U,W.height=O,W.getContext("2d").drawImage(M,0,0,U,O),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+U+"x"+O+")."),W}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),M;return M}function S(M){return Cl(M.width)&&Cl(M.height)}function T(M){return a?!1:M.wrapS!==mi||M.wrapT!==mi||M.minFilter!==qe&&M.minFilter!==li}function I(M,g){return M.generateMipmaps&&g&&M.minFilter!==qe&&M.minFilter!==li}function P(M){s.generateMipmap(M)}function G(M,g,R,A,N=!1){if(a===!1)return g;if(M!==null){if(s[M]!==void 0)return s[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let B=g;if(g===s.RED&&(R===s.FLOAT&&(B=s.R32F),R===s.HALF_FLOAT&&(B=s.R16F),R===s.UNSIGNED_BYTE&&(B=s.R8)),g===s.RED_INTEGER&&(R===s.UNSIGNED_BYTE&&(B=s.R8UI),R===s.UNSIGNED_SHORT&&(B=s.R16UI),R===s.UNSIGNED_INT&&(B=s.R32UI),R===s.BYTE&&(B=s.R8I),R===s.SHORT&&(B=s.R16I),R===s.INT&&(B=s.R32I)),g===s.RG&&(R===s.FLOAT&&(B=s.RG32F),R===s.HALF_FLOAT&&(B=s.RG16F),R===s.UNSIGNED_BYTE&&(B=s.RG8)),g===s.RGBA){let U=N?er:ce.getTransfer(A);R===s.FLOAT&&(B=s.RGBA32F),R===s.HALF_FLOAT&&(B=s.RGBA16F),R===s.UNSIGNED_BYTE&&(B=U===fe?s.SRGB8_ALPHA8:s.RGBA8),R===s.UNSIGNED_SHORT_4_4_4_4&&(B=s.RGBA4),R===s.UNSIGNED_SHORT_5_5_5_1&&(B=s.RGB5_A1)}return(B===s.R16F||B===s.R32F||B===s.RG16F||B===s.RG32F||B===s.RGBA16F||B===s.RGBA32F)&&t.get("EXT_color_buffer_float"),B}function b(M,g,R){return I(M,R)===!0||M.isFramebufferTexture&&M.minFilter!==qe&&M.minFilter!==li?Math.log2(Math.max(g.width,g.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?g.mipmaps.length:1}function C(M){return M===qe||M===Qo||M===zr?s.NEAREST:s.LINEAR}function J(M){let g=M.target;g.removeEventListener("dispose",J),at(g),g.isVideoTexture&&v.delete(g)}function dt(M){let g=M.target;g.removeEventListener("dispose",dt),q(g)}function at(M){let g=i.get(M);if(g.__webglInit===void 0)return;let R=M.source,A=p.get(R);if(A){let N=A[g.__cacheKey];N.usedTimes--,N.usedTimes===0&&D(M),Object.keys(A).length===0&&p.delete(R)}i.remove(M)}function D(M){let g=i.get(M);s.deleteTexture(g.__webglTexture);let R=M.source,A=p.get(R);delete A[g.__cacheKey],o.memory.textures--}function q(M){let g=M.texture,R=i.get(M),A=i.get(g);if(A.__webglTexture!==void 0&&(s.deleteTexture(A.__webglTexture),o.memory.textures--),M.depthTexture&&M.depthTexture.dispose(),M.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(R.__webglFramebuffer[N]))for(let B=0;B<R.__webglFramebuffer[N].length;B++)s.deleteFramebuffer(R.__webglFramebuffer[N][B]);else s.deleteFramebuffer(R.__webglFramebuffer[N]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[N])}else{if(Array.isArray(R.__webglFramebuffer))for(let N=0;N<R.__webglFramebuffer.length;N++)s.deleteFramebuffer(R.__webglFramebuffer[N]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let N=0;N<R.__webglColorRenderbuffer.length;N++)R.__webglColorRenderbuffer[N]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[N]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}if(M.isWebGLMultipleRenderTargets)for(let N=0,B=g.length;N<B;N++){let U=i.get(g[N]);U.__webglTexture&&(s.deleteTexture(U.__webglTexture),o.memory.textures--),i.remove(g[N])}i.remove(g),i.remove(M)}let nt=0;function Y(){nt=0}function ht(){let M=nt;return M>=l&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+l),nt+=1,M}function et(M){let g=[];return g.push(M.wrapS),g.push(M.wrapT),g.push(M.wrapR||0),g.push(M.magFilter),g.push(M.minFilter),g.push(M.anisotropy),g.push(M.internalFormat),g.push(M.format),g.push(M.type),g.push(M.generateMipmaps),g.push(M.premultiplyAlpha),g.push(M.flipY),g.push(M.unpackAlignment),g.push(M.colorSpace),g.join()}function mt(M,g){let R=i.get(M);if(M.isVideoTexture&&k(M),M.isRenderTargetTexture===!1&&M.version>0&&R.__version!==M.version){let A=M.image;if(A===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(A.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(R,M,g);return}}e.bindTexture(s.TEXTURE_2D,R.__webglTexture,s.TEXTURE0+g)}function z(M,g){let R=i.get(M);if(M.version>0&&R.__version!==M.version){Ot(R,M,g);return}e.bindTexture(s.TEXTURE_2D_ARRAY,R.__webglTexture,s.TEXTURE0+g)}function it(M,g){let R=i.get(M);if(M.version>0&&R.__version!==M.version){Ot(R,M,g);return}e.bindTexture(s.TEXTURE_3D,R.__webglTexture,s.TEXTURE0+g)}function wt(M,g){let R=i.get(M);if(M.version>0&&R.__version!==M.version){oe(R,M,g);return}e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+g)}let Tt={[ya]:s.REPEAT,[mi]:s.CLAMP_TO_EDGE,[_a]:s.MIRRORED_REPEAT},At={[qe]:s.NEAREST,[Qo]:s.NEAREST_MIPMAP_NEAREST,[zr]:s.NEAREST_MIPMAP_LINEAR,[li]:s.LINEAR,[Ah]:s.LINEAR_MIPMAP_NEAREST,[ps]:s.LINEAR_MIPMAP_LINEAR},Ut={[Vh]:s.NEVER,[Zh]:s.ALWAYS,[Hh]:s.LESS,[Wh]:s.LEQUAL,[Gh]:s.EQUAL,[Yh]:s.GEQUAL,[Xh]:s.GREATER,[qh]:s.NOTEQUAL};function qt(M,g,R){if(R?(s.texParameteri(M,s.TEXTURE_WRAP_S,Tt[g.wrapS]),s.texParameteri(M,s.TEXTURE_WRAP_T,Tt[g.wrapT]),(M===s.TEXTURE_3D||M===s.TEXTURE_2D_ARRAY)&&s.texParameteri(M,s.TEXTURE_WRAP_R,Tt[g.wrapR]),s.texParameteri(M,s.TEXTURE_MAG_FILTER,At[g.magFilter]),s.texParameteri(M,s.TEXTURE_MIN_FILTER,At[g.minFilter])):(s.texParameteri(M,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(M,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(M===s.TEXTURE_3D||M===s.TEXTURE_2D_ARRAY)&&s.texParameteri(M,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(g.wrapS!==mi||g.wrapT!==mi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(M,s.TEXTURE_MAG_FILTER,C(g.magFilter)),s.texParameteri(M,s.TEXTURE_MIN_FILTER,C(g.minFilter)),g.minFilter!==qe&&g.minFilter!==li&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),g.compareFunction&&(s.texParameteri(M,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(M,s.TEXTURE_COMPARE_FUNC,Ut[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");if(g.magFilter===qe||g.minFilter!==zr&&g.minFilter!==ps||g.type===$i&&t.has("OES_texture_float_linear")===!1||a===!1&&g.type===ms&&t.has("OES_texture_half_float_linear")===!1)return;(g.anisotropy>1||i.get(g).__currentAnisotropy)&&(s.texParameterf(M,A.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,n.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy)}}function Nt(M,g){let R=!1;M.__webglInit===void 0&&(M.__webglInit=!0,g.addEventListener("dispose",J));let A=g.source,N=p.get(A);N===void 0&&(N={},p.set(A,N));let B=et(g);if(B!==M.__cacheKey){N[B]===void 0&&(N[B]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,R=!0),N[B].usedTimes++;let U=N[M.__cacheKey];U!==void 0&&(N[M.__cacheKey].usedTimes--,U.usedTimes===0&&D(g)),M.__cacheKey=B,M.__webglTexture=N[B].texture}return R}function Ot(M,g,R){let A=s.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(A=s.TEXTURE_2D_ARRAY),g.isData3DTexture&&(A=s.TEXTURE_3D);let N=Nt(M,g),B=g.source;e.bindTexture(A,M.__webglTexture,s.TEXTURE0+R);let U=i.get(B);if(B.version!==U.__version||N===!0){e.activeTexture(s.TEXTURE0+R);let O=ce.getPrimaries(ce.workingColorSpace),W=g.colorSpace===hi?null:ce.getPrimaries(g.colorSpace),pt=g.colorSpace===hi||O===W?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,g.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,g.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let vt=T(g)&&S(g.image)===!1,tt=_(g.image,vt,!1,h);tt=F(g,tt);let st=S(tt)||a,ot=r.convert(g.format,g.colorSpace),lt=r.convert(g.type),xt=G(g.internalFormat,ot,lt,g.colorSpace,g.isVideoTexture);qt(A,g,st);let ut,Mt=g.mipmaps,L=a&&g.isVideoTexture!==!0,ft=U.__version===void 0||N===!0,rt=b(g,tt,st);if(g.isDepthTexture)xt=s.DEPTH_COMPONENT,a?g.type===$i?xt=s.DEPTH_COMPONENT32F:g.type===Zi?xt=s.DEPTH_COMPONENT24:g.type===pn?xt=s.DEPTH24_STENCIL8:xt=s.DEPTH_COMPONENT16:g.type===$i&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),g.format===mn&&xt===s.DEPTH_COMPONENT&&g.type!==no&&g.type!==Zi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),g.type=Zi,lt=r.convert(g.type)),g.format===Zn&&xt===s.DEPTH_COMPONENT&&(xt=s.DEPTH_STENCIL,g.type!==pn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),g.type=pn,lt=r.convert(g.type))),ft&&(L?e.texStorage2D(s.TEXTURE_2D,1,xt,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,xt,tt.width,tt.height,0,ot,lt,null));else if(g.isDataTexture)if(Mt.length>0&&st){L&&ft&&e.texStorage2D(s.TEXTURE_2D,rt,xt,Mt[0].width,Mt[0].height);for(let K=0,ct=Mt.length;K<ct;K++)ut=Mt[K],L?e.texSubImage2D(s.TEXTURE_2D,K,0,0,ut.width,ut.height,ot,lt,ut.data):e.texImage2D(s.TEXTURE_2D,K,xt,ut.width,ut.height,0,ot,lt,ut.data);g.generateMipmaps=!1}else L?(ft&&e.texStorage2D(s.TEXTURE_2D,rt,xt,tt.width,tt.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,tt.width,tt.height,ot,lt,tt.data)):e.texImage2D(s.TEXTURE_2D,0,xt,tt.width,tt.height,0,ot,lt,tt.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){L&&ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,xt,Mt[0].width,Mt[0].height,tt.depth);for(let K=0,ct=Mt.length;K<ct;K++)ut=Mt[K],g.format!==gi?ot!==null?L?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,ut.width,ut.height,tt.depth,ot,ut.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,xt,ut.width,ut.height,tt.depth,0,ut.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,ut.width,ut.height,tt.depth,ot,lt,ut.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,xt,ut.width,ut.height,tt.depth,0,ot,lt,ut.data)}else{L&&ft&&e.texStorage2D(s.TEXTURE_2D,rt,xt,Mt[0].width,Mt[0].height);for(let K=0,ct=Mt.length;K<ct;K++)ut=Mt[K],g.format!==gi?ot!==null?L?e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,ut.width,ut.height,ot,ut.data):e.compressedTexImage2D(s.TEXTURE_2D,K,xt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?e.texSubImage2D(s.TEXTURE_2D,K,0,0,ut.width,ut.height,ot,lt,ut.data):e.texImage2D(s.TEXTURE_2D,K,xt,ut.width,ut.height,0,ot,lt,ut.data)}else if(g.isDataArrayTexture)L?(ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,xt,tt.width,tt.height,tt.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ot,lt,tt.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,xt,tt.width,tt.height,tt.depth,0,ot,lt,tt.data);else if(g.isData3DTexture)L?(ft&&e.texStorage3D(s.TEXTURE_3D,rt,xt,tt.width,tt.height,tt.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ot,lt,tt.data)):e.texImage3D(s.TEXTURE_3D,0,xt,tt.width,tt.height,tt.depth,0,ot,lt,tt.data);else if(g.isFramebufferTexture){if(ft)if(L)e.texStorage2D(s.TEXTURE_2D,rt,xt,tt.width,tt.height);else{let K=tt.width,ct=tt.height;for(let _t=0;_t<rt;_t++)e.texImage2D(s.TEXTURE_2D,_t,xt,K,ct,0,ot,lt,null),K>>=1,ct>>=1}}else if(Mt.length>0&&st){L&&ft&&e.texStorage2D(s.TEXTURE_2D,rt,xt,Mt[0].width,Mt[0].height);for(let K=0,ct=Mt.length;K<ct;K++)ut=Mt[K],L?e.texSubImage2D(s.TEXTURE_2D,K,0,0,ot,lt,ut):e.texImage2D(s.TEXTURE_2D,K,xt,ot,lt,ut);g.generateMipmaps=!1}else L?(ft&&e.texStorage2D(s.TEXTURE_2D,rt,xt,tt.width,tt.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,lt,tt)):e.texImage2D(s.TEXTURE_2D,0,xt,ot,lt,tt);I(g,st)&&P(A),U.__version=B.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function oe(M,g,R){if(g.image.length!==6)return;let A=Nt(M,g),N=g.source;e.bindTexture(s.TEXTURE_CUBE_MAP,M.__webglTexture,s.TEXTURE0+R);let B=i.get(N);if(N.version!==B.__version||A===!0){e.activeTexture(s.TEXTURE0+R);let U=ce.getPrimaries(ce.workingColorSpace),O=g.colorSpace===hi?null:ce.getPrimaries(g.colorSpace),W=g.colorSpace===hi||U===O?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,g.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,g.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let pt=g.isCompressedTexture||g.image[0].isCompressedTexture,vt=g.image[0]&&g.image[0].isDataTexture,tt=[];for(let K=0;K<6;K++)!pt&&!vt?tt[K]=_(g.image[K],!1,!0,c):tt[K]=vt?g.image[K].image:g.image[K],tt[K]=F(g,tt[K]);let st=tt[0],ot=S(st)||a,lt=r.convert(g.format,g.colorSpace),xt=r.convert(g.type),ut=G(g.internalFormat,lt,xt,g.colorSpace),Mt=a&&g.isVideoTexture!==!0,L=B.__version===void 0||A===!0,ft=b(g,st,ot);qt(s.TEXTURE_CUBE_MAP,g,ot);let rt;if(pt){Mt&&L&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,ut,st.width,st.height);for(let K=0;K<6;K++){rt=tt[K].mipmaps;for(let ct=0;ct<rt.length;ct++){let _t=rt[ct];g.format!==gi?lt!==null?Mt?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,0,0,_t.width,_t.height,lt,_t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,ut,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,0,0,_t.width,_t.height,lt,xt,_t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,ut,_t.width,_t.height,0,lt,xt,_t.data)}}}else{rt=g.mipmaps,Mt&&L&&(rt.length>0&&ft++,e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,ut,tt[0].width,tt[0].height));for(let K=0;K<6;K++)if(vt){Mt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,tt[K].width,tt[K].height,lt,xt,tt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ut,tt[K].width,tt[K].height,0,lt,xt,tt[K].data);for(let ct=0;ct<rt.length;ct++){let gt=rt[ct].image[K].image;Mt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,0,0,gt.width,gt.height,lt,xt,gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,ut,gt.width,gt.height,0,lt,xt,gt.data)}}else{Mt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,lt,xt,tt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ut,lt,xt,tt[K]);for(let ct=0;ct<rt.length;ct++){let _t=rt[ct];Mt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,0,0,lt,xt,_t.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,ut,lt,xt,_t.image[K])}}}I(g,ot)&&P(s.TEXTURE_CUBE_MAP),B.__version=N.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function Ht(M,g,R,A,N,B){let U=r.convert(R.format,R.colorSpace),O=r.convert(R.type),W=G(R.internalFormat,U,O,R.colorSpace);if(!i.get(g).__hasExternalTextures){let vt=Math.max(1,g.width>>B),tt=Math.max(1,g.height>>B);N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?e.texImage3D(N,B,W,vt,tt,g.depth,0,U,O,null):e.texImage2D(N,B,W,vt,tt,0,U,O,null)}e.bindFramebuffer(s.FRAMEBUFFER,M),E(g)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,A,N,i.get(R).__webglTexture,0,$t(g)):(N===s.TEXTURE_2D||N>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,A,N,i.get(R).__webglTexture,B),e.bindFramebuffer(s.FRAMEBUFFER,null)}function X(M,g,R){if(s.bindRenderbuffer(s.RENDERBUFFER,M),g.depthBuffer&&!g.stencilBuffer){let A=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(R||E(g)){let N=g.depthTexture;N&&N.isDepthTexture&&(N.type===$i?A=s.DEPTH_COMPONENT32F:N.type===Zi&&(A=s.DEPTH_COMPONENT24));let B=$t(g);E(g)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,B,A,g.width,g.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,B,A,g.width,g.height)}else s.renderbufferStorage(s.RENDERBUFFER,A,g.width,g.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,M)}else if(g.depthBuffer&&g.stencilBuffer){let A=$t(g);R&&E(g)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,A,s.DEPTH24_STENCIL8,g.width,g.height):E(g)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,A,s.DEPTH24_STENCIL8,g.width,g.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,g.width,g.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,M)}else{let A=g.isWebGLMultipleRenderTargets===!0?g.texture:[g.texture];for(let N=0;N<A.length;N++){let B=A[N],U=r.convert(B.format,B.colorSpace),O=r.convert(B.type),W=G(B.internalFormat,U,O,B.colorSpace),pt=$t(g);R&&E(g)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,W,g.width,g.height):E(g)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt,W,g.width,g.height):s.renderbufferStorage(s.RENDERBUFFER,W,g.width,g.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function be(M,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,M),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(g.depthTexture).__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),mt(g.depthTexture,0);let A=i.get(g.depthTexture).__webglTexture,N=$t(g);if(g.depthTexture.format===mn)E(g)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,A,0,N):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,A,0);else if(g.depthTexture.format===Zn)E(g)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,A,0,N):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,A,0);else throw new Error("Unknown depthTexture format")}function kt(M){let g=i.get(M),R=M.isWebGLCubeRenderTarget===!0;if(M.depthTexture&&!g.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");be(g.__webglFramebuffer,M)}else if(R){g.__webglDepthbuffer=[];for(let A=0;A<6;A++)e.bindFramebuffer(s.FRAMEBUFFER,g.__webglFramebuffer[A]),g.__webglDepthbuffer[A]=s.createRenderbuffer(),X(g.__webglDepthbuffer[A],M,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer=s.createRenderbuffer(),X(g.__webglDepthbuffer,M,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function Wt(M,g,R){let A=i.get(M);g!==void 0&&Ht(A.__webglFramebuffer,M,M.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),R!==void 0&&kt(M)}function zt(M){let g=M.texture,R=i.get(M),A=i.get(g);M.addEventListener("dispose",dt),M.isWebGLMultipleRenderTargets!==!0&&(A.__webglTexture===void 0&&(A.__webglTexture=s.createTexture()),A.__version=g.version,o.memory.textures++);let N=M.isWebGLCubeRenderTarget===!0,B=M.isWebGLMultipleRenderTargets===!0,U=S(M)||a;if(N){R.__webglFramebuffer=[];for(let O=0;O<6;O++)if(a&&g.mipmaps&&g.mipmaps.length>0){R.__webglFramebuffer[O]=[];for(let W=0;W<g.mipmaps.length;W++)R.__webglFramebuffer[O][W]=s.createFramebuffer()}else R.__webglFramebuffer[O]=s.createFramebuffer()}else{if(a&&g.mipmaps&&g.mipmaps.length>0){R.__webglFramebuffer=[];for(let O=0;O<g.mipmaps.length;O++)R.__webglFramebuffer[O]=s.createFramebuffer()}else R.__webglFramebuffer=s.createFramebuffer();if(B)if(n.drawBuffers){let O=M.texture;for(let W=0,pt=O.length;W<pt;W++){let vt=i.get(O[W]);vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&M.samples>0&&E(M)===!1){let O=B?g:[g];R.__webglMultisampledFramebuffer=s.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let W=0;W<O.length;W++){let pt=O[W];R.__webglColorRenderbuffer[W]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,R.__webglColorRenderbuffer[W]);let vt=r.convert(pt.format,pt.colorSpace),tt=r.convert(pt.type),st=G(pt.internalFormat,vt,tt,pt.colorSpace,M.isXRRenderTarget===!0),ot=$t(M);s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,st,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+W,s.RENDERBUFFER,R.__webglColorRenderbuffer[W])}s.bindRenderbuffer(s.RENDERBUFFER,null),M.depthBuffer&&(R.__webglDepthRenderbuffer=s.createRenderbuffer(),X(R.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(N){e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture),qt(s.TEXTURE_CUBE_MAP,g,U);for(let O=0;O<6;O++)if(a&&g.mipmaps&&g.mipmaps.length>0)for(let W=0;W<g.mipmaps.length;W++)Ht(R.__webglFramebuffer[O][W],M,g,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+O,W);else Ht(R.__webglFramebuffer[O],M,g,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);I(g,U)&&P(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(B){let O=M.texture;for(let W=0,pt=O.length;W<pt;W++){let vt=O[W],tt=i.get(vt);e.bindTexture(s.TEXTURE_2D,tt.__webglTexture),qt(s.TEXTURE_2D,vt,U),Ht(R.__webglFramebuffer,M,vt,s.COLOR_ATTACHMENT0+W,s.TEXTURE_2D,0),I(vt,U)&&P(s.TEXTURE_2D)}e.unbindTexture()}else{let O=s.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(a?O=M.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(O,A.__webglTexture),qt(O,g,U),a&&g.mipmaps&&g.mipmaps.length>0)for(let W=0;W<g.mipmaps.length;W++)Ht(R.__webglFramebuffer[W],M,g,s.COLOR_ATTACHMENT0,O,W);else Ht(R.__webglFramebuffer,M,g,s.COLOR_ATTACHMENT0,O,0);I(g,U)&&P(O),e.unbindTexture()}M.depthBuffer&&kt(M)}function he(M){let g=S(M)||a,R=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let A=0,N=R.length;A<N;A++){let B=R[A];if(I(B,g)){let U=M.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,O=i.get(B).__webglTexture;e.bindTexture(U,O),P(U),e.unbindTexture()}}}function Dt(M){if(a&&M.samples>0&&E(M)===!1){let g=M.isWebGLMultipleRenderTargets?M.texture:[M.texture],R=M.width,A=M.height,N=s.COLOR_BUFFER_BIT,B=[],U=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,O=i.get(M),W=M.isWebGLMultipleRenderTargets===!0;if(W)for(let pt=0;pt<g.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,O.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let pt=0;pt<g.length;pt++){B.push(s.COLOR_ATTACHMENT0+pt),M.depthBuffer&&B.push(U);let vt=O.__ignoreDepthValues!==void 0?O.__ignoreDepthValues:!1;if(vt===!1&&(M.depthBuffer&&(N|=s.DEPTH_BUFFER_BIT),M.stencilBuffer&&(N|=s.STENCIL_BUFFER_BIT)),W&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,O.__webglColorRenderbuffer[pt]),vt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[U]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[U])),W){let tt=i.get(g[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,tt,0)}s.blitFramebuffer(0,0,R,A,0,0,R,A,N,s.NEAREST),m&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,B)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),W)for(let pt=0;pt<g.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,O.__webglColorRenderbuffer[pt]);let vt=i.get(g[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,vt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,O.__webglMultisampledFramebuffer)}}function $t(M){return Math.min(d,M.samples)}function E(M){let g=i.get(M);return a&&M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function k(M){let g=o.render.frame;v.get(M)!==g&&(v.set(M,g),M.update())}function F(M,g){let R=M.colorSpace,A=M.format,N=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||M.format===ba||R!==vi&&R!==hi&&(ce.getTransfer(R)===fe?a===!1?t.has("EXT_sRGB")===!0&&A===gi?(M.format=ba,M.minFilter=li,M.generateMipmaps=!1):g=ar.sRGBToLinear(g):(A!==gi||N!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),g}this.allocateTextureUnit=ht,this.resetTextureUnits=Y,this.setTexture2D=mt,this.setTexture2DArray=z,this.setTexture3D=it,this.setTextureCube=wt,this.rebindTextures=Wt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=E}function D0(s,t,e){let i=e.isWebGL2;function n(r,o=hi){let a,l=ce.getTransfer(o);if(r===ji)return s.UNSIGNED_BYTE;if(r===vc)return s.UNSIGNED_SHORT_4_4_4_4;if(r===xc)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Rh)return s.BYTE;if(r===Ch)return s.SHORT;if(r===no)return s.UNSIGNED_SHORT;if(r===gc)return s.INT;if(r===Zi)return s.UNSIGNED_INT;if(r===$i)return s.FLOAT;if(r===ms)return i?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Ph)return s.ALPHA;if(r===gi)return s.RGBA;if(r===Lh)return s.LUMINANCE;if(r===Ih)return s.LUMINANCE_ALPHA;if(r===mn)return s.DEPTH_COMPONENT;if(r===Zn)return s.DEPTH_STENCIL;if(r===ba)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===kh)return s.RED;if(r===yc)return s.RED_INTEGER;if(r===Nh)return s.RG;if(r===_c)return s.RG_INTEGER;if(r===Mc)return s.RGBA_INTEGER;if(r===Br||r===Vr||r===Hr||r===Gr)if(l===fe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Br)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Vr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Hr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Gr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Br)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Vr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Hr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Gr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===tl||r===el||r===il||r===nl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===tl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===el)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===il)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===nl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Uh)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===sl||r===rl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===sl)return l===fe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===rl)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===al||r===ol||r===ll||r===cl||r===hl||r===dl||r===ul||r===fl||r===pl||r===ml||r===gl||r===vl||r===xl||r===yl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===al)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ol)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ll)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===cl)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===hl)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===dl)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ul)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===fl)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===pl)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ml)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===gl)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===vl)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===xl)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===yl)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Wr||r===_l||r===Ml)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Wr)return l===fe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===_l)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ml)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Dh||r===bl||r===wl||r===Sl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Wr)return a.COMPRESSED_RED_RGTC1_EXT;if(r===bl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===wl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Sl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===pn?i?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:n}}var Ba=class extends ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Vn=class extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},O0={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,i),f=this._getHandJoint(c,y);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,v=.005;c.inputState.pinching&&u>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O0)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Vn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Va=class extends xi{constructor(t,e,i,n,r,o,a,l,c,h){if(h=h!==void 0?h:mn,h!==mn&&h!==Zn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===mn&&(i=Zi),i===void 0&&h===Zn&&(i=pn),super(null,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:qe,this.minFilter=l!==void 0?l:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ha=class extends en{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,v=null,y=e.getContextAttributes(),p=null,f=null,x=[],_=[],S=new ri;S.layers.enable(1),S.viewport=new _e;let T=new ri;T.layers.enable(2),T.viewport=new _e;let I=[S,T],P=new Ba;P.layers.enable(1),P.layers.enable(2);let G=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let it=x[z];return it===void 0&&(it=new fs,x[z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(z){let it=x[z];return it===void 0&&(it=new fs,x[z]=it),it.getGripSpace()},this.getHand=function(z){let it=x[z];return it===void 0&&(it=new fs,x[z]=it),it.getHandSpace()};function C(z){let it=_.indexOf(z.inputSource);if(it===-1)return;let wt=x[it];wt!==void 0&&(wt.update(z.inputSource,z.frame,c||o),wt.dispatchEvent({type:z.type,data:z.inputSource}))}function J(){n.removeEventListener("select",C),n.removeEventListener("selectstart",C),n.removeEventListener("selectend",C),n.removeEventListener("squeeze",C),n.removeEventListener("squeezestart",C),n.removeEventListener("squeezeend",C),n.removeEventListener("end",J),n.removeEventListener("inputsourceschange",dt);for(let z=0;z<x.length;z++){let it=_[z];it!==null&&(_[z]=null,x[z].disconnect(it))}G=null,b=null,t.setRenderTarget(p),m=null,u=null,d=null,n=null,f=null,mt.stop(),i.isPresenting=!1,i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return n},this.setSession=async function(z){if(n=z,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",C),n.addEventListener("selectstart",C),n.addEventListener("selectend",C),n.addEventListener("squeeze",C),n.addEventListener("squeezestart",C),n.addEventListener("squeezeend",C),n.addEventListener("end",J),n.addEventListener("inputsourceschange",dt),y.xrCompatible!==!0&&await e.makeXRCompatible(),n.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let it={antialias:n.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(n,e,it),n.updateRenderState({baseLayer:m}),f=new Fi(m.framebufferWidth,m.framebufferHeight,{format:gi,type:ji,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let it=null,wt=null,Tt=null;y.depth&&(Tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=y.stencil?Zn:mn,wt=y.stencil?pn:Zi);let At={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};d=new XRWebGLBinding(n,e),u=d.createProjectionLayer(At),n.updateRenderState({layers:[u]}),f=new Fi(u.textureWidth,u.textureHeight,{format:gi,type:ji,depthTexture:new Va(u.textureWidth,u.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let Ut=t.properties.get(f);Ut.__ignoreDepthValues=u.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),mt.setContext(n),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};function dt(z){for(let it=0;it<z.removed.length;it++){let wt=z.removed[it],Tt=_.indexOf(wt);Tt>=0&&(_[Tt]=null,x[Tt].disconnect(wt))}for(let it=0;it<z.added.length;it++){let wt=z.added[it],Tt=_.indexOf(wt);if(Tt===-1){for(let Ut=0;Ut<x.length;Ut++)if(Ut>=_.length){_.push(wt),Tt=Ut;break}else if(_[Ut]===null){_[Ut]=wt,Tt=Ut;break}if(Tt===-1)break}let At=x[Tt];At&&At.connect(wt)}}let at=new $,D=new $;function q(z,it,wt){at.setFromMatrixPosition(it.matrixWorld),D.setFromMatrixPosition(wt.matrixWorld);let Tt=at.distanceTo(D),At=it.projectionMatrix.elements,Ut=wt.projectionMatrix.elements,qt=At[14]/(At[10]-1),Nt=At[14]/(At[10]+1),Ot=(At[9]+1)/At[5],oe=(At[9]-1)/At[5],Ht=(At[8]-1)/At[0],X=(Ut[8]+1)/Ut[0],be=qt*Ht,kt=qt*X,Wt=Tt/(-Ht+X),zt=Wt*-Ht;it.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(zt),z.translateZ(Wt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();let he=qt+Wt,Dt=Nt+Wt,$t=be-zt,E=kt+(Tt-zt),k=Ot*Nt/Dt*he,F=oe*Nt/Dt*he;z.projectionMatrix.makePerspective($t,E,k,F,he,Dt),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}function nt(z,it){it===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(it.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(n===null)return;P.near=T.near=S.near=z.near,P.far=T.far=S.far=z.far,(G!==P.near||b!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),G=P.near,b=P.far);let it=z.parent,wt=P.cameras;nt(P,it);for(let Tt=0;Tt<wt.length;Tt++)nt(wt[Tt],it);wt.length===2?q(P,S,T):P.projectionMatrix.copy(S.projectionMatrix),Y(z,P,it)};function Y(z,it,wt){wt===null?z.matrix.copy(it.matrixWorld):(z.matrix.copy(wt.matrixWorld),z.matrix.invert(),z.matrix.multiply(it.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(it.projectionMatrix),z.projectionMatrixInverse.copy(it.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=wa*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)};let ht=null;function et(z,it){if(h=it.getViewerPose(c||o),v=it,h!==null){let wt=h.views;m!==null&&(t.setRenderTargetFramebuffer(f,m.framebuffer),t.setRenderTarget(f));let Tt=!1;wt.length!==P.cameras.length&&(P.cameras.length=0,Tt=!0);for(let At=0;At<wt.length;At++){let Ut=wt[At],qt=null;if(m!==null)qt=m.getViewport(Ut);else{let Ot=d.getViewSubImage(u,Ut);qt=Ot.viewport,At===0&&(t.setRenderTargetTextures(f,Ot.colorTexture,u.ignoreDepthValues?void 0:Ot.depthStencilTexture),t.setRenderTarget(f))}let Nt=I[At];Nt===void 0&&(Nt=new ri,Nt.layers.enable(At),Nt.viewport=new _e,I[At]=Nt),Nt.matrix.fromArray(Ut.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Ut.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(qt.x,qt.y,qt.width,qt.height),At===0&&(P.matrix.copy(Nt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Tt===!0&&P.cameras.push(Nt)}}for(let wt=0;wt<x.length;wt++){let Tt=_[wt],At=x[wt];Tt!==null&&At!==void 0&&At.update(Tt,it,c||o)}ht&&ht(z,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),v=null}let mt=new Ac;mt.setAnimationLoop(et),this.setAnimationLoop=function(z){ht=z},this.dispose=function(){}}};function F0(s,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,Tc(s)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function n(p,f,x,_,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,S)):f.isMeshMatcapMaterial?(r(p,f),v(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),y(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,x,_):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Ke&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Ke&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let x=t.get(f).envMap;if(x&&(p.envMap.value=x,p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;let _=s._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*_,e(f.lightMap,p.lightMapTransform)}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,x,_){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*x,p.scale.value=_*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),t.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,x){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ke&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,f){f.matcap&&(p.matcap.value=f.matcap)}function y(p,f){let x=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function z0(s,t,e,i){let n={},r={},o=[],a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,_){let S=_.program;i.uniformBlockBinding(x,S)}function c(x,_){let S=n[x.id];S===void 0&&(v(x),S=h(x),n[x.id]=S,x.addEventListener("dispose",p));let T=_.program;i.updateUBOMapping(x,T);let I=t.render.frame;r[x.id]!==I&&(u(x),r[x.id]=I)}function h(x){let _=d();x.__bindingPointIndex=_;let S=s.createBuffer(),T=x.__size,I=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,T,I),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,S),S}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let _=n[x.id],S=x.uniforms,T=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let I=0,P=S.length;I<P;I++){let G=S[I];if(m(G,I,T)===!0){let b=G.__offset,C=Array.isArray(G.value)?G.value:[G.value],J=0;for(let dt=0;dt<C.length;dt++){let at=C[dt],D=y(at);typeof at=="number"?(G.__data[0]=at,s.bufferSubData(s.UNIFORM_BUFFER,b+J,G.__data)):at.isMatrix3?(G.__data[0]=at.elements[0],G.__data[1]=at.elements[1],G.__data[2]=at.elements[2],G.__data[3]=at.elements[0],G.__data[4]=at.elements[3],G.__data[5]=at.elements[4],G.__data[6]=at.elements[5],G.__data[7]=at.elements[0],G.__data[8]=at.elements[6],G.__data[9]=at.elements[7],G.__data[10]=at.elements[8],G.__data[11]=at.elements[0]):(at.toArray(G.__data,J),J+=D.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,b,G.__data)}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(x,_,S){let T=x.value;if(S[_]===void 0){if(typeof T=="number")S[_]=T;else{let I=Array.isArray(T)?T:[T],P=[];for(let G=0;G<I.length;G++)P.push(I[G].clone());S[_]=P}return!0}else if(typeof T=="number"){if(S[_]!==T)return S[_]=T,!0}else{let I=Array.isArray(S[_])?S[_]:[S[_]],P=Array.isArray(T)?T:[T];for(let G=0;G<I.length;G++){let b=I[G];if(b.equals(P[G])===!1)return b.copy(P[G]),!0}}return!1}function v(x){let _=x.uniforms,S=0,T=16,I=0;for(let P=0,G=_.length;P<G;P++){let b=_[P],C={boundary:0,storage:0},J=Array.isArray(b.value)?b.value:[b.value];for(let dt=0,at=J.length;dt<at;dt++){let D=J[dt],q=y(D);C.boundary+=q.boundary,C.storage+=q.storage}if(b.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=S,P>0){I=S%T;let dt=T-I;I!==0&&dt-C.boundary<0&&(S+=T-I,b.__offset=S)}S+=C.storage}return I=S%T,I>0&&(S+=T-I),x.__size=S,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function p(x){let _=x.target;_.removeEventListener("dispose",p);let S=o.indexOf(_.__bindingPointIndex);o.splice(S,1),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function f(){for(let x in n)s.deleteBuffer(n[x]);o=[],n={},r={}}return{bind:l,update:c,dispose:f}}var ys=class{constructor(t={}){let{canvas:e=Jh(),context:i=null,depth:n=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=o;let m=new Uint32Array(4),v=new Int32Array(4),y=null,p=null,f=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this._useLegacyLights=!1,this.toneMapping=Ki,this.toneMappingExposure=1;let _=this,S=!1,T=0,I=0,P=null,G=-1,b=null,C=new _e,J=new _e,dt=null,at=new ne(0),D=0,q=e.width,nt=e.height,Y=1,ht=null,et=null,mt=new _e(0,0,q,nt),z=new _e(0,0,q,nt),it=!1,wt=new mr,Tt=!1,At=!1,Ut=null,qt=new Be,Nt=new ae,Ot=new $,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ht(){return P===null?Y:1}let X=i;function be(w,V){for(let Z=0;Z<w.length;Z++){let j=w[Z],Q=e.getContext(j,V);if(Q!==null)return Q}return null}try{let w={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r158"),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",L,!1),e.addEventListener("webglcontextcreationerror",ft,!1),X===null){let V=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&V.shift(),X=be(V,w),X===null)throw be(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&X instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),X.getShaderPrecisionFormat===void 0&&(X.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let kt,Wt,zt,he,Dt,$t,E,k,F,M,g,R,A,N,B,U,O,W,pt,vt,tt,st,ot,lt;function xt(){kt=new rp(X),Wt=new Qf(X,kt,t),kt.init(Wt),st=new D0(X,kt,Wt),zt=new N0(X,kt,Wt),he=new lp(X),Dt=new b0,$t=new U0(X,kt,zt,Dt,Wt,st,he),E=new ep(_),k=new sp(_),F=new vd(X,Wt),ot=new Kf(X,kt,F,Wt),M=new ap(X,F,he,ot),g=new up(X,M,F,he),pt=new dp(X,Wt,$t),U=new tp(Dt),R=new M0(_,E,k,kt,Wt,ot,U),A=new F0(_,Dt),N=new S0,B=new P0(kt,Wt),W=new Jf(_,E,k,zt,g,u,l),O=new k0(_,g,Wt),lt=new z0(X,he,Wt,zt),vt=new jf(X,kt,he,Wt),tt=new op(X,kt,he,Wt),he.programs=R.programs,_.capabilities=Wt,_.extensions=kt,_.properties=Dt,_.renderLists=N,_.shadowMap=O,_.state=zt,_.info=he}xt();let ut=new Ha(_,X);this.xr=ut,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let w=kt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=kt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(w){w!==void 0&&(Y=w,this.setSize(q,nt,!1))},this.getSize=function(w){return w.set(q,nt)},this.setSize=function(w,V,Z=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,nt=V,e.width=Math.floor(w*Y),e.height=Math.floor(V*Y),Z===!0&&(e.style.width=w+"px",e.style.height=V+"px"),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(q*Y,nt*Y).floor()},this.setDrawingBufferSize=function(w,V,Z){q=w,nt=V,Y=Z,e.width=Math.floor(w*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,w,V)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(mt)},this.setViewport=function(w,V,Z,j){w.isVector4?mt.set(w.x,w.y,w.z,w.w):mt.set(w,V,Z,j),zt.viewport(C.copy(mt).multiplyScalar(Y).floor())},this.getScissor=function(w){return w.copy(z)},this.setScissor=function(w,V,Z,j){w.isVector4?z.set(w.x,w.y,w.z,w.w):z.set(w,V,Z,j),zt.scissor(J.copy(z).multiplyScalar(Y).floor())},this.getScissorTest=function(){return it},this.setScissorTest=function(w){zt.setScissorTest(it=w)},this.setOpaqueSort=function(w){ht=w},this.setTransparentSort=function(w){et=w},this.getClearColor=function(w){return w.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor.apply(W,arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha.apply(W,arguments)},this.clear=function(w=!0,V=!0,Z=!0){let j=0;if(w){let Q=!1;if(P!==null){let Rt=P.texture.format;Q=Rt===Mc||Rt===_c||Rt===yc}if(Q){let Rt=P.texture.type,Lt=Rt===ji||Rt===Zi||Rt===no||Rt===pn||Rt===vc||Rt===xc,Ft=W.getClearColor(),Vt=W.getClearAlpha(),Jt=Ft.r,Xt=Ft.g,Yt=Ft.b;Lt?(m[0]=Jt,m[1]=Xt,m[2]=Yt,m[3]=Vt,X.clearBufferuiv(X.COLOR,0,m)):(v[0]=Jt,v[1]=Xt,v[2]=Yt,v[3]=Vt,X.clearBufferiv(X.COLOR,0,v))}else j|=X.COLOR_BUFFER_BIT}V&&(j|=X.DEPTH_BUFFER_BIT),Z&&(j|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",L,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),N.dispose(),B.dispose(),Dt.dispose(),E.dispose(),k.dispose(),g.dispose(),ot.dispose(),lt.dispose(),R.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",It),ut.removeEventListener("sessionend",St),Ut&&(Ut.dispose(),Ut=null),Gt.stop()};function Mt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let w=he.autoReset,V=O.enabled,Z=O.autoUpdate,j=O.needsUpdate,Q=O.type;xt(),he.autoReset=w,O.enabled=V,O.autoUpdate=Z,O.needsUpdate=j,O.type=Q}function ft(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function rt(w){let V=w.target;V.removeEventListener("dispose",rt),K(V)}function K(w){ct(w),Dt.remove(w)}function ct(w){let V=Dt.get(w).programs;V!==void 0&&(V.forEach(function(Z){R.releaseProgram(Z)}),w.isShaderMaterial&&R.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,Z,j,Q,Rt){V===null&&(V=oe);let Lt=Q.isMesh&&Q.matrixWorld.determinant()<0,Ft=di(w,V,Z,j,Q);zt.setMaterial(j,Lt);let Vt=Z.index,Jt=1;if(j.wireframe===!0){if(Vt=M.getWireframeAttribute(Z),Vt===void 0)return;Jt=2}let Xt=Z.drawRange,Yt=Z.attributes.position,pe=Xt.start*Jt,Ve=(Xt.start+Xt.count)*Jt;Rt!==null&&(pe=Math.max(pe,Rt.start*Jt),Ve=Math.min(Ve,(Rt.start+Rt.count)*Jt)),Vt!==null?(pe=Math.max(pe,0),Ve=Math.min(Ve,Vt.count)):Yt!=null&&(pe=Math.max(pe,0),Ve=Math.min(Ve,Yt.count));let xe=Ve-pe;if(xe<0||xe===1/0)return;ot.setup(Q,j,Ft,Z,Vt);let ti,Pt=vt;if(Vt!==null&&(ti=F.get(Vt),Pt=tt,Pt.setIndex(ti)),Q.isMesh)j.wireframe===!0?(zt.setLineWidth(j.wireframeLinewidth*Ht()),Pt.setMode(X.LINES)):Pt.setMode(X.TRIANGLES);else if(Q.isLine){let Ct=j.linewidth;Ct===void 0&&(Ct=1),zt.setLineWidth(Ct*Ht()),Q.isLineSegments?Pt.setMode(X.LINES):Q.isLineLoop?Pt.setMode(X.LINE_LOOP):Pt.setMode(X.LINE_STRIP)}else Q.isPoints?Pt.setMode(X.POINTS):Q.isSprite&&Pt.setMode(X.TRIANGLES);if(Q.isInstancedMesh)Pt.renderInstances(pe,xe,Q.count);else if(Z.isInstancedBufferGeometry){let Ct=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ve=Math.min(Z.instanceCount,Ct);Pt.renderInstances(pe,xe,ve)}else Pt.render(pe,xe)};function _t(w,V,Z){w.transparent===!0&&w.side===ci&&w.forceSinglePass===!1?(w.side=Ke,w.needsUpdate=!0,Ae(w,V,Z),w.side=tn,w.needsUpdate=!0,Ae(w,V,Z),w.side=ci):Ae(w,V,Z)}this.compile=function(w,V,Z=null){Z===null&&(Z=w),p=B.get(Z),p.init(),x.push(p),Z.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),w!==Z&&w.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),p.setupLights(_._useLegacyLights);let j=new Set;return w.traverse(function(Q){let Rt=Q.material;if(Rt)if(Array.isArray(Rt))for(let Lt=0;Lt<Rt.length;Lt++){let Ft=Rt[Lt];_t(Ft,Z,Q),j.add(Ft)}else _t(Rt,Z,Q),j.add(Rt)}),x.pop(),p=null,j},this.compileAsync=function(w,V,Z=null){let j=this.compile(w,V,Z);return new Promise(Q=>{function Rt(){if(j.forEach(function(Lt){Dt.get(Lt).currentProgram.isReady()&&j.delete(Lt)}),j.size===0){Q(w);return}setTimeout(Rt,10)}kt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let gt=null;function Et(w){gt&&gt(w)}function It(){Gt.stop()}function St(){Gt.start()}let Gt=new Ac;Gt.setAnimationLoop(Et),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(w){gt=w,ut.setAnimationLoop(w),w===null?Gt.stop():Gt.start()},ut.addEventListener("sessionstart",It),ut.addEventListener("sessionend",St),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(V),V=ut.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,V,P),p=B.get(w,x.length),p.init(),x.push(p),qt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),wt.setFromProjectionMatrix(qt),At=this.localClippingEnabled,Tt=U.init(this.clippingPlanes,At),y=N.get(w,f.length),y.init(),f.push(y),ie(w,V,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(ht,et),this.info.render.frame++,Tt===!0&&U.beginShadows();let Z=p.state.shadowsArray;if(O.render(Z,w,V),Tt===!0&&U.endShadows(),this.info.autoReset===!0&&this.info.reset(),W.render(y,w),p.setupLights(_._useLegacyLights),V.isArrayCamera){let j=V.cameras;for(let Q=0,Rt=j.length;Q<Rt;Q++){let Lt=j[Q];le(y,w,Lt,Lt.viewport)}}else le(y,w,V);P!==null&&($t.updateMultisampleRenderTarget(P),$t.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(_,w,V),ot.resetDefaultState(),G=-1,b=null,x.pop(),x.length>0?p=x[x.length-1]:p=null,f.pop(),f.length>0?y=f[f.length-1]:y=null};function ie(w,V,Z,j){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||wt.intersectsSprite(w)){j&&Ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4(qt);let Lt=g.update(w),Ft=w.material;Ft.visible&&y.push(w,Lt,Ft,Z,Ot.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||wt.intersectsObject(w))){let Lt=g.update(w),Ft=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ot.copy(w.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Ot.copy(Lt.boundingSphere.center)),Ot.applyMatrix4(w.matrixWorld).applyMatrix4(qt)),Array.isArray(Ft)){let Vt=Lt.groups;for(let Jt=0,Xt=Vt.length;Jt<Xt;Jt++){let Yt=Vt[Jt],pe=Ft[Yt.materialIndex];pe&&pe.visible&&y.push(w,Lt,pe,Z,Ot.z,Yt)}}else Ft.visible&&y.push(w,Lt,Ft,Z,Ot.z,null)}}let Rt=w.children;for(let Lt=0,Ft=Rt.length;Lt<Ft;Lt++)ie(Rt[Lt],V,Z,j)}function le(w,V,Z,j){let Q=w.opaque,Rt=w.transmissive,Lt=w.transparent;p.setupLightsView(Z),Tt===!0&&U.setGlobalState(_.clippingPlanes,Z),Rt.length>0&&je(Q,Rt,V,Z),j&&zt.viewport(C.copy(j)),Q.length>0&&we(Q,V,Z),Rt.length>0&&we(Rt,V,Z),Lt.length>0&&we(Lt,V,Z),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function je(w,V,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;let Rt=Wt.isWebGL2;Ut===null&&(Ut=new Fi(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")?ms:ji,minFilter:ps,samples:Rt?4:0})),_.getDrawingBufferSize(Nt),Rt?Ut.setSize(Nt.x,Nt.y):Ut.setSize(Sa(Nt.x),Sa(Nt.y));let Lt=_.getRenderTarget();_.setRenderTarget(Ut),_.getClearColor(at),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear();let Ft=_.toneMapping;_.toneMapping=Ki,we(w,Z,j),$t.updateMultisampleRenderTarget(Ut),$t.updateRenderTargetMipmap(Ut);let Vt=!1;for(let Jt=0,Xt=V.length;Jt<Xt;Jt++){let Yt=V[Jt],pe=Yt.object,Ve=Yt.geometry,xe=Yt.material,ti=Yt.group;if(xe.side===ci&&pe.layers.test(j.layers)){let Pt=xe.side;xe.side=Ke,xe.needsUpdate=!0,Qe(pe,Z,j,Ve,xe,ti),xe.side=Pt,xe.needsUpdate=!0,Vt=!0}}Vt===!0&&($t.updateMultisampleRenderTarget(Ut),$t.updateRenderTargetMipmap(Ut)),_.setRenderTarget(Lt),_.setClearColor(at,D),_.toneMapping=Ft}function we(w,V,Z){let j=V.isScene===!0?V.overrideMaterial:null;for(let Q=0,Rt=w.length;Q<Rt;Q++){let Lt=w[Q],Ft=Lt.object,Vt=Lt.geometry,Jt=j===null?Lt.material:j,Xt=Lt.group;Ft.layers.test(Z.layers)&&Qe(Ft,V,Z,Vt,Jt,Xt)}}function Qe(w,V,Z,j,Q,Rt){w.onBeforeRender(_,V,Z,j,Q,Rt),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Q.onBeforeRender(_,V,Z,j,w,Rt),Q.transparent===!0&&Q.side===ci&&Q.forceSinglePass===!1?(Q.side=Ke,Q.needsUpdate=!0,_.renderBufferDirect(Z,V,j,Q,w,Rt),Q.side=tn,Q.needsUpdate=!0,_.renderBufferDirect(Z,V,j,Q,w,Rt),Q.side=ci):_.renderBufferDirect(Z,V,j,Q,w,Rt),w.onAfterRender(_,V,Z,j,Q,Rt)}function Ae(w,V,Z){V.isScene!==!0&&(V=oe);let j=Dt.get(w),Q=p.state.lights,Rt=p.state.shadowsArray,Lt=Q.state.version,Ft=R.getParameters(w,Q.state,Rt,V,Z),Vt=R.getProgramCacheKey(Ft),Jt=j.programs;j.environment=w.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(w.isMeshStandardMaterial?k:E).get(w.envMap||j.environment),Jt===void 0&&(w.addEventListener("dispose",rt),Jt=new Map,j.programs=Jt);let Xt=Jt.get(Vt);if(Xt!==void 0){if(j.currentProgram===Xt&&j.lightsStateVersion===Lt)return Ze(w,Ft),Xt}else Ft.uniforms=R.getUniforms(w),w.onBuild(Z,Ft,_),w.onBeforeCompile(Ft,_),Xt=R.acquireProgram(Ft,Vt),Jt.set(Vt,Xt),j.uniforms=Ft.uniforms;let Yt=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Yt.clippingPlanes=U.uniform),Ze(w,Ft),j.needsLights=ws(w),j.lightsStateVersion=Lt,j.needsLights&&(Yt.ambientLightColor.value=Q.state.ambient,Yt.lightProbe.value=Q.state.probe,Yt.directionalLights.value=Q.state.directional,Yt.directionalLightShadows.value=Q.state.directionalShadow,Yt.spotLights.value=Q.state.spot,Yt.spotLightShadows.value=Q.state.spotShadow,Yt.rectAreaLights.value=Q.state.rectArea,Yt.ltc_1.value=Q.state.rectAreaLTC1,Yt.ltc_2.value=Q.state.rectAreaLTC2,Yt.pointLights.value=Q.state.point,Yt.pointLightShadows.value=Q.state.pointShadow,Yt.hemisphereLights.value=Q.state.hemi,Yt.directionalShadowMap.value=Q.state.directionalShadowMap,Yt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Yt.spotShadowMap.value=Q.state.spotShadowMap,Yt.spotLightMatrix.value=Q.state.spotLightMatrix,Yt.spotLightMap.value=Q.state.spotLightMap,Yt.pointShadowMap.value=Q.state.pointShadowMap,Yt.pointShadowMatrix.value=Q.state.pointShadowMatrix),j.currentProgram=Xt,j.uniformsList=null,Xt}function Le(w){if(w.uniformsList===null){let V=w.currentProgram.getUniforms();w.uniformsList=Wn.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function Ze(w,V){let Z=Dt.get(w);Z.outputColorSpace=V.outputColorSpace,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function di(w,V,Z,j,Q){V.isScene!==!0&&(V=oe),$t.resetTextureUnits();let Rt=V.fog,Lt=j.isMeshStandardMaterial?V.environment:null,Ft=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:vi,Vt=(j.isMeshStandardMaterial?k:E).get(j.envMap||Lt),Jt=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Xt=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Yt=!!Z.morphAttributes.position,pe=!!Z.morphAttributes.normal,Ve=!!Z.morphAttributes.color,xe=Ki;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(xe=_.toneMapping);let ti=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Pt=ti!==void 0?ti.length:0,Ct=Dt.get(j),ve=p.state.lights;if(Tt===!0&&(At===!0||w!==b)){let ue=w===b&&j.id===G;U.setState(j,w,ue)}let Qt=!1;j.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==ve.state.version||Ct.outputColorSpace!==Ft||Q.isInstancedMesh&&Ct.instancing===!1||!Q.isInstancedMesh&&Ct.instancing===!0||Q.isSkinnedMesh&&Ct.skinning===!1||!Q.isSkinnedMesh&&Ct.skinning===!0||Q.isInstancedMesh&&Ct.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ct.instancingColor===!1&&Q.instanceColor!==null||Ct.envMap!==Vt||j.fog===!0&&Ct.fog!==Rt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==U.numPlanes||Ct.numIntersection!==U.numIntersection)||Ct.vertexAlphas!==Jt||Ct.vertexTangents!==Xt||Ct.morphTargets!==Yt||Ct.morphNormals!==pe||Ct.morphColors!==Ve||Ct.toneMapping!==xe||Wt.isWebGL2===!0&&Ct.morphTargetsCount!==Pt)&&(Qt=!0):(Qt=!0,Ct.__version=j.version);let ee=Ct.currentProgram;Qt===!0&&(ee=Ae(j,V,Q));let Ie=!1,bi=!1,Bi=!1,me=ee.getUniforms(),De=Ct.uniforms;if(zt.useProgram(ee.program)&&(Ie=!0,bi=!0,Bi=!0),j.id!==G&&(G=j.id,bi=!0),Ie||b!==w){me.setValue(X,"projectionMatrix",w.projectionMatrix),me.setValue(X,"viewMatrix",w.matrixWorldInverse);let ue=me.map.cameraPosition;ue!==void 0&&ue.setValue(X,Ot.setFromMatrixPosition(w.matrixWorld)),Wt.logarithmicDepthBuffer&&me.setValue(X,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&me.setValue(X,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,bi=!0,Bi=!0)}if(Q.isSkinnedMesh){me.setOptional(X,Q,"bindMatrix"),me.setOptional(X,Q,"bindMatrixInverse");let ue=Q.skeleton;ue&&(Wt.floatVertexTextures?(ue.boneTexture===null&&ue.computeBoneTexture(),me.setValue(X,"boneTexture",ue.boneTexture,$t),me.setValue(X,"boneTextureSize",ue.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}let ei=Z.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0&&Wt.isWebGL2===!0)&&pt.update(Q,Z,ee),(bi||Ct.receiveShadow!==Q.receiveShadow)&&(Ct.receiveShadow=Q.receiveShadow,me.setValue(X,"receiveShadow",Q.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(De.envMap.value=Vt,De.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),bi&&(me.setValue(X,"toneMappingExposure",_.toneMappingExposure),Ct.needsLights&&Mi(De,Bi),Rt&&j.fog===!0&&A.refreshFogUniforms(De,Rt),A.refreshMaterialUniforms(De,j,Y,nt,Ut),Wn.upload(X,Le(Ct),De,$t)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Wn.upload(X,Le(Ct),De,$t),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&me.setValue(X,"center",Q.center),me.setValue(X,"modelViewMatrix",Q.modelViewMatrix),me.setValue(X,"normalMatrix",Q.normalMatrix),me.setValue(X,"modelMatrix",Q.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let ue=j.uniformsGroups;for(let $e=0,Ti=ue.length;$e<Ti;$e++)if(Wt.isWebGL2){let an=ue[$e];lt.update(an,ee),lt.bind(an,ee)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ee}function Mi(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function ws(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,V,Z){Dt.get(w.texture).__webglTexture=V,Dt.get(w.depthTexture).__webglTexture=Z;let j=Dt.get(w);j.__hasExternalTextures=!0,j.__hasExternalTextures&&(j.__autoAllocateDepthBuffer=Z===void 0,j.__autoAllocateDepthBuffer||kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,V){let Z=Dt.get(w);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(w,V=0,Z=0){P=w,T=V,I=Z;let j=!0,Q=null,Rt=!1,Lt=!1;if(w){let Vt=Dt.get(w);Vt.__useDefaultFramebuffer!==void 0?(zt.bindFramebuffer(X.FRAMEBUFFER,null),j=!1):Vt.__webglFramebuffer===void 0?$t.setupRenderTarget(w):Vt.__hasExternalTextures&&$t.rebindTextures(w,Dt.get(w.texture).__webglTexture,Dt.get(w.depthTexture).__webglTexture);let Jt=w.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Lt=!0);let Xt=Dt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xt[V])?Q=Xt[V][Z]:Q=Xt[V],Rt=!0):Wt.isWebGL2&&w.samples>0&&$t.useMultisampledRTT(w)===!1?Q=Dt.get(w).__webglMultisampledFramebuffer:Array.isArray(Xt)?Q=Xt[Z]:Q=Xt,C.copy(w.viewport),J.copy(w.scissor),dt=w.scissorTest}else C.copy(mt).multiplyScalar(Y).floor(),J.copy(z).multiplyScalar(Y).floor(),dt=it;if(zt.bindFramebuffer(X.FRAMEBUFFER,Q)&&Wt.drawBuffers&&j&&zt.drawBuffers(w,Q),zt.viewport(C),zt.scissor(J),zt.setScissorTest(dt),Rt){let Vt=Dt.get(w.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+V,Vt.__webglTexture,Z)}else if(Lt){let Vt=Dt.get(w.texture),Jt=V||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Vt.__webglTexture,Z||0,Jt)}G=-1},this.readRenderTargetPixels=function(w,V,Z,j,Q,Rt,Lt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Dt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft){zt.bindFramebuffer(X.FRAMEBUFFER,Ft);try{let Vt=w.texture,Jt=Vt.format,Xt=Vt.type;if(Jt!==gi&&st.convert(Jt)!==X.getParameter(X.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Yt=Xt===ms&&(kt.has("EXT_color_buffer_half_float")||Wt.isWebGL2&&kt.has("EXT_color_buffer_float"));if(Xt!==ji&&st.convert(Xt)!==X.getParameter(X.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Xt===$i&&(Wt.isWebGL2||kt.has("OES_texture_float")||kt.has("WEBGL_color_buffer_float")))&&!Yt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-j&&Z>=0&&Z<=w.height-Q&&X.readPixels(V,Z,j,Q,st.convert(Jt),st.convert(Xt),Rt)}finally{let Vt=P!==null?Dt.get(P).__webglFramebuffer:null;zt.bindFramebuffer(X.FRAMEBUFFER,Vt)}}},this.copyFramebufferToTexture=function(w,V,Z=0){let j=Math.pow(2,-Z),Q=Math.floor(V.image.width*j),Rt=Math.floor(V.image.height*j);$t.setTexture2D(V,0),X.copyTexSubImage2D(X.TEXTURE_2D,Z,0,0,w.x,w.y,Q,Rt),zt.unbindTexture()},this.copyTextureToTexture=function(w,V,Z,j=0){let Q=V.image.width,Rt=V.image.height,Lt=st.convert(Z.format),Ft=st.convert(Z.type);$t.setTexture2D(Z,0),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Z.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,Z.unpackAlignment),V.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,j,w.x,w.y,Q,Rt,Lt,Ft,V.image.data):V.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,j,w.x,w.y,V.mipmaps[0].width,V.mipmaps[0].height,Lt,V.mipmaps[0].data):X.texSubImage2D(X.TEXTURE_2D,j,w.x,w.y,Lt,Ft,V.image),j===0&&Z.generateMipmaps&&X.generateMipmap(X.TEXTURE_2D),zt.unbindTexture()},this.copyTextureToTexture3D=function(w,V,Z,j,Q=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Rt=w.max.x-w.min.x+1,Lt=w.max.y-w.min.y+1,Ft=w.max.z-w.min.z+1,Vt=st.convert(j.format),Jt=st.convert(j.type),Xt;if(j.isData3DTexture)$t.setTexture3D(j,0),Xt=X.TEXTURE_3D;else if(j.isDataArrayTexture)$t.setTexture2DArray(j,0),Xt=X.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,j.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,j.unpackAlignment);let Yt=X.getParameter(X.UNPACK_ROW_LENGTH),pe=X.getParameter(X.UNPACK_IMAGE_HEIGHT),Ve=X.getParameter(X.UNPACK_SKIP_PIXELS),xe=X.getParameter(X.UNPACK_SKIP_ROWS),ti=X.getParameter(X.UNPACK_SKIP_IMAGES),Pt=Z.isCompressedTexture?Z.mipmaps[0]:Z.image;X.pixelStorei(X.UNPACK_ROW_LENGTH,Pt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Pt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,w.min.x),X.pixelStorei(X.UNPACK_SKIP_ROWS,w.min.y),X.pixelStorei(X.UNPACK_SKIP_IMAGES,w.min.z),Z.isDataTexture||Z.isData3DTexture?X.texSubImage3D(Xt,Q,V.x,V.y,V.z,Rt,Lt,Ft,Vt,Jt,Pt.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),X.compressedTexSubImage3D(Xt,Q,V.x,V.y,V.z,Rt,Lt,Ft,Vt,Pt.data)):X.texSubImage3D(Xt,Q,V.x,V.y,V.z,Rt,Lt,Ft,Vt,Jt,Pt),X.pixelStorei(X.UNPACK_ROW_LENGTH,Yt),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,pe),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Ve),X.pixelStorei(X.UNPACK_SKIP_ROWS,xe),X.pixelStorei(X.UNPACK_SKIP_IMAGES,ti),Q===0&&j.generateMipmaps&&X.generateMipmap(Xt),zt.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?$t.setTextureCube(w,0):w.isData3DTexture?$t.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?$t.setTexture2DArray(w,0):$t.setTexture2D(w,0),zt.unbindTexture()},this.resetState=function(){T=0,I=0,P=null,zt.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===so?"display-p3":"srgb",e.unpackColorSpace=ce.workingColorSpace===Mr?"display-p3":"srgb"}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(t){console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!t}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ne?gn:bc}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===gn?Ne:vi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Ga=class extends ys{};Ga.prototype.isWebGL1Renderer=!0;var _s=class extends yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Wa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ma,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},We=new $,vr=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ui(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),n=de(n,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var xn=class extends Ei{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};function Ks(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function B0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var jn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xa=class extends jn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tl:r=t,a=2*e-i;break;case Al:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Tl:o=t,l=2*i-e;break;case Al:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,v=(i-e)/(n-e),y=v*v,p=y*v,f=-u*p+2*u*y-u*v,x=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*v+1,_=(-1-m)*p+(1.5+m)*y+.5*v,S=m*p-m*y;for(let T=0;T!==a;++T)r[T]=f*o[h+T]+x*o[c+T]+_*o[l+T]+S*o[d+T];return r}},qa=class extends jn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ya=class extends jn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},_i=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qs:e=this.InterpolantFactoryMethodDiscrete;break;case tr:e=this.InterpolantFactoryMethodLinear;break;case Xr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return tr;case this.InterpolantFactoryMethodSmooth:return Xr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&B0(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Xr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let d=a*i,u=d-i,m=d+i;for(let v=0;v!==i;++v){let y=e[d+v];if(y!==e[u+v]||y!==e[m+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let m=0;m!==i;++m)e[u+m]=e[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=tr;var yn=class extends _i{};yn.prototype.ValueTypeName="bool";yn.prototype.ValueBufferType=Array;yn.prototype.DefaultInterpolation=Qs;yn.prototype.InterpolantFactoryMethodLinear=void 0;yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends _i{};Za.prototype.ValueTypeName="color";var $a=class extends _i{};$a.prototype.ValueTypeName="number";var Ja=class extends jn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ms=class extends _i{InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}};Ms.prototype.ValueTypeName="quaternion";Ms.prototype.DefaultInterpolation=tr;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var _n=class extends _i{};_n.prototype.ValueTypeName="string";_n.prototype.ValueBufferType=Array;_n.prototype.DefaultInterpolation=Qs;_n.prototype.InterpolantFactoryMethodLinear=void 0;_n.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends _i{};Ka.prototype.ValueTypeName="vector";var ja=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],v=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null}}},V0=new ja,Qa=class{constructor(t){this.manager=t!==void 0?t:V0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var bs=class extends sn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ao="\\[\\]\\.:\\/",H0=new RegExp("["+ao+"]","g"),oo="[^"+ao+"]",G0="[^"+ao.replace("\\.","")+"]",W0=/((?:WC+[\/:])*)/.source.replace("WC",oo),X0=/(WCOD+)?/.source.replace("WCOD",G0),q0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oo),Y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oo),Z0=new RegExp("^"+W0+X0+q0+Y0+"$"),$0=["material","materials","bones","map"],to=class{constructor(t,e,i){let n=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(H0,"")}static parseTrackName(t){let e=Z0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);$0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=to;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ym=new Float32Array(1);var xr=class extends Wa{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"158"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="158");function K0(s){let t=Math.min(1,Math.max(0,(s+.6)/1.08));return .285*Math.pow(Math.sin(Math.PI*Math.pow(t,1.35)),.76)}var Ic=[0,.175,.43],j0=.205;function rn(s,t,e){let i=K0(e),n=Math.hypot(s/.98,(t+.015)/1),r=Math.max(0,e-.48,-.6-e),o=n-i+r*1.2,a=s/.96,l=t-Ic[1],c=(e-Ic[2])/1.06,h=Math.hypot(a,l,c)-j0,d=.13,u=Math.max(d-Math.abs(o-h),0)/d;return Math.min(o,h)-u*u*d*.25}var Q0=[{skin:[18,13],beak:[3,4],eye:[4,6],blade:[3,1],cover:[2,1],leg:[3,3],toe:[1,3],feathers:.62},{skin:[24,18],beak:[4,6],eye:[5,8],blade:[3,2],cover:[2,2],leg:[4,4],toe:[2,3],feathers:.8},{skin:[36,28],beak:[6,10],eye:[8,12],blade:[5,4],cover:[3,4],leg:[6,6],toe:[2,5],feathers:1}];function kc(s){let t=Q0[s],e=[],i=[],n=[],r=[],o=[],a=(p,f,x,_)=>(e.push(...p),i.push(...f),n.push(...x||[0,0,0,0]),r.push(..._||[0,0,0,0]),e.length/4-1),l=(p,f,x,_)=>{let S=e.length/4,T=x?f:f+1;for(let I=0;I<=p;I++)for(let P=0;P<T;P++)_(I/p,P/f);for(let I=0;I<p;I++)for(let P=0;P<f;P++){let G=S+I*T+P,b=S+I*T+(P+1)%T,C=G+T,J=b+T;o.push(G,C,b,b,C,J)}},c=p=>Math.min(1,Math.max(0,p)),h=(p,f,x)=>{let _=c((x-p)/(f-p));return _*_*(3-2*_)},d=[0,.05,.13];l(...t.skin,!0,(p,f)=>{let x=Math.PI*p,_=2*Math.PI*f,S=[Math.sin(x)*Math.cos(_),Math.sin(x)*Math.sin(_),-Math.cos(x)],T=0,I=1.1;for(let J=1.1;J>0;J-=.02)if(rn(d[0]+S[0]*J,d[1]+S[1]*J,d[2]+S[2]*J)<0){T=J,I=J+.02;break}for(let J=0;J<12;J++){let dt=(T+I)/2;rn(d[0]+S[0]*dt,d[1]+S[1]*dt,d[2]+S[2]*dt)<0?T=dt:I=dt}let P=[d[0]+S[0]*T,d[1]+S[1]*T,d[2]+S[2]*T],G=.012,b=[rn(P[0]+G,P[1],P[2])-rn(P[0]-G,P[1],P[2]),rn(P[0],P[1]+G,P[2])-rn(P[0],P[1]-G,P[2]),rn(P[0],P[1],P[2]+G)-rn(P[0],P[1],P[2]-G)],C=Math.hypot(...b)||1;b=b.map(J=>J/C),a([...P,0],[...b,h(.13,.36,P[2]+P[1]*.75)])});for(let p of[1,-1])l(...t.beak,!1,(f,x)=>{let _=Math.PI*x,S=Math.pow(1-f,.8),T=Math.cos(_)*S,I=p*Math.sin(_)*S,P=[Math.cos(_),p*Math.sin(_),.45],G=Math.hypot(...P);a([T,I,f,1],[P[0]/G,P[1]/G,P[2]/G,1],[p,0,0,0])});for(let p of[1,-1])l(...t.eye,!0,(f,x)=>{let _=Math.PI*f,S=2*Math.PI*x,T=[Math.sin(_)*Math.cos(S),Math.cos(_),Math.sin(_)*Math.sin(S)];a([...T,2],[...T,1],[p,0,0,0])});let u=(p,f)=>{let[x,_]=f.length>.3?t.blade:t.cover;l(x,_,!1,(S,T)=>a([1-Math.pow(1-S,1.5),T*2-1,0,p],[f.at,f.open,f.fold,f.length],[f.width,f.layer,f.side,f.order],[f.foldAcross,f.foldAlong,f.bone,f.row]))},m=Math.PI/180,v=(p,f,x)=>p+(f-p)*x,y=(p,f)=>{let x=Math.max(2,Math.round(p*t.feathers)),_=Math.pow((p-1)/(x-1),.85);for(let S=0;S<x;S++)f(S/(x-1),T=>T*(p-1),_)};for(let p of[1,-1]){let f=x=>u(3,{foldAcross:0,foldAlong:0,order:0,side:p,...x,open:x.open*m,fold:x.fold*m});y(9,(x,_,S)=>{f({row:0,bone:2,at:v(.05,1,x),open:v(-80,-7,Math.pow(x,.9)),fold:v(-93,-87,x),length:.42+.23*Math.sin(Math.min(1,x*1.12)*Math.PI*.62),width:.052*S,layer:.004+.0022*(8-_(x)),order:x,foldAcross:v(0,.03,x)})}),y(8,(x,_,S)=>{f({row:1,bone:1,at:1-x,open:v(-82,-98,x),fold:v(-91,-94,x),length:v(.41,.36,x),width:.058*S,layer:.024+.0022*_(x),order:x,foldAcross:v(0,-.075,x),foldAlong:v(0,-.02,x)})}),y(3,(x,_,S)=>{f({row:5,bone:0,at:v(.95,.35,x),open:v(-100,-106,x),fold:v(-93,-97,x),length:v(.36,.28,x),width:.066*S,layer:.046+.004*_(x),order:x,foldAcross:v(-.09,-.13,x),foldAlong:v(.08,.03,x)})}),y(7,(x,_,S)=>{f({row:2,bone:2,at:v(0,.95,x),open:v(-78,-14,x),fold:v(-92,-88,x),length:v(.2,.17,x),width:.044*S,layer:.05+.0015*(6-_(x)),order:x,foldAcross:v(0,.02,x)})}),y(8,(x,_,S)=>{f({row:2,bone:1,at:1-x,open:v(-80,-98,x),fold:v(-91,-94,x),length:v(.2,.21,x),width:.05*S,layer:.062+.0015*_(x),order:x,foldAcross:v(0,-.075,x)})}),y(9,(x,_,S)=>{f({row:3,bone:1,at:1.12-1.2*x,open:v(-76,-98,x),fold:v(-88,-94,x),length:.125,width:.044*S,layer:.074+.0012*_(x),order:x,foldAcross:v(.01,-.09,x),foldAlong:.01})});for(let x of[0,1])y(8,(_,S,T)=>{let I=S(_);f({row:4,bone:x?1:I<2.5?2:1,at:x?1.06-1.15*_:I<2.5?.55-.25*I:1.02-.27*(I-3),open:v(-70,-98,_),fold:v(-84,-94,_),length:.085,width:.042*T,layer:.083+.006*x,order:_,foldAcross:v(.01,-.1,_),foldAlong:.022+x*.03})});y(5,(x,_,S)=>{f({row:6,bone:0,at:v(.7,0,x),open:v(-98,-104,x),fold:v(-94,-98,x),length:.2,width:.062*S,layer:.09+.002*_(x),order:x,foldAcross:v(-.08,-.17,x),foldAlong:v(.12,.05,x)})})}y(10,(p,f,x)=>{let _=p*2-1;u(4,{at:0,open:_,fold:0,length:.52-.05*Math.abs(_),width:.05*x,layer:.012*(1-Math.abs(_)),side:Math.sign(_),order:Math.abs(_),foldAcross:0,foldAlong:0,bone:0,row:7})});for(let p of[1,-1]){l(...t.leg,!0,(f,x)=>a([f,x*2*Math.PI,0,5],[0,0,0,0],[p,0,0,0]));for(let f of[-.5,0,.5,Math.PI])l(...t.toe,!0,(x,_)=>a([x,_*2*Math.PI,f,6],[0,0,0,0],[p,0,0,0]))}return{A:new Float32Array(e),B:new Float32Array(i),C:new Float32Array(n),D:new Float32Array(r),index:new Uint16Array(o)}}var lo=()=>matchMedia("(pointer: coarse)").matches,wr=class{constructor(t){this.flock=t,this.margin=140,this.softShadows=!0,this.light=!1,this.samples=4,this.baths=[],this.ready=!1,this.lost=!1;let e=this.canvas=document.createElement("canvas");e.className="bird-canvas",e.setAttribute("aria-hidden","true"),document.documentElement.appendChild(e);let i=this.renderer=new ys({canvas:e,alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});i.setClearColor(0,0),i.autoClear=!0,i.info.autoReset=!0,i.outputColorSpace=vi,i.debug.onShaderError=(a,l,c,h)=>console.error("Bird UI shader",a.getShaderInfoLog(c),a.getShaderInfoLog(h)),e.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.lost=!0}),e.addEventListener("webglcontextrestored",()=>{this.lost=!1,t.changed=!0}),this.camera=new Kn,this.scene=new _s;let n=()=>({value:new $});this.uniforms={uView:{value:new _e(0,0,1,1)},uTilt:{value:new ae(Zt,ke)},uNight:{value:0},uKey:n(),uSky:n(),uBounce:n(),uShade:n(),uStone:n(),uFill:n(),uLine:n(),uPool:n(),uGlaze:n(),uGlow:n(),uFlat:{value:0}},this.setLight(t.theme,1);let r={transparent:!0,blending:eo,blendSrc:yr,blendDst:Xn,blendSrcAlpha:yr,blendDstAlpha:Xn};this.birdMaterial=new xn({glslVersion:gs,vertexShader:Co,fragmentShader:Po,uniforms:this.uniforms,side:ci,...r});let o={glslVersion:gs,side:ci,depthWrite:!1,...r};this.shadowMaterial=new xn({...o,vertexShader:Lo,fragmentShader:Io,uniforms:this.uniforms,depthTest:!1}),this.bitMaterial=new xn({...o,vertexShader:ko,fragmentShader:No,uniforms:this.uniforms}),this.bathMaterial=()=>new xn({...o,vertexShader:Uo,fragmentShader:Do,depthWrite:!0,depthFunc:io,uniforms:{...this.uniforms,uSpot:{value:new _e},uSamples:{value:4},uWater:{value:new _e},uRings:{value:Array.from({length:8},()=>new _e(0,0,9,0))}}})}setLight(t,e,i=0,n=1){let r=this.uniforms,o=t.light,a=0,l=(h,d)=>{let u=d-h;return a=Math.max(a,Math.abs(u)),Math.abs(u)<.002?d:h+u*e};for(let[h,d]of[["uKey",o.key],["uSky",o.sky],["uBounce",o.bounce],["uShade",o.shade],["uStone",o.stone],["uFill",t.flat.fill],["uLine",t.flat.line],["uPool",t.flat.pool],["uGlaze",t.flat.glaze],["uGlow",t.flat.glow]]){let u=r[h].value;u.set(l(u.x,d[0]),l(u.y,d[1]),l(u.z,d[2]))}r.uNight.value=l(r.uNight.value,o.night);let c=i-r.uFlat.value;return a=Math.max(a,Math.abs(c)),r.uFlat.value=Math.abs(c)<.01?i:r.uFlat.value+c*n,a>0}async build(){let t=()=>new Promise(e=>setTimeout(e));this.batches=[];for(let e of[0,1,2]){if(await t(),this.gone)return;this.batches.push(this.birdBatch(e))}this.shadows=this.shadowBatch(),this.bits=this.bitBatch(),await t(),!this.gone&&(await this.compile(),this.flock.changed=!0)}birdBatch(t){let e=kc(t),i=new bs;for(let n of"ABCD")i.setAttribute("a"+n,new Ue(e[n],4));return i.setIndex(new Ue(e.index,1)),this.batch(i,10,this.birdMaterial,3,t===2?300:Ts)}square(){let t=new bs;return t.setAttribute("aA",new Ue(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),t.setIndex([0,1,2,0,2,3]),t}shadowBatch(){return this.batch(this.square(),2,this.shadowMaterial,1,Ts)}bitBatch(){return this.batch(this.square(),2,this.bitMaterial,2,Mn+As)}batch(t,e,i,n,r){let o=new Float32Array(r*e*4),a=new xr(o,e*4,1);a.setUsage(wc);for(let c=0;c<e;c++)t.setAttribute("i"+c,new vr(a,4,c*4));t.instanceCount=0;let l=new ai(t,i);return l.frustumCulled=!1,l.renderOrder=n,this.scene.add(l),{data:o,buffer:a,geometry:t,stride:e*4,count:0,mesh:l,most:r}}addBath(){let t={x:0,y:0,level:3,time:0,lively:0,spring:0,shown:!1,ready:!1,rings:Array.from({length:8},()=>[0,0,9,0]),next:0};return this.baths.push(t),t}buildBath(t){t.building=!0;let e=this.square();e.instanceCount=1;let i=t.mesh=new ai(e,this.bathMaterial());i.frustumCulled=!1,i.renderOrder=0;let n=new _s;n.add(i);let r=()=>{this.scene.add(i),t.ready=!0,this.flock.changed=!0};this.renderer.compileAsync?this.renderer.compileAsync(n,this.camera).then(r):r()}async compile(){for(let t of[...this.batches,this.shadows,this.bits])t.geometry.instanceCount=1;this.renderer.compileAsync&&await this.renderer.compileAsync(this.scene,this.camera),this.ready=!0}dispose(){this.lost=this.gone=!0,this.renderer.dispose(),this.renderer.forceContextLoss(),this.canvas.remove()}measure(){this.canvas.style.display="none";let t=document.documentElement;this.pageHeight=Math.max(t.scrollHeight,window.innerHeight),this.pageWidth=t.clientWidth,this.canvas.style.display="";let e=this.pageWidth,i=Math.min(window.innerHeight+this.margin*2,this.pageHeight),n=Math.min(window.devicePixelRatio||1,lo()?2.5:1/0);(e!==this.width||i!==this.height||n!==this.dpr)&&(this.width=e,this.height=i,this.dpr=n,this.renderer.setPixelRatio(n),this.renderer.setSize(e,i)),this.top=-1,this.flock.changed=!0}place(){let t=Math.round(yt(window.scrollY-this.margin,0,Math.max(0,this.pageHeight-this.height)));return t===this.top?!1:(this.top=t,this.flock.changed=!0,this.canvas.style.transform=`translate3d(0,${t}px,0)`,!0)}draw(){if(!this.ready||this.lost)return;let t=this.uniforms,e=this.shadows,{scale:i}=this.flock.view,n=this.top/i,r=this.width/i,o=this.height/i;t.uView.value.set(0,n,r,o);for(let l of this.batches)l.count=0;e.count=0;let a=this.flock.inAir>70;this.drawBits(),this.drawBaths();for(let l of this.flock.birds){if(l.mode==="gone"||e.count>=e.most)continue;let c=l.scale*(1+Math.max(l.y,0)*9e-4),h=l.z*Zt-l.y*ke-n,d=c*3.2,u=l.z*Zt-n;if(l.x<-d||l.x>r+d||Math.max(h,u)<-d||Math.min(h,u)>o+d)continue;let m=c*this.dpr*i,v=l.mode==="fly"&&(a||this.light)?1.7:1,y=this.batches[m>74*v?2:m>30*v?1:0];y.count>=y.most&&(y=this.batches[1]);let p=y.data,f=y.count++*y.stride,x=l.standing=l.info.stand*(1+l.stretch)*Bt(1,.86,Math.max(l.tuck,l.gray,l.doze)),_=l.pitch,S=l.y+l.hop+x*c,T=Math.cos(l.yaw/2),I=Math.sin(l.yaw/2),P=Math.cos(-_/2),G=Math.sin(-_/2),b=Math.cos(l.roll/2),C=Math.sin(l.roll/2);p[f++]=l.x,p[f++]=S,p[f++]=l.z,p[f++]=c,p[f++]=T*G*b+I*P*C,p[f++]=I*P*b-T*G*C,p[f++]=T*P*C-I*G*b,p[f++]=T*P*b+I*G*C,p[f++]=l.headYaw,p[f++]=-l.headPitch,p[f++]=-l.roll*.75,p[f++]=_*Bt(.8,.7,Oe(.4,.8,_));let J=Math.sin(l.beatPhase),dt=1-l.fold,at=Math.max(0,Math.cos(l.beatPhase))*l.beatSize*dt,D=l.scale>28?.2:.34;p[f++]=yt(l.fold+at*D,0,1),p[f++]=.12+J*.88*l.beatSize+l.flare*.3,p[f++]=Math.sin(l.beatPhase-1.15)*.62*l.beatSize-.05,p[f++]=l.flare*.85+Math.cos(l.beatPhase)*-.22*l.beatSize,p[f++]=l.tail,p[f++]=l.tailPitch,p[f++]=l.legs,p[f++]=l.puff,p[f++]=l.species,p[f++]=l.seed,p[f++]=l.blink,p[f++]=l.gray;let q=l.info.shape;p[f++]=q[0],p[f++]=q[1],p[f++]=q[2],p[f++]=q[3],p[f++]=l.info.tail,p[f++]=l.info.wing,p[f++]=x+l.hop/c*.2,p[f++]=l.alpha,p[f++]=l.neck,p[f++]=l.mode==="fly"?.25:1,p[f++]=Math.round(l.doze*100)+l.peek*(l.seed%2<1?-.45:.45),p[f++]=l.glide*.5*dt,p[f++]=l.crest,p[f++]=l.info.long,p[f++]=l.info.eye,p[f++]=l.info.flat;let nt=Math.max(l.y+l.hop-(l.spot?.ground||0),0),Y=e.data,ht=e.count++*e.stride,et=nt/c;Y[ht++]=l.x+nt*.4+c*.08,Y[ht++]=u+n+nt*.1+c*.04-(l.spot?.ground||0)*ke,Y[ht++]=c,Y[ht++]=this.softShadows?Math.min(et*.075,a?.7:.95):Math.min(et*.05,.4),Y[ht++]=l.yaw,Y[ht++]=dt,Y[ht++]=l.alpha*Bt(.42,.24,yt(et/5,0,1))*(1-yt(et/26,0,.85))*Bt(1,1.25,t.uNight.value),Y[ht++]=1}for(let l of[...this.batches,e,this.bits])l.geometry.instanceCount=l.count,l.mesh.visible=l.count>0,l.count&&(l.buffer.addUpdateRange?(l.buffer.clearUpdateRanges(),l.buffer.addUpdateRange(0,l.count*l.stride)):l.buffer.updateRange.count=l.count*l.stride,l.buffer.needsUpdate=!0);this.renderer.render(this.scene,this.camera)}drawBits(){let t=this.bits,e=t.data;t.count=0;for(let i of this.flock.bits){if(t.count>=t.most)break;let n=i.seed?i.control.x+i.x:i.x,r=i.seed?i.control.y/Zt+i.z:i.z,o=i.y+(i.drop||0),a=t.count++*t.stride;e[a++]=n,e[a++]=o,e[a++]=r,e[a++]=i.size,e[a++]=i.angle,e[a++]=i.kind,e[a++]=yt(i.alpha,0,1),e[a++]=i.stretch}for(let i of this.flock.heaps)i.draw(t)}drawBaths(){for(let t of this.baths){if(!t.building){t.shown&&this.buildBath(t);continue}if(!t.ready||(t.mesh.visible=t.shown,!t.shown))continue;let e=t.mesh.material.uniforms;e.uSpot.value.set(t.x,t.y,this.dpr*this.flock.view.scale,t.y/Zt),e.uSamples.value=this.dpr>1.6||this.samples<4?2:4,e.uWater.value.set(t.level,t.time,t.lively,t.spring),t.rings.forEach((i,n)=>e.uRings.value[n].fromArray(i))}}};var te=(s,t,e,i)=>{let n=document.createElement(s);return t&&(n.className=t),i&&(n.innerHTML=i),e&&e.appendChild(n),n},Te=(s,t,e,i,n)=>Object.assign(s.style,{left:t+"px",top:e+"px",width:i+"px",height:n+"px"}),Ye=(s,t,e)=>s.dispatchEvent(e===void 0?new Event(t,{bubbles:!0}):new CustomEvent(t,{bubbles:!0,detail:e})),tm=s=>{let t=7;for(let e of String(s))t=Math.imul(t,31)+e.charCodeAt(0)|0;return(t>>>0)%9973},zi=s=>{let t=Math.sin(s*91.7+13.3)*43758.5453;return(t-Math.floor(t))*2-1},Nc=/^(class|style|role|type|tabindex|aria-.+)$/,em=s=>[s,...s.querySelectorAll("*")].map(t=>({node:t,attributes:[...t.attributes].filter(e=>Nc.test(e.name)).map(e=>[e.name,e.value]),children:[...t.childNodes]}));function im(s){for(let{node:t,attributes:e,children:i}of s){for(let{name:n}of[...t.attributes])Nc.test(n)&&!e.some(r=>r[0]===n)&&t.removeAttribute(n);for(let[n,r]of e)n==="style"?t.style.cssText=r:t.setAttribute(n,r);(t.childNodes.length!==i.length||i.some((n,r)=>n!==t.childNodes[r]))&&t.replaceChildren(...i)}}var wo=(s,t)=>Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(s,t),es=(s,t=6,e)=>({name:"bird-mark",pieces:[{shape:s,rim:t,only:!0,tint:"on",...e}]});function nm(s,{canvas:t,bitmap:e,box:[i,n,r,o]}){let a=e||t,l=s.getContext("2d",{willReadFrequently:!0});s.width=a.width,s.height=a.height,l.drawImage(a,0,0),e?.close(),Object.assign(s.style,{left:i+"px",top:n+"px",width:r+"px",height:o+"px"})}var Pe=class{constructor(t,e,i,n){this.kit=t,this.el=e,this.birds=[],this.width=i,this.height=n,this.x=this.y=0,this.visible=!0,this.state=void 0,this.lastKind="";let r=document.activeElement===e;this.before=em(e),this.host=te("span","bird-ui"),e.parentNode.insertBefore(this.host,e),this.host.appendChild(e),e.classList.add("bird-native"),r&&e.focus(),this.size()}size(){Object.assign(this.host.style,{width:this.width+"px",height:this.height+"px"})}on(t,e,i,n){this.life??=new AbortController,t.addEventListener(e,i,{...n,signal:this.life.signal})}retire(){let t=document.activeElement===this.el;this.retired=!0;for(let e of this.birds)e.home=null,e.mode="gone";this.birds=[],this.life?.abort(),this.kit.jobs=this.kit.jobs.filter(e=>e.owner!==this),this.face?.remove(),this.host.contains(this.el)?this.host.replaceWith(this.el):this.host.remove(),im(this.before),t&&this.el.focus()}get unit(){return this.kit.flock.theme.room*this.kit.thrift}gap(t){return this.unit*t*(this.kit.flock.theme.turn[0]>.4?1.22:1)}get number(){return this.serial??=this.kit.serial=(this.kit.serial||0)+1}spot(t,e,i,n){let[r,o]=this.kit.flock.theme.turn,a=zi(tm(t)+this.number*17),l=Math.sign(a)*Bt(r,o,Math.abs(a));return{key:t,x:e,y:i,h:0,yaw:l,gray:0,doze:this.off?1:0,...n}}sow(t,e=3.3){let i=this.kit.flock;this.feeds=t.length>0,i.clearSeeds(this),this.meal={start:null,length:e,total:t.length,eaten:0},this.feeds&&i.addSeeds(this,t)}invite(t=()=>!0,e=0){let i=this.kit.flock;for(let n of this.birds)n.mode==="perch"&&!(n.spot.doze||n.spot.gray||n.spot.tuck)&&t(n)&&i.beginMeal(n,e+H(0,.25))}pinch(t,e,i,n){return Array.from({length:n},()=>{let r=H(0,re),o=i*Math.sqrt(H())*H(.6,1);return[t+Math.cos(r)*o,e+Math.sin(r)*o*.8]})}dress(t,e,i=this.host,n=this.width,r=this.height,o=[]){let a=(h,d)=>[0,1].map(()=>({key:"",canvases:d.map(u=>{let m=document.createElement("canvas");return m.className=h,u.appendChild(m),m})})),l=h=>typeof h=="function"?h(this.kit.themeName):h,c=(this.layers??={})[t]??=(()=>{let h=(this.lines??={})[t]=te("span","bird-lines"),d=te("span","bird-nests");i.prepend(h,d);let u=[h,...l(o).map(v=>te("span",v.name,h))],m=te("span","bird-halo",h);return{parts:u,halo:m,nest:{on:0,slots:a("bird-tray",[d])},clean:{on:0,slots:a("bird-piece",u)}}})();for(let h of c.clean.slots)c.parts[0].insertBefore(h.canvases[0],c.parts[1]||c.parts[0].lastChild);Object.assign(c,{items:e,marks:o,width:n,height:r});for(let h of c.parts)Te(h,0,0,n,r);for(let h of Ss)for(let d of c[h].slots)d.key="";this.paint(t)}paint(t){let e=this.layers[t],i=this.kit.themeName,n=this.disabled,r=o=>typeof o=="function"?o(i):o;for(let o of Ss){let a=e[o],l=o==="clean"&&n?i+" off":i,c=t+" "+o,h=x=>{a.on=x,a.slots.forEach((_,S)=>_.canvases.forEach(T=>T.classList.toggle("is-on",S===x)))},d=a.slots.findIndex(x=>x.key===l);if(d>=0){this.kit.drop(this,c),h(d);continue}let u=1-a.on,m=a.slots[u],v=o===this.kit.styleName,y=r(e.items);m.key="";let p=y.map(x=>x.clean).filter(Boolean),f=o==="nest"?[y]:[p,...r(e.marks).map(x=>x.pieces)];o==="clean"&&(e.halo.innerHTML=`<svg width="${e.width}" height="${e.height}" aria-hidden="true">${p.filter(x=>x.shape&&x.rim&&x.tint!=="face").map(x=>Fr(x.shape,x.rim+1.5,"")).join("")}</svg>`),this.kit.job(this,c,{order:v?this.visible?0:2:3,kind:"paint",data:()=>({style:o,sets:f,theme:i,off:n,width:e.width,height:e.height,scale:yt(Math.ceil((window.devicePixelRatio||1)*this.kit.scale),2,3)}),done:x=>{x.forEach((_,S)=>nm(m.canvases[S],_)),m.key=l,h(u),clearTimeout(a.tidying),lo()&&(a.tidying=setTimeout(()=>{let _=a.slots[1-a.on];_.key="";for(let S of _.canvases)S.width=S.height=0},1e3))}})}}mark(t,e,i="nest"){let n=this.lines[i].querySelectorAll(".bird-mark")[t];return n.classList.toggle("is-on",!!e),n}repaint(){for(let t in this.layers)this.paint(t)}focusRing(t,e=6,i=this.host){this.outlined??=(()=>{let n=te("span","bird-ring");return i.prepend(n),n})(),this.outlined.innerHTML=`<svg aria-hidden="true">${Fr(t,e+5,"")}</svg>`}addNest(t,e=6,i=[es(t,e)]){this.dress("nest",[wi(t,{rim:e,seed:this.number})],this.host,this.width,this.height,i),this.focusRing(t,e)}pack(t,e,i,n,r,o,a,l){let c=this.unit,h=this.gap(.8),d=c*.55,u=[],m=(n+o)/2,v=(r+a)/2,y=Math.ceil((a-r)/d/2);for(let p=-y;p<=y;p++){let f=Math.ceil((o-n)/h/2)+1;for(let x=-f;x<=f;x++){let _=m+(x+(p&1?.5:0))*h,S=v+p*d;if(e(_,S)>-i)continue;let T=x*31+p*17+200;u.push(this.spot(t+x+","+p,_+zi(T)*c*.05,S+c*.3+zi(T+7)*c*.03,l))}}return u}huddle(t,e,i,n){if(this.kit.flock.theme.ring)return(n>25?[[-11,-8,.42],[11,-9,-.46],[0,1,.3],[-10,11,-.38],[11,10,.44]]:[[-8,-6,.42],[8,-5,-.44],[0,6,.32]]).map(([h,d,u],m)=>this.spot(t+m,e+h,i+d+this.unit*.3,{yaw:u}));let r=this.unit,o=n-r*.36,a=Math.max(1,Math.round(o/(r*.56))),l=[this.spot(t+0,e,i+r*.32)],c=1;for(let h=1;h<=a;h++){let d=o*h/a,u=Math.max(3,Math.round(re*d/this.gap(.64)));for(let m=0;m<u;m++){let v=(m+h%2*.5)/u*re-Math.PI/2;l.push(this.spot(t+c++,e+Math.cos(v)*d,i+Math.sin(v)*d+r*.32))}}return l}settle(t,e){this.spots=t,this.kit.flock.settle(this,t,e)}measure(){let t=this.host.getBoundingClientRect(),{scale:e,reported:i}=this.kit;this.nx=t.left/i+window.scrollX/e,this.ny=t.top/i+window.scrollY/e,this.shown=t.width>0&&t.height>0,this.hostWidth=t.width/i}get space(){return this.host.parentNode.clientWidth/this.kit.scale}across(t,e=this.host){let i=e.getBoundingClientRect();return[t.clientX/this.kit.scale-i.left/this.kit.reported,i.width/this.kit.reported]}move(){let t=this.nx-this.x,e=this.ny-this.y;if(this.x=this.nx,this.y=this.ny,this.fit&&this.kit.refit){let r=this.fit();r!==this.width&&(this.width=r,this.size(),this.reshape(),this.relayout=!0)}if(t||e)for(let r of this.birds)r.mode!=="fly"&&(r.x+=t,r.z+=e/Zt,r.beside&&(r.beside=[r.beside[0]+t,r.beside[1],r.beside[2]+e/Zt]));let i=this.kit.flock.view,n=260;this.visible=this.shown&&this.y+this.height>i.top-n&&this.y<i.top+i.height+n}get disabled(){return!!this.el.disabled}update(t){if(this.later>0){this.later--;return}let e=this.disabled;e!==this.off&&((this.off!==void 0||e)&&this.repaint(),this.off=e,this.host.classList.toggle("bird-off",e),this.relayout=!0);let i=this.read();if(i===this.state&&!this.relayout)return;let n=this.state;this.changed=n!==void 0&&i!==n&&!this.flockOptions,this.state=i,this.relayout=!1,this.show(i,n,n===void 0)}changeFlock(t,e=0){this.sow([]),this.flockOptions=t,this.relayout=!0,this.later=e}options(t){let e={...t,...this.flockOptions};return this.flockOptions=null,e}},co=class extends Pe{constructor(t,e){let i=e.dataset.size==="small";super(t,e,i?108:146,i?54:72),e.setAttribute("role","switch");let n=this.height,r=Ge(0,0,this.width,n,n/2);this.addNest(r,i?5:6,[es(r,i?5:6),{name:"bird-thumb",pieces:[{shape:Re(n/2,n/2,n/2-5),kind:"tile",tint:"tile"}]}]),this.moss=te("span","bird-moss",this.host),this.host.insertBefore(this.moss,e),this.pad=te("span","bird-pad",this.host),this.host.insertBefore(this.pad,e),Te(this.pad,0,0,n,n)}read(){return this.el.checked}show(t){let e=this.height,i=e/2-5,n=t?this.width-e/2:e/2;this.moss.style.opacity=t?1:0,this.lines.nest.querySelector(".bird-thumb").style.transform=this.pad.style.transform=`translateX(${t?this.width-e:0}px)`,this.mark(0,t),this.changed&&this.sow(this.pinch(n,e/2+4,i*.95,Math.round(i*1.15))),this.settle(this.huddle(t?"r":"l",n,e/2,i),this.options())}},ho=class extends Pe{constructor(t,e){let i=e.dataset.size==="small",n=i?84:92;super(t,e,n,n),this.addNest(Ge(0,0,n,n,n*.28),i?5:6)}read(){return this.el.checked}show(t){let e=this.width,i=this.kit.flock.theme.room,n=[],r=[[.17,.5],[.4,.77],[.84,.22]].map(l=>[l[0]*e,l[1]*e]),o=[],a=0;if(t)for(let l=0;l<2;l++){let[c,h]=[r[l],r[l+1]],d=Math.hypot(h[0]-c[0],h[1]-c[1]),u=Math.max(1,Math.round(d/(i*(i>28?.56:.46)))),m=this.kit.flock.theme.turn[0]>.4?{yaw:l?1.32:-1.32,pitch:l?.8:.72}:{};for(let v=l;v<=u;v++)n.push(this.spot("c"+a++,Bt(c[0],h[0],v/u),Bt(c[1],h[1],v/u)+i*.3,m));for(let v=0,y=1;v<d;v+=.86*Vi[this.kit.flock.theme.seed[0]],y=-y){let p=(c[1]-h[1])/d,f=(h[0]-c[0])/d,x=y*H(1.2,3);o.push([Bt(c[0],h[0],v/d)+p*x,Bt(c[1],h[1],v/d)+f*x+2])}}this.mark(0,t),(this.changed||!t)&&this.sow(o),this.settle(n,this.options(t?{}:{kind:Math.random()<.5&&this.lastKind!=="scatter"?"scatter":void 0}))}},uo=class s extends Pe{constructor(t,e){super(t,e,62,62),this.dress("nest",i=>[wi(this.round(i),{rim:5,seed:this.number})],this.host,62,62,i=>[es(this.round(i),5)]),this.ringNow()}round(t){return Re(31,31,He[t].ring||17.5)}ringNow(){this.focusRing(this.round(this.kit.themeName),5)}repaint(){super.repaint(),this.ringNow()}read(){return this.el.checked}show(t,e){let i=this.options();if(this.mark(0,t),t||this.sow([]),t){let n=this.kit.controls.find(a=>a!==this&&a instanceof s&&a.el.name===this.el.name&&a.el.form===this.el.form&&a.birds.length),r=n&&n.birds[0],o=this.spot("one",31,31+this.unit*.38,{yaw:this.kit.flock.theme.ring?.86:Bt(...this.kit.flock.theme.turn,.45),species:this.kit.flock.theme.one});this.changed&&this.sow(this.pinch(31,36,10,6),2.8),r&&!this.kit.flock.reduced&&this.kit.flock.fits(r,o)&&(n.birds.length=0,this.birds.push(r),r.home=this,r.spot={key:"moving"},i.quick=.45),this.settle([o],i)}else!this.kit.controls.some(n=>n!==this&&n instanceof s&&n.el.name===this.el.name&&n.el.form===this.el.form&&n.el.checked)||this.kit.flock.reduced?this.settle([],i):this.kit.flock.time&&(this.spots=[])}},fo=class extends Pe{constructor(t,e){super(t,e,Math.round(Math.max(220,e.parentNode.clientWidth/t.scale)),68),this.fluid=!0,this.size(),this.reading=te("output","bird-text",this.host),this.reading.setAttribute("aria-hidden","true"),Object.assign(this.reading.style,{top:"-58px",left:0,width:"80px",marginLeft:"-40px",textAlign:"center",fontWeight:500,fontSize:"1.25em"}),this.knob=te("span","bird-knob",this.host),this.host.insertBefore(this.knob,e),Te(this.knob,-30,4,60,60),this.basket(),this.focusRing(Ge(4,4,52,46,20),0,this.knob),this.tray(),this.drag()}basket(){this.dress("knob",t=>[Ho({x:30,y:21,seed:5,kinds:He[t].seed})],this.knob,60,60)}size(){this.host.style.width=this.fluid?"calc(100% - 24px)":this.width+"px",this.host.style.height=this.height+"px"}tray(){this.dress("branch",[as({from:[4,this.height/2+2],to:[this.width-6,this.height/2+2],thick:[4.2,2.3],bend:2.2,twigs:Math.round(this.width/90),seed:this.number})],this.host,this.width,this.height,[{name:"bird-fill",pieces:[{...Vo(4,this.height/2+2,this.width-6),only:!0,tint:"level"}]}]),this.filled=this.lines.branch.querySelector(".bird-fill")}drag(){let t=this.el,e=n=>{let[r,o]=this.across(n),a=this.height/2,l=+t.min||0,c=t.max===""?100:+t.max,h=yt((r-a)/(o-2*a),0,1),d=t.value;wo(t,l+h*(c-l)),t.value!==d&&Ye(t,"input")};this.on(t,"pointerdown",n=>{t.disabled||n.button||(n.preventDefault(),t.focus({focusVisible:!1}),t.setPointerCapture(n.pointerId),this.dragging=t.value,e(n))}),this.on(t,"pointermove",n=>{this.dragging!==void 0&&t.hasPointerCapture(n.pointerId)&&e(n)});let i=()=>{this.dragging!==void 0&&(this.dragging!==t.value&&Ye(t,"change"),this.dragging=void 0)};this.on(t,"pointerup",i),this.on(t,"pointercancel",i),t.style.touchAction="pan-y"}read(){let t=Math.round(this.hostWidth);return t&&t!==this.width&&(this.width=t,this.tray(),this.relayout=!0),this.el.value}show(t,e,i){let n=this.el,r=+n.min||0,o=n.max===""?100:+n.max,a=(t-r)/(o-r||1),l=this.height/2,c=this.goal;this.reading.textContent=t,this.goal=l+a*(this.width-2*l),(i||this.at===void 0)&&(this.at=this.goal),this.line(i?{}:{quick:1}),this.changed&&this.spill(c)}line(t){let e=this.height/2,i=8,n=this.goal-27-i,r=this.goal<=e+.5,o=r?0:Math.max(0,Math.floor(n/this.gap(.56)));this.row=Array.from({length:o},(a,l)=>this.spot("f"+l,0,e+3,{reach:44})),this.guest=r?null:this.spot("cup",0,23,{glue:!0,yaw:-Bt(...this.kit.flock.theme.turn,.7),h:3,snack:!0}),this.slide(0),this.settle(this.guest?[...this.row,this.guest]:this.row,this.options(t))}spill(t){let e=this.kit.flock,i=this.height/2,n=Math.max(t,this.goal-150)-24,r=this.goal-24;for(let a of e.bits)a.control===this&&a.seed&&a.x>r&&(a.gone=!0);if(r<=n||e.reduced)return;this.spilled=(this.spilled||0)+r-n;let o=[];for(;this.spilled>8;this.spilled-=8)o.push([H(n,r),i+3+H(-1,1)]);o.length&&(this.feeds=!0,this.meal={start:null,length:.7,total:o.length+e.bits.filter(a=>a.control===this&&a.seed&&!a.gone).length,eaten:0},e.addSeeds(this,o),this.invite(a=>!a.meal&&a.spot!==this.guest&&this.at-a.spot.x<130))}slide(t){this.at=this.kit.flock.reduced?this.goal:se(this.at,this.goal,32,t),Math.abs(this.at-this.goal)<.05?this.at=this.goal:this.kit.lively=!0;let e=this.row.length,i=this.at-27-8;this.row.forEach((n,r)=>{n.x=this.at-27-(r+.5)/e*i+zi(r)*1.5}),this.guest&&(this.guest.x=this.at+15),this.filled.style.clipPath=`inset(0 ${(this.width-(this.at>this.height/2+1?this.at-8:0)).toFixed(1)}px 0 0)`,this.reading.style.transform=this.knob.style.transform=`translateX(${this.at.toFixed(2)}px)`}update(t){super.update(t),this.at!==this.goal&&this.slide(t)}},po=class extends Pe{constructor(t,e){let i=[...e.querySelectorAll("input[type=radio]")];super(t,e,414,100),e.classList.remove("bird-native"),this.radios=i,this.width=this.fit(),this.size();let n=this.part;Object.assign(e.style,{position:"absolute",inset:0,margin:0,padding:0,border:0}),e.getAttribute("role")||e.setAttribute("role","radiogroup"),this.parts=i.map((r,o)=>{let a=r.closest("label")||te("label","",e),l=a.textContent.trim();return a.textContent="",a.className="bird-segment-part",Object.assign(a.style,{left:6+o*n+"px",width:n+"px"}),r.classList.add("bird-native"),a.appendChild(r),te("span","bird-word",a).appendChild(Object.assign(document.createElement("span"),{textContent:l})),a}),this.addNest(Ge(0,0,this.width,100,50),6,this.pill),this.pad=te("span","bird-pad",this.host),this.host.insertBefore(this.pad,e),Te(this.pad,6,0,n,100)}fit(){let t=this.radios.length;return this.part=Math.floor(yt((this.space-36||400)/t,76,+this.el.dataset.part||134)),this.part*t+12}get pill(){return[{name:"bird-mark",pieces:[{shape:Ge(9,6,this.part-6,88,44),kind:"tile",tint:"tileOn"}]}]}reshape(){let t=this.part;this.addNest(Ge(0,0,this.width,100,50),6,this.pill),Te(this.pad,6,0,t,100),this.parts.forEach((e,i)=>Object.assign(e.style,{left:6+i*t+"px",width:t+"px"}))}read(){return this.radios.findIndex(t=>t.checked)}get disabled(){return this.radios.every(t=>t.disabled)}show(t){if(this.parts.forEach((h,d)=>h.classList.toggle("is-on",d===t)),this.pad.style.opacity=t<0?0:1,this.mark(0,t>=0).style.transform=this.pad.style.transform=`translateX(${Math.max(t,0)*this.part}px)`,t<0)return this.settle([],this.options());let e=this.unit,i=6+(t+.5)*this.part,n=[],r=this.part/2-18,o=28,a=93,l=this.gap(e>28?.72:.62),c=Math.max(2,Math.round(2*r/l));for(let[h,d]of[["a",o],["b",a]])for(let u=0;u<=c;u++){let m=u/c*2-1,v=7*m*m*(h==="a"?1:-1);n.push(this.spot(t+h+u,i+m*r,d+v))}this.changed&&this.sow(Array.from({length:46},(h,d)=>{let u=(d+H(-.4,.4))/46*re;return[i+Math.cos(u)*(r+H(-4,4)),53+Math.sin(u)*H(27,35)]})),this.settle(n,this.options())}},mo=class extends Pe{constructor(t,e){super(t,e,320,64),this.width=this.fit(),this.size(),e.classList.add("bird-native-field"),this.reshape(),this.reveal=te("button","bird-reveal",this.host,"Show"),Object.assign(this.reveal,{type:"button"}),this.reveal.setAttribute("aria-label","Show password"),this.reveal.setAttribute("aria-pressed","false"),this.reveal.addEventListener("click",()=>{let n=this.open=!this.open,r=e.selectionStart,o=e.selectionEnd;e.type=n?"text":"password",this.reveal.textContent=n?"Hide":"Show",this.reveal.setAttribute("aria-pressed",n),this.host.classList.toggle("is-open",n),e.setSelectionRange(r,o),this.relayout=!0}),this.caret=te("span","bird-caret",this.host),this.selection=te("span","bird-selection",this.host),this.host.insertBefore(this.selection,e),this.ids=[],this.nextId=0,this.text="";let i=n=>yt(Math.round((this.across(n)[0]-this.left)/this.pitch),0,e.value.length);this.on(e,"pointerdown",n=>{if(n.button||e.disabled||this.open)return;n.preventDefault(),e.focus(),this.anchor=n.shiftKey?e.selectionStart:i(n);let r=i(n);e.setSelectionRange(Math.min(r,this.anchor),Math.max(r,this.anchor)),e.setPointerCapture(n.pointerId)}),this.on(e,"pointermove",n=>{if(this.anchor==null||!e.hasPointerCapture(n.pointerId))return;let r=i(n);e.setSelectionRange(Math.min(r,this.anchor),Math.max(r,this.anchor),r<this.anchor?"backward":"forward")}),this.on(e,"pointerup",()=>{this.anchor=null}),this.on(e,"dblclick",()=>e.select())}fit(){return Math.round(yt(this.space-24||320,200,320))}reshape(){this.dress("branch",[as({from:[0,50],to:[this.width-4,49],thick:[3.8,2.1],bend:1.7,twigs:4,seed:this.number})]),this.focusRing(Ge(0,0,this.width,64,20),0)}get left(){return 14}get pitch(){let t=this.kit.flock.theme.room*.92;return Math.min(t,(this.width-96)/Math.max(this.el.value.length,1))}read(){let t=this.el,e=t.selectionStart||0,i=t.selectionEnd||0,n=this.pitch,r=this.left+(t.selectionDirection==="backward"?e:i)*n;this.caretAt!==r&&(this.caretAt=r,Object.assign(this.caret.style,{left:r-1+"px",top:"18px"}));let o=document.activeElement===t&&i>e?`${e},${i},${n}`:"";return o!==this.range&&(this.range=o,Object.assign(this.selection.style,{opacity:o?.22:0,left:this.left+e*n+"px",top:"12px",width:(i-e)*n+"px"})),t.value}show(t,e){let i=this.text,n=0,r=0;for(;n<i.length&&n<t.length&&i[n]===t[n];)n++;for(;r<i.length-n&&r<t.length-n&&i[i.length-1-r]===t[t.length-1-r];)r++;let o=[];for(let c=n;c<t.length-r;c++)o.push(this.nextId++);this.ids.splice(n,i.length-n-r,...o),this.text=t;let a=this.pitch,l=this.ids.map((c,h)=>this.spot("p"+c,this.left+(h+.5)*a,50,{tuck:1}));this.off!==this.reveal.disabled&&(this.reveal.disabled=this.off),this.settle(this.open?[]:l,this.options(e===void 0||this.open?{}:{quick:.7}))}},go=class extends Pe{constructor(t,e){super(t,e,300,164),e.classList.add("bird-native-number"),Te(e,116,56,68,52),this.host.style.color="var(--bird-ink)",this.dress("nest",[wi(Re(150,82,58),{rim:6.5,floor:!1,seed:this.number}),wi(Re(24,82,20),{rim:4.5,seed:this.number+50,clean:{kind:"button"}}),wi(Re(276,82,20),{rim:4.5,seed:this.number+51,clean:{kind:"button"}})],this.host,this.width,this.height,[["is-less",24],["is-more",276]].flatMap(([n,r])=>[{name:"bird-press "+n,pieces:[{shape:Re(r,82,20),rim:4.5,cove:6,deep:1.25,drop:0}]},{name:"bird-matte "+n,pieces:[{shape:Re(r,82,20),rim:4.5,cove:6,drop:0,off:!0}]}])),this.focusRing(Re(150,82,58),8);let i=(n,r,o,a)=>{let l=te("button","bird-step "+(a>0?"is-more":"is-less"),this.host,`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${o}"/></svg>`);return l.type="button",l.tabIndex=-1,l.setAttribute("aria-label",n),Te(l,r,60,44,44),l.addEventListener("click",()=>{let c=e.value;c===""&&wo(e,e.min||0),a>0?e.stepUp():e.stepDown(),e.value!==c&&(Ye(e,"input"),Ye(e,"change"))}),l};this.less=i("One fewer",2,"M2.5 8h11",-1),this.more=i("One more",254,"M2.5 8h11M8 2.5v11",1)}get max(){return this.el.max===""?12:+this.el.max}read(){return this.el.value}show(t,e){let i=Math.min(this.max,24),n=this.el.min===""?0:+this.el.min,r=yt(Math.floor(+t||0),0,i),o=[];this.less.disabled=this.off||(+t||0)<=n,this.more.disabled=this.off||(+t||0)>=this.max;for(let a=0;a<r;a++){let l=-Math.PI/2+a/i*re;o.push(this.spot("s"+a,150+Math.cos(l)*60,82+Math.sin(l)*61))}if(this.changed){let a=yt(Math.floor(+e||0),0,i);this.sow(o.slice(a).flatMap(l=>[[l.x+5,l.y+1],[l.x-4,l.y+2],[l.x+1,l.y+4]]),2.4)}this.settle(o,this.options(e===void 0?{}:{quick:.35}))}},vo=class extends Pe{constructor(t,e){super(t,e,310,62),this.host.classList.add("is-many"),this.width=this.fit(),this.size(),this.reshape();let i=o=>yt(Math.ceil(this.across(o)[0]/this.pitch),1,5),n=o=>{+e.value!==o&&(wo(e,o),Ye(e,"input"))};this.on(e,"pointerdown",o=>{if(e.disabled||o.button)return;o.preventDefault(),e.focus({focusVisible:!1}),e.setPointerCapture(o.pointerId),this.from=e.value;let a=i(o);n(+e.value===a?a-1:a)}),this.on(e,"pointermove",o=>{this.from!==void 0&&e.hasPointerCapture(o.pointerId)&&Math.abs(o.movementX)>0&&n(i(o))});let r=()=>{this.from!==void 0&&(this.from!==e.value&&Ye(e,"change"),this.from=void 0)};this.on(e,"pointerup",r),this.on(e,"pointercancel",r)}fit(){return this.pitch=Math.floor(yt((this.space-24||360)/5,48,63)),this.pitch*5}round(t,e){return Re((t+.5)*this.pitch,31,Math.min(He[e].ring||17.5,this.pitch/2-7.5))}reshape(){let t=[0,1,2,3,4];this.dress("nest",e=>t.map(i=>wi(this.round(i,e),{rim:5,seed:this.number+i*13})),this.host,this.width,this.height,e=>t.map(i=>es(this.round(i,e),5))),this.focusRing(Ge(0,0,this.width,62,31),0)}read(){return+this.el.value}show(t,e){for(let o=0;o<5;o++)this.mark(o,o<t);let i=this.kit.flock.theme,n=i.five.map((o,a)=>this.spot("r"+a,(a+.5)*this.pitch,31+this.unit*.34,{species:o,yaw:[.5,.25,.1,-.25,-.5][a]*(i.ring?.5:1)+Math.sign([1,1,1,-1,-1][a])*i.turn[0]*.7,gray:a<t?0:1,look:a<t&&!this.off})),r=this.spots;if(this.changed&&this.sow(n.slice(e,t).flatMap(o=>this.pinch(o.x+3*Math.sign(o.yaw),39,9,5)),2.8),this.settle(n,this.options()),r&&e!==void 0)for(let o of this.birds){let a=+o.spot.key.slice(1),l=a<t&&a>=e,c=a>=t&&a<e;o.mode==="perch"&&l&&this.kit.flock.beginMeal(o,.35+.06*Math.abs(a-e)),c&&(o.move="",o.meal=0)}}},xo=class extends Pe{constructor(t,e){super(t,e,196,112),this.shape=Bo(116,112),this.addNest(this.shape),this.base=+e.dataset.count||0,this.count=te("span","bird-text",this.host),Object.assign(this.count.style,{left:"142px",top:"50%",transform:"translateY(-50%)",fontSize:"1.45em",fontWeight:500})}read(){return this.el.checked}show(t){this.count.textContent=(this.base+(t?1:0)).toLocaleString("en-US"),this.mark(0,t),this.changed&&this.sow(t?Array.from({length:130},()=>[H(6,110),H(6,106)]).filter(e=>this.shape(...e)<-9).slice(0,64):[]),this.settle(t?[...this.pack("k",this.shape,this.unit*.17,0,0,116,112).filter(e=>e.y<98),this.spot("tip",58,103)]:[],this.options())}},yo=class extends Pe{constructor(t,e){super(t,e,200,186),this.cx=100,this.cy=92,this.bath=null,this.focusRing(Ge(8,8,184,172,40),0),this.text=te("span","bird-text",this.host),Object.assign(this.text.style,{left:0,right:0,bottom:0,textAlign:"center",fontSize:"1.3em",fontWeight:500,lineHeight:1.2}),this.done=!1,this.jet=0,this.stir=0,this.level=3}read(){let t=this.el;return yt(Math.round(t.tagName==="PROGRESS"?(t.max?t.value/t.max:0)*100:+t.value||0),0,100)}show(t,e){if(this.text.textContent=t+"%",this.el.tagName!=="PROGRESS"&&this.el.setAttribute("aria-label",`${this.el.dataset.label||"Loading"}, ${t} percent`),e===void 0&&(this.level=this.levelAt(t)),t!==e&&(this.stir=1.2),t<100)this.done=!1;else if(!this.done&&e!==void 0){this.done=!0,this.burstAt=.95,this.jet=1.7,Ye(this.el,"complete");for(let o of this.birds)o.mode==="perch"&&(this.kit.flock.start(o,"shake",.75),o.moveTime=-H(0,.15))}if(this.done&&this.burstAt<=0)return this.settle([],this.options({kind:"scatter"}));let i=this.kit.flock.theme.room>28,n=[[6,-122,73],[18,-48,73],[30,172,73],[40,-100,24],[50,-8,73],...i?[]:[[58,150,30],[64,-84,73]],[70,24,36],...i?[]:[[78,-150,50],[86,62,34]]],r=[];n.forEach(([o,a,l],c)=>{if(t<o)return;let h=a*Math.PI/180,d=Math.cos(h)*l,u=Math.sin(h)*l,m=l>60,v=m?Es.height-.6:Dr(l);r.push(this.spot("b"+c,this.cx+d,this.cy+u*Zt,{h:v,ground:v,bottom:v,wet:m?"sip":"bathe",yaw:Math.atan2(-d,-u)+zi(c)*.35}))}),this.settle(r,this.options({quick:.2}))}levelAt(t){return t>0?Dr(Es.inner*Bt(.16,1,Math.pow(t/100,.72)))+.4:2.6}ring(t,e,i){let n=this.bath.rings[this.bath.next++%8];n[0]=t,n[1]=e,n[2]=0,n[3]=i}update(t){super.update(t);let e=this.kit.flock,i=e.reduced;if(this.done&&this.burstAt>0&&(this.burstAt-=t,this.burstAt<=0&&(this.relayout=!0)),!this.kit.stage)return;let n=this.bath??=this.kit.stage.addBath(),r=this.levelAt(this.state),o=this.level;if(n.x=this.x+this.cx,n.y=this.y+this.cy,n.shown=this.visible,!this.visible)return;this.level=i?r:se(this.level,r,r<this.level?2.2:5,t),Math.abs(this.level-r)<.02&&(this.level=r),n.level=this.level,this.stir-=t;let a=!i&&(this.stir>0||this.jet>0)?1:0;n.lively=se(n.lively,a,a?4:1.1,t),n.lively<.01&&!a&&(n.lively=0),n.spring=n.lively*(this.state>0?1:0);let l=n.x,c=n.y/Zt,h=!1;for(let d of n.rings)d[2]<3&&(d[2]+=t,h=!0);if(i){e.changed||=o!==this.level;return}for(let d of this.spots||[])d.wet==="bathe"&&(d.h=d.ground=Math.max(d.bottom,this.level-5.5));for(let d of this.birds)if(d.mode==="perch"&&d.spot){let u=d.spot.wet==="bathe",m=d.x-l,v=d.z-c,y=d.move==="bathe"&&d.moveTime>.25&&d.moveTime<d.moveLength-.2||d.move==="shake"&&d.moveTime>0;if(d.wasFlying&&(d.wasFlying=!1,u&&(this.ring(m,v,.9),e.splash(d.x,this.level,d.z,7,75))),d.dabble=(d.dabble||0)-t,d.dabble>0)continue;if(y)d.dabble=.09,e.splash(d.x+H(-6,6),d.y+(u?8:14),d.z+H(-5,5),3,105),u&&Math.random()<.4&&this.ring(m,v,.7);else if(d.move==="sip"&&d.moveTime>d.moveLength*.18&&d.moveTime<d.moveLength*.3){d.dabble=.5;let p=1-13/Math.hypot(m,v);this.ring(m*p,v*p,.5)}}else d.mode==="fly"&&(d.wasFlying=!0);if(this.jet>0){this.jet-=t;let d=Math.min(1,this.jet*1.6);for(let u=this.jet>0?Math.floor(t*420+Math.random()):0;u>0;u--){let m=H(0,re),v=H(2,26)*(Math.random()<.35?2:1);e.bits.length<Mn&&e.bits.push({x:l+H(-1.5,1.5),y:this.level+1,z:c,vx:Math.cos(m)*v,vz:Math.sin(m)*v,vy:H(290,400)*d,size:H(1.5,3.4),kind:Ai.drop,angle:0,alpha:1,stretch:1,age:0,floor:this.level,onLand:y=>{Math.random()<.1&&this.bath&&this.ring(y.x-l,y.z-c,.45)}})}}(n.lively>0||h||o!==this.level)&&(n.time+=t,this.kit.lively=e.changed=!0)}},_o=class extends Pe{constructor(t,e){super(t,e,380,92),this.width=this.fit(),this.size(),e.type="button",this.title=e.dataset.label||"music",this.duration=0,this.level=[],this.speed=[],this.icon=te("span","bird-play",this.host),Te(this.icon,8,24,44,44),this.clock=te("span","bird-text bird-clock",this.host,"<span>0:00</span><small>0:00</small>"),this.track=te("span","",this.host,'<svg class="bird-wire" aria-hidden="true"><path class="is-shade"/><path/><path class="is-played" pathLength="100"/><path class="is-shine"/><circle r="4.2"/></svg>'),[this.shadeLine,this.wire,this.played,this.shineLine,this.bead]=this.track.querySelectorAll("path,circle"),this.host.insertBefore(this.track,e),this.seek=te("input","bird-native bird-seek",this.host),Object.assign(this.seek,{type:"range",min:0,max:1,step:1,value:0}),this.seek.setAttribute("aria-label","Position in "+this.title),this.reshape(),this.on(e,"click",()=>this.playing?this.pause():this.play());let i=this.seek,n=r=>{let[o,a]=this.across(r,i);this.jump(yt((o-8)/(a-16),0,1)*this.duration)};i.addEventListener("pointerdown",r=>{r.button||!this.duration||(r.preventDefault(),i.focus({focusVisible:!1}),i.setPointerCapture(r.pointerId),this.dragging=!0,n(r))}),i.addEventListener("pointermove",r=>{this.dragging&&n(r)});for(let r of["pointerup","pointercancel"])i.addEventListener(r,()=>{this.dragging=!1});i.addEventListener("input",r=>{r.stopPropagation(),this.jump(+i.value)}),i.addEventListener("change",r=>r.stopPropagation()),i.addEventListener("keydown",r=>{let o={ArrowLeft:-5,ArrowDown:-5,ArrowRight:5,ArrowUp:5,PageUp:15,PageDown:-15}[r.key];o&&(r.preventDefault(),this.jump(this.now+o))})}fit(){return Math.round(yt(this.space-24||344,240,344))}retire(){this.audio?.pause(),this.songAddress&&URL.revokeObjectURL(this.songAddress),super.retire()}reshape(){let t=this.width-56;this.dress("nest",[wi(Re(30,46,23),{rim:5,seed:this.number,clean:{kind:"button"}}),as({from:[t,78],to:[t+3,32],thick:[2.5,1.5],bend:1.2,twigs:2,seed:this.number,haze:!1,clean:{shape:Re(t+2,54,6),kind:"tile",tint:"tile"}})],this.host,this.width,this.height,[{name:"bird-press",pieces:[{shape:Re(30,46,23),rim:5,cove:7,deep:1.25,drop:0}]},{name:"bird-mark",pieces:[{shape:Re(30,46,23),rim:5,cove:7,drop:0,tint:"on"}]}]),this.focusRing(Re(30,46,23),5),Te(this.seek,66,14,this.width-128,70),this.relayout=!0}read(){return this.playing?1:0}get now(){return this.goal??(this.audio?this.audio.currentTime:0)}async load(){return this.loading?this.loading:this.loading=(async()=>{let t=this.el.dataset.src;if(!t)return;let e=this.audio=new Audio;if(e.preload="metadata",t.startsWith("data:"))try{t=this.songAddress=URL.createObjectURL(await(await fetch(t)).blob())}catch{}(/^(data|blob):/.test(this.el.dataset.src)||new URL(t,location.href).protocol!=="file:")&&this.hear(t);let i=()=>{isFinite(e.duration)&&e.duration>0&&(this.duration=e.duration,this.seek.max=Math.round(e.duration),this.shownTime="")};e.addEventListener("loadedmetadata",i),e.addEventListener("durationchange",i),e.addEventListener("seeked",()=>{this.goal=void 0}),e.addEventListener("ended",()=>{this.playing=!1,Ye(this.el,"ended",{time:this.duration}),e.currentTime=0}),e.addEventListener("error",()=>console.warn("Bird UI: the song in data-src could not be loaded.")),e.src=t})()}async hear(t){try{let e=await(await fetch(t)).arrayBuffer();await new Promise(a=>setTimeout(a,600));let i=window.OfflineAudioContext||window.webkitOfflineAudioContext,n=await new i(1,1,Rs.sample).decodeAudioData(e),r=n.getChannelData(0).slice(),o=n.numberOfChannels>1?n.getChannelData(1):null;if(o)for(let a=0;a<r.length&&!this.retired;a++)r[a]=(r[a]+o[a])/2,a%2e5===199999&&await new Promise(l=>setTimeout(l));if(this.retired)return;this.kit.job(this,"song",{order:2,kind:"song",data:()=>({samples:r}),done:a=>{this.heard=a,this.range=null}})}catch{}}async play(){if(this.playing=!0,Ye(this.el,"play",{time:this.now}),await this.load(),!this.audio||!this.playing){this.playing=!!this.audio&&this.playing;return}try{await this.audio.play()}catch(t){t.name!=="AbortError"&&(this.playing=!1,Ye(this.el,"pause",{time:this.now}))}}pause(){this.playing=!1,this.audio?.pause(),Ye(this.el,"pause",{time:this.now})}jump(t){if(!this.duration||!this.audio)return;let e=yt(t,0,this.duration-.05);this.goal=e,this.audio.currentTime=e,this.seek.value=Math.round(e),Ye(this.el,"seek",{time:e})}show(t){this.icon.innerHTML=t?'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"><path d="M6.2 5v10M13.8 5v10"/></svg>':'<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M5 3.6v12.8a1 1 0 0 0 1.5.86l10.6-6.4a1 1 0 0 0 0-1.72L6.5 2.74A1 1 0 0 0 5 3.6z"/></svg>',this.mark(0,t),this.el.setAttribute("aria-pressed",!!t),this.el.setAttribute("aria-label",(t?"Pause ":"Play ")+this.title);let e=this.unit>28?10:0,i=76+e,n=this.width-72-e*.4,r=Math.max(4,Math.round((n-i)/this.gap(.62)));this.x0=i,this.x1=n,this.settle(Array.from({length:r+1},(o,a)=>this.spot("w"+a,Bt(i,n,a/r),60,{glue:!0,h:this.level[a]||0})),this.options())}listen(t){let e=this.heard,i=Rs.bands,n=e?e.length/i:0;if(!n)return Array.from({length:t},(l,c)=>.35+.35*Math.sin(this.kit.flock.time*(2+c*.13)+c*1.7));let r=(l,c)=>{let h=c/t*i,d=(c+1)/t*i,u=0,m=0;for(let v=Math.floor(h);v<d;v++){let y=Math.min(v+1,d)-Math.max(v,h);u+=e[l*i+v]*y,m+=y}return u/m/255};this.range?.length!==t&&(this.range=Array.from({length:t},(l,c)=>{let h=[];for(let d=0;d<n;d+=5)h.push(r(d,c));return h.sort((d,u)=>d-u),[h[Math.floor(h.length*.12)],h[Math.floor(h.length*.97)]]}));let o=yt(this.now*Rs.rate,0,n-1.001),a=Math.floor(o);return this.range.map(([l,c],h)=>{let d=Bt(r(a,h),r(a+1,h),o-a);return yt((d-l)/Math.max(c-l,.12),0,1)*Bt(.45,1,Math.min(1,d*2.2))})}update(t){super.update(t),this.visible&&this.kit.drawn&&!this.loading&&this.load();let e=this.spots;if(!e)return;let i=this.kit.flock.reduced,n=this.now,r=x=>Math.floor(x/60)+":"+String(Math.floor(x%60)).padStart(2,"0"),o=r(n)+"|"+r(this.duration);if(o!==this.shownTime){this.shownTime=o;let[x,_]=o.split("|");this.clock.firstChild.textContent=x,this.clock.lastChild.textContent=_,this.dragging||(this.seek.value=Math.round(n)),this.seek.setAttribute("aria-valuetext",`${x} of ${_}`)}let a=e.length,l=this.playing&&this.visible?this.listen(a):null,c=this.shownStyle!==this.kit.styleName;this.shownStyle=this.kit.styleName;for(let x=0;x<a;x++){let _=x/(a-1),S=this.kit.styleName==="clean"?8.9:-3.5*Math.sin(_*Math.PI),T=l?(l[Math.max(x-1,0)]+2*l[x]+l[Math.min(x+1,a-1)])/4:0,I=S+(l?T*30-4:0),P=this.level[x]??I,G=S;if(!i){let b=I>P?15:9,C=P-I,J=((this.speed[x]||=0)+b*C)*t,dt=Math.exp(-b*t);G=I+(C+J)*dt,this.speed[x]=(this.speed[x]-b*J)*dt,Math.abs(G-I)<.05&&!l&&(G=I,this.speed[x]=0)}G!==P&&(c=!0),this.level[x]=G,e[x].h=G,e[x].ground=Math.max(S,0)}let h=this.duration?n/this.duration:0;if((c||l)&&(this.kit.lively=!0),!c&&h===this.shownShare&&this.drawnWidth===this.width)return;this.shownShare=h,this.drawnWidth=this.width;let d=[[this.x0-19,54],...e.map(x=>[x.x,x.y-x.h*ke+1]),[this.x1+18,54]],u=`M${d[0]}`;for(let x=0;x<d.length-1;x++){let _=d[Math.max(x-1,0)],S=d[x],T=d[x+1],I=d[Math.min(x+2,d.length-1)];u+=`C${(S[0]+(T[0]-_[0])/6).toFixed(1)},${(S[1]+(T[1]-_[1])/6).toFixed(1)} ${(T[0]-(I[0]-S[0])/6).toFixed(1)},${(T[1]-(I[1]-S[1])/6).toFixed(1)} ${T[0].toFixed(1)},${T[1].toFixed(1)}`}let m=Bt(d[0][0],d[d.length-1][0],h),v=0;for(;v<d.length-2&&d[v+1][0]<m;)v++;let y=d[v],p=d[v+1],f=yt((m-y[0])/(p[0]-y[0]),0,1);this.wire.setAttribute("d",u),this.played.setAttribute("d",u),this.kit.styleName==="clean"&&(this.shadeLine.setAttribute("d",u),this.shineLine.setAttribute("d",u)),this.played.setAttribute("stroke-dasharray",`${(h*100).toFixed(2)} 200`),this.bead.setAttribute("cx",m.toFixed(1)),this.bead.setAttribute("cy",Bt(y[1],p[1],f*f*(3-2*f)).toFixed(1))}},Sr=class extends Pe{makeFace(t,e,i,n,r){this.cast=te("span","bird-cast",this.host),this.host.insertBefore(this.cast,this.el),Te(this.cast,e,i,n,r),this.face=te("span","bird-face "+t,this.host),this.words=te("span","bird-face-words",this.face),this.face.setAttribute("aria-hidden","true"),this.host.insertBefore(this.face,this.el),this.fx=e,this.fy=i,this.fw=n,this.fh=r,Te(this.face,e,i,n,r),this.pose={x:0,h:0,tilt:0,alpha:1},this.phase="home",this.clock=0}lifted(t){t!==this.up&&(this.up=t,t?this.kit.sky.appendChild(this.face):(this.host.insertBefore(this.face,this.el),Te(this.face,this.fx,this.fy,this.fw,this.fh)))}hold(t,e){let i=this.pose,n=i.tilt,r=this.fw/2,o=this.fh/2;for(let a of this.spots||[]){let l=t[a.key];if(!l)continue;let c=l[0]-r,h=l[1]-o;a.x=this.fx+r+i.x+c*Math.cos(n)-h*Math.sin(n),a.y=this.fy+o+h*Math.cos(n),a.h=i.h-c*Math.sin(n)/ke,a.fly=e,e&&(a.yaw=this.heading||0,this.kit.lively=!0)}}drawFace(){let t=this.pose,e=`translate(${t.x.toFixed(2)}px,${(-t.h*ke).toFixed(2)}px) rotate(${t.tilt.toFixed(4)}rad) scale(${(1+t.h*4e-4).toFixed(4)})`,i=e+t.alpha;this.up&&(this.face.style.left=this.x+this.fx-this.kit.flock.view.left+"px",this.face.style.top=this.y+this.fy-this.kit.flock.view.top+"px"),i!==this.drawn&&(this.drawn=i,this.face.style.transform=t.h||t.x||t.tilt?e:"none",this.face.style.opacity=t.alpha,this.cast.style.transform=`translate(${(t.x+t.h*.4).toFixed(1)}px,${(t.h*.1*Zt).toFixed(1)}px)`,this.cast.style.opacity=yt(t.h/14,0,1)*yt(1-t.h/520,0,1)*t.alpha)}get outOfSight(){return(Math.max(0,this.y-this.kit.flock.view.top)+this.height+90)/ke}},Mo=class extends Sr{constructor(t,e){let i=e.textContent.trim(),n=+e.dataset.width||256;super(t,e,n,76),e.type="button";let r=Ge(0,0,n,60,30);this.trace=te("span","bird-trace",this.host),Te(this.trace,0,8,n,60),this.makeFace("bird-hold-face",0,8,n,60),this.dress("face",[wi(r,{rim:6,seed:this.number,clean:{kind:"button"}})],this.face,n,60,[{name:"bird-press",pieces:[{shape:r,rim:6,deep:1.15,drop:0}]},es(r,6,{tint:"danger"})]),this.charge=this.lines.face.querySelector(".bird-mark"),this.focusRing(Ge(0,8,n,60,30)),this.words.textContent=i,this.held=!1,this.progress=0,this.el.setAttribute("aria-description","Press and hold until the birds have filled the button");let o=()=>{!e.disabled&&this.phase==="home"&&(this.held=!0)},a=()=>{this.held=!1};this.on(e,"pointerdown",l=>{if(!l.button){try{e.setPointerCapture(l.pointerId)}catch{}o()}});for(let l of["pointerup","pointercancel","blur","lostpointercapture"])this.on(e,l,a);this.on(e,"keydown",l=>{(l.key===" "||l.key==="Enter")&&!l.repeat&&o(),(l.key===" "||l.key==="Enter")&&l.preventDefault()}),this.on(e,"keyup",a),this.on(e,"contextmenu",l=>l.preventDefault())}read(){return this.phase==="home"?Math.round(this.progress*40):this.phase==="gone"?0:40}show(t,e){let i=Math.floor((this.fw-52)/this.gap(.6)),n=[];this.grips={};for(let r=0;r<=i;r++)for(let o of[0,1]){let a=(r+o*.5)/(i+.5);if(a*39+1>t)continue;let l="b"+o+r,c=[26+a*(this.fw-52),o?this.fh+4:-2];this.grips[l]=c,n.push(this.spot(l,0,0,{glue:!0}))}this.spots=n,this.hold(this.grips,this.pose.h>3),this.settle(n,this.options(this.phase==="home"?{quick:1}:{}))}update(t){super.update(t);let e=this.pose,i=this.kit.flock.reduced;this.clock+=t;let n=o=>{this.phase=o,this.clock=0,this.trace.style.opacity=o==="home"||o==="grab"?0:1};if(this.phase==="home")this.progress=yt(this.progress+(this.held?t/1.4:-t/.4),0,1),this.progress>=1&&(this.held=!1,n("grab"),Ye(this.el,"confirm",{value:this.el.value}),this.el.setAttribute("aria-busy","true"));else if(this.phase==="grab")this.clock>(i?.1:.42)&&(n("leave"),this.way=Math.random()<.5?-1:1,this.top=this.outOfSight,this.heading=this.way*1.2,i||this.lifted(!0));else if(this.phase==="leave"){let o=yt(.95+this.top/1800,1,1.6),a=yt(this.clock/o,0,1);i?e.alpha=1-a:(e.h=this.top*Math.pow(a,2.1),e.x=this.way*190*Math.pow(a,2),e.tilt=this.way*.1*Math.sin(a*5)*(1-a*.4)),a>=1&&(n("away"),this.progress=0)}else if(this.phase==="away")this.clock>1.1&&(n("back"),this.way=-this.way,this.heading=-this.way*.9,this.top=this.outOfSight);else if(this.phase==="back"){let o=yt(.95+this.top/1900,1,1.6),a=yt(this.clock/o,0,1),l=Math.pow(1-a,2.2);i?e.alpha=a:(e.h=this.top*l,e.x=this.way*170*Math.pow(1-a,2.4),e.tilt=this.way*.07*Math.sin((1-a)*6)*(1-a)),a>=1&&(e.h=e.x=e.tilt=0,e.alpha=1,this.lifted(!1),n("home"),this.el.removeAttribute("aria-busy"))}let r=this.phase==="home"?this.progress:this.phase==="back"?0:1;if(r!==this.charged&&(this.charged=r,this.charge.style.clipPath=`inset(-3px ${((1-r)*100).toFixed(1)}% -3px -3px round 30px)`,this.charge.style.opacity=r?1:0,this.lines.face.classList.toggle("is-pressed",r>0)),this.spots){let o=this.phase==="home"||this.phase==="grab";this.hold(this.grips,e.h>3),o&&(this.kit.lively=this.kit.lively||this.held)}this.drawFace()}},bo=class extends Sr{constructor(t,e){super(t,e,380,128),this.width=this.fit(),this.size(),e.type="button",e.classList.add("bird-native-card"),this.notes=[...e.querySelectorAll("[data-note]")],this.notes.length||(this.notes=[e.cloneNode(!0)]),this.index=0,this.makeFace("bird-card-face",10,30,this.width-20,92),this.reshape(),this.write(),this.on(e,"pointerdown",n=>{if(n.button||e.disabled||this.phase!=="home")return;let r=n.clientX/t.scale;this.grab={x:r,id:n.pointerId,speed:0,last:r,at:n.timeStamp},e.setPointerCapture(n.pointerId)}),this.on(e,"pointermove",n=>{let r=this.grab;if(!r||r.id!==n.pointerId)return;let o=n.clientX/t.scale,a=Math.max(n.timeStamp-r.at,1);r.speed=Bt(r.speed,(o-r.last)/a,.4),r.last=o,r.at=n.timeStamp,this.pull=o-r.x,Math.abs(this.pull)>5&&(this.swiped=!0)});let i=n=>{let r=this.grab;r&&(this.grab=null,n.type==="pointerup"&&(Math.abs(this.pull)>90||Math.abs(r.speed)>.55&&Math.abs(this.pull)>18)?this.dismiss(Math.sign(this.pull)):n.type!=="pointerup"&&(this.swiped=!1),this.pull=0)};this.on(e,"pointerup",i),this.on(e,"pointercancel",i),this.on(e,"click",()=>{if(this.swiped){this.swiped=!1;return}this.dismiss(Math.random()<.5?-1:1)}),this.on(e,"keydown",n=>{let r={ArrowLeft:-1,ArrowRight:1,Delete:1,Backspace:-1}[n.key];r&&(n.preventDefault(),this.dismiss(r))}),this.pull=0}fit(){return Math.round(yt(this.space-24||344,240,344))}reshape(){this.fw=this.width-20,Te(this.face,this.fx,this.fy,this.fw,this.fh),Te(this.cast,this.fx,this.fy,this.fw,this.fh),this.dress("face",[as({from:[-13,-3],to:[this.fw+13,-4],thick:[3.7,2.2],bend:1.6,twigs:4,seed:this.number,ties:[.16,.84],clean:{shape:Ge(4,0,this.fw-8,this.fh-5,13),rim:5,cove:5,tint:"face"}})],this.face,this.fw,this.fh),this.focusRing(Ge(0,4,this.width,122,22),0)}write(){let t=this.notes[this.index%this.notes.length];this.words.innerHTML=t.innerHTML,this.el.setAttribute("aria-label","Dismiss notification. "+t.textContent.replace(/\s+/g," ").trim())}dismiss(t){this.phase!=="home"||this.el.disabled||(this.phase="leave",this.clock=0,this.way=t,this.startX=this.pose.x,this.startH=this.pose.h,this.heading=t*1.35,Ye(this.el,"dismiss",{direction:t<0?"left":"right",index:this.index%this.notes.length}))}read(){return 1}show(){let t=Math.max(4,Math.round((this.fw-20)/this.gap(1.5))),e=[];this.grips={};for(let i=0;i<t;i++){let n=10+(i+.5+zi(i)*.22)/t*(this.fw-20);this.grips["n"+i]=[n,-3],e.push(this.spot("n"+i,0,0,{glue:!0}))}this.rest=e.map(i=>i.yaw),this.spots=e,this.hold(this.grips,this.pose.h>3),this.settle(e,this.options())}update(t){super.update(t);let e=this.pose,{view:i,reduced:n}=this.kit.flock;this.clock+=t;let r=(this.way>0?i.width-(this.x-i.left):this.x-i.left+this.width)+80;if(this.phase==="home")n||(e.x=this.grab?this.pull:se(e.x,0,16,t),e.h=this.grab?se(e.h,Math.min(Math.abs(this.pull)*.32,34),18,t):se(e.h,0,16,t),e.tilt=se(e.tilt,this.grab?yt(this.pull*6e-4,-.07,.07):0,16,t),Math.abs(e.x)+e.h<.15&&(e.x=e.h=e.tilt=0),e.h>3&&(this.heading=e.x>0?1.2:-1.2)),this.lifted(e.h>0);else if(this.phase==="leave"){this.lifted(!0);let o=yt(.65+r/1700,.8,1.6),a=yt(this.clock/o,0,1);n?e.alpha=1-a:(e.x=this.startX+this.way*r*(.18*a+.82*Math.pow(a,2.2)),e.h=this.startH+130*Oe(0,.8,a)+60*a*a,e.tilt=this.way*(.07*(1-a)+.05*Math.sin(a*6))),a>=1&&(this.phase="away",this.clock=0)}else if(this.phase==="away")this.clock>.45&&(this.index++,this.write(),Ye(this.el,"arrive",{index:this.index%this.notes.length}),this.phase="back",this.clock=0,this.way=-this.way,this.heading=-this.way*1.25);else if(this.phase==="back"){let o=yt(.75+r/1600,.9,1.7),a=yt(this.clock/o,0,1);n?(e.x=e.h=e.tilt=0,e.alpha=a):(e.x=this.way*r*Math.pow(1-a,2.3),e.h=170*Math.pow(1-a,1.5)*(1-.3*Math.sin(a*Math.PI)),e.tilt=this.way*.05*Math.sin((1-a)*7)*(1-a)),a>=1&&(e.x=e.h=e.tilt=0,e.alpha=1,this.phase="home")}this.spots&&(this.hold(this.grips,e.h>3),e.h<=3&&this.spots.forEach((o,a)=>{o.yaw=this.rest[a]})),this.drawFace()}},Er=class extends Pe{constructor(t,e){let i=[...e.querySelectorAll("input[type=radio]")];super(t,e,640,116),this.host.classList.add("is-many"),e.classList.remove("bird-native"),this.radios=i,Object.assign(e.style,{position:"absolute",inset:0,margin:0,padding:0,border:0}),e.getAttribute("role")||e.setAttribute("role","radiogroup"),this.width=this.fit(),this.size(),this.moss=te("span","bird-moss is-round",this.host),this.host.insertBefore(this.moss,e),this.parts=i.map(n=>{let r=n.closest("label"),o=r.textContent.trim();return r.textContent="",r.className="bird-flock-part",n.classList.add("bird-native"),r.appendChild(n),te("span","bird-flock-name",r).textContent=o,ss(n.value)===t.themeName&&(n.checked=!0),r}),this.reshape(),this.on(e,"change",n=>{n.target.name&&i.includes(n.target)&&t.theme(n.target.value)})}fit(){let t=this.radios.length,e=this.space-24||640;return this.across=yt(Math.floor(e/96),2,t),this.across<t&&(this.across=Math.ceil(t/Math.ceil(t/this.across))),this.part=Math.floor(yt(e/this.across,84,122)),this.height=Math.ceil(t/this.across)*130-16,this.part*this.across}corner(t){return[(t%this.across+.5)*this.part,38+Math.floor(t/this.across)*130]}reshape(){this.size(),this.dress("nest",this.radios.map((t,e)=>wi(Re(...this.corner(e),31),{rim:5.5,seed:this.number*3+e})),this.host,this.width,this.height,this.radios.map((t,e)=>es(Re(...this.corner(e),31),5.5))),this.parts.forEach((t,e)=>{let[i,n]=this.corner(e);Te(t,i-this.part/2,n-38,this.part,114)})}read(){return this.radios.findIndex(t=>t.checked)}get disabled(){return this.radios.every(t=>t.disabled)}show(t,e){this.parts.forEach((o,a)=>{o.classList.toggle("is-on",a===t),this.mark(a,a===t)});let i=!1,n=[],r={1:[[0,0]],2:[[-9,-7],[9,5]],3:[[-11,-7],[11,-6],[0,6]],4:[[0,-13],[-13,-2],[13,-1],[0,9]]};if(this.radios.forEach((o,a)=>{let l=He[ss(o.value)],[c,h]=this.corner(a);l.sample.forEach((d,u)=>{let[m,v]=r[l.sample.length][u],y=zi(a*7+u);n.push(this.spot(a+"."+u,c+m,h+v+l.room*.36,{species:d,yaw:(u%2?-1:1)*(l.ring?.95:Bt(...l.turn,.35+.35*Math.abs(y)))}))})}),t>=0){let[o,a]=this.corner(t);Te(this.moss,o-31,a-31,62,62),this.moss.style.opacity=1,e!==void 0&&e!==t&&(this.sow(this.pinch(o,a+6,19,16)),i=!0)}this.settle(n,this.flockOptions?(this.flockOptions=null,{}):{}),i&&this.invite(o=>o.spot.key.startsWith(t+"."))}},Tr=class extends Pe{constructor(t,e){let i=[...e.querySelectorAll("input[type=radio]")].slice(0,2);super(t,e,256,54),this.radios=i,e.classList.remove("bird-native"),Object.assign(e.style,{position:"absolute",inset:0,margin:0,padding:0,border:0}),e.getAttribute("role")||e.setAttribute("role","radiogroup"),this.addNest(Ge(74,0,108,54,27),5,[{name:"bird-thumb",pieces:[{shape:Re(101,27,22),kind:"tile",tint:"tileOn"}]}]),this.pad=te("span","bird-pad",this.host),this.host.insertBefore(this.pad,e),Te(this.pad,74,0,54,54),this.parts=i.map((n,r)=>{let o=n.closest("label"),a=o.textContent.trim();return o.textContent="",o.className="bird-style-part"+(r?" is-second":""),Te(o,r*128,0,128,54),n.classList.add("bird-native"),o.appendChild(n),te("span","bird-flock-name",o).textContent=a,ns(n.value)===t.styleName&&(n.checked=!0),o}),this.on(e,"change",n=>{i.includes(n.target)&&t.style(n.target.value)})}read(){return this.radios.findIndex(t=>t.checked)}get disabled(){return this.radios.every(t=>t.disabled)}show(t){this.parts.forEach((n,r)=>n.classList.toggle("is-on",r===t));let e=t>0?54:0,i=101+e;this.lines.nest.querySelector(".bird-thumb").style.transform=this.pad.style.transform=`translateX(${e}px)`,this.changed&&this.sow(this.pinch(i,31,19,22)),this.settle(this.huddle(t>0?"r":"l",i,27,22),this.options())}},ts={toggle:co,check:ho,radio:uo,slider:fo,segment:po,password:mo,stepper:go,rating:vo,like:xo,loading:yo,music:_o,hold:Mo,card:bo,flocks:Er,styles:Tr},sm={checkbox:"check",radio:"radio",range:"slider",password:"password",number:"stepper",progress:"loading",button:"hold",submit:"hold"},Uc={version:"2.0",controls:[],jobs:[],flock:null,stage:null,themeName:"songbirds",themes:Object.keys(He),styleName:"nest",styles:Ss,quality:3,scale:1,reported:1,thrift:1,lively:!1,start(s={}){let{theme:t="songbirds",style:e="nest",shy:i=!0,size:n="auto",root:r=document}=s;if(this.flock)s.theme!==void 0&&this.theme(t),s.style!==void 0&&this.style(e),s.shy!==void 0&&this.shy(i),s.size!==void 0&&this.size(n);else{this.addSheet(),this.hire();let o=this.flock=new bn,{signal:a}=this.life=new AbortController;o.shy=!!i,o.watch(a),this.sky=te("div","bird-sky",document.body),this.sky.setAttribute("aria-hidden","true"),this.calm=matchMedia("(prefers-reduced-motion: reduce)"),this.system=matchMedia("(prefers-color-scheme: dark)"),this.system.addEventListener("change",()=>{this.wanted==="auto"&&this.theme("auto")},{signal:a}),this.narrow=matchMedia("(max-width: 480px)"),this.narrow.addEventListener("change",()=>this.size(this.wantedSize),{signal:a});let l=()=>{this.lastTouch=this.flock.time};addEventListener("pointermove",h=>{let d=this.flock.pointer;d.cx=h.clientX,d.cy=h.clientY,d.moved=this.flock.time,l()},{passive:!0,signal:a}),addEventListener("keydown",l,{signal:a}),document.addEventListener("pointerleave",()=>{this.flock.pointer.moved=-9},{signal:a}),this.wanted=t,this.styleName=document.documentElement.dataset.birdStyle=ns(e),this.dressPage(this.resolve(t)),this.size(n);let c=()=>{this.dirty=this.refit=!0};addEventListener("resize",c,{signal:a}),this.observer=new ResizeObserver(c),this.observer.observe(document.body),this.dirty=!0,this.last=this.lastDraw=this.lastStep=performance.now(),this.lastTouch=0,this.count=0,this.starting=!0,this.next=requestAnimationFrame(h=>this.frame(h)),setTimeout(()=>{if(this.flock===o){this.starting=!1;try{this.stage=new wr(this.flock)}catch{console.warn("Bird UI: no WebGL here, the controls work without birds."),document.documentElement.classList.add("bird-none");return}this.dirty=!0,this.stage.build()}})}return this.refresh(r),this},stop(){if(!this.flock)return this;this.life.abort(),this.observer.disconnect(),cancelAnimationFrame(this.next),clearTimeout(this.swapping);for(let t of[...this.controls])t.retire();this.stage?.dispose(),this.sky.remove(),this.dropSheet(),this.dismissHelpers();let s=document.documentElement;for(let t of[...s.style])t.startsWith("--bird-")&&s.style.removeProperty(t);for(let t of["birdTheme","birdStyle","birdSwap"])delete s.dataset[t];return s.classList.remove("bird-none"),Object.assign(this,{controls:[],jobs:[],flock:null,stage:null,drawn:!1,quality:3,scale:1,reported:1,thrift:1,lively:!1,judged:0}),this},addSheet(){try{this.sheet=new CSSStyleSheet,this.sheet.replaceSync(Ir),document.adoptedStyleSheets=[...document.adoptedStyleSheets,this.sheet]}catch{this.sheet=document.head.appendChild(Object.assign(document.createElement("style"),{textContent:Ir}))}},dropSheet(){this.sheet instanceof CSSStyleSheet?document.adoptedStyleSheets=document.adoptedStyleSheets.filter(s=>s!==this.sheet):this.sheet.remove()},shy(s){return s===void 0?!!this.flock?.shy:(this.flock&&(this.flock.shy=!!s),this)},size(s){if(s===void 0)return this.scale;if(!this.flock)return this;this.wantedSize=s;let t=s==="auto"?this.narrow.matches?.82:1:yt(+s||1,.6,1.5);if(CSS.supports("zoom","0.5")||(t=1),t===this.scale)return this;this.scale=t;let e=document.documentElement.style;for(let[n,r]of[["size",t],["least-text",t<1?16/t+"px":""],["least-touch",t<1?44/t+"px":""]])e.setProperty("--bird-"+n,r);let i=te("span","bird-ui",document.body);return i.style.cssText="position:absolute;width:100px;height:1px;margin:0",this.reported=i.getBoundingClientRect().width/100,i.remove(),this.dirty=this.refit=this.flock.changed=!0,this},refresh(s=document){let t=[...s.querySelectorAll("[data-birds]")];s.matches?.("[data-birds]")&&t.push(s);for(let e of t){if(this.controls.some(n=>n.el===e))continue;let i=e.dataset.birds||sm[e.type||e.tagName.toLowerCase()]||"check";ts[i]&&this.controls.push(new ts[i](this,e))}return this.dirty=!0,this},resolve(s){return s==="auto"?this.system.matches?"crows":"songbirds":ss(s)},dressPage(s){let t=document.documentElement;this.themeName=s,this.flock.theme=He[s],this.flock.bag=[],t.dataset.birdTheme=s;let e=He[s],i={asleep:"",glow:"",...e.css,rail:e.clean.glaze,"rail-on":e.clean.level||e.clean["on-pool"],clay:e.clean.clay,...this.styleName==="clean"?e.clean:{}};for(let n in i)t.style.setProperty("--bird-"+n,i[n])},style(s){if(s===void 0)return this.styleName;if(s=ns(s),s===this.styleName)return this;this.styleName=s;let t=document.documentElement;t.dataset.birdStyle=s,t.dataset.birdSwap="",clearTimeout(this.swapping),this.swapping=setTimeout(()=>{delete t.dataset.birdSwap},420),this.dressPage(this.themeName),this.flock.changed=!0;for(let e of this.controls)if(e.repaint(),e instanceof Tr)for(let i of e.radios)i.checked=ns(i.value)===s;return t.dispatchEvent(new CustomEvent("birdstyle",{detail:{style:s}})),this},theme(s){if(s===void 0)return this.themeName;if(this.wanted=s,s=this.resolve(s),s===this.themeName)return this;this.dressPage(s);let t=this.flock,e=Math.random()<.5?-1:1,i=t.chooseKind(""),n=H(0,re),r=(e>0?0:Math.PI)+H(-.45,.45),o=4;for(let a of this.controls){if(a instanceof Er){a.repaint();for(let l of a.radios)l.checked=ss(l.value)===s;continue}a.changeFlock({kind:i,angle:n,exitAngle:r,enterSide:-e,grand:!0},a.visible?o++>>1:0),a.repaint()}return document.documentElement.dispatchEvent(new CustomEvent("birdtheme",{detail:{theme:s}})),this},job(s,t,e){this.drop(s,t),this.jobs.push({owner:s,name:t,...e}),this.jobs.sort((i,n)=>i.order-n.order),this.assign()},drop(s,t){this.jobs=this.jobs.filter(e=>e.owner!==s||e.name!==t)},hire(){if(this.helpers=[],!(typeof Worker>"u"||typeof OffscreenCanvas>"u"))try{this.threadAddress=URL.createObjectURL(new Blob([qo()],{type:"text/javascript"}));for(let s=navigator.hardwareConcurrency>5?2:1;s>0;s--){let t={worker:new Worker(this.threadAddress),job:null};t.worker.onmessage=e=>{t.job&&(t.job.result=e.data),t.job=null,this.assign()},t.worker.onerror=e=>{e.preventDefault(),this.dismissHelpers()},this.helpers.push(t)}}catch{this.dismissHelpers()}},dismissHelpers(){for(let s of this.helpers||[])s.worker.terminate();this.helpers=[];for(let s of this.jobs)s.result||(s.sent=!1);this.threadAddress&&URL.revokeObjectURL(this.threadAddress),this.threadAddress=null},assign(){for(let s of this.helpers||[])if(!s.job){let t=this.jobs.find(i=>!i.sent&&(i.order<3||this.drawn&&this.flock.inAir<9));if(!t)return;t.sent=!0,s.job=t;let e=t.kind==="song"?t.data():Xo(t.data());s.worker.postMessage({kind:t.kind,data:e},t.kind==="song"?[e.samples.buffer]:[])}},collect(){let s=this.flock.inAir>8,t=performance.now()+(this.drawn?s?1.5:5:9),e=this.drawn?s?1:4:99;if(this.helpers.length){for(this.assign();e-- >0&&performance.now()<t;){let i=this.jobs.find(n=>n.result);if(!i)return;this.jobs=this.jobs.filter(n=>n!==i),i.done(i.result)}return}for(;this.jobs.length&&performance.now()<t;){let i=this.jobs[0];if(i.order>2&&(s||!this.drawn))return;i.work??=i.kind==="song"?Wo(i.data()):Go(i.data());let n=i.work.next();n.done&&(this.jobs=this.jobs.filter(r=>r!==i),i.done(n.value))}},judge(s){if(s>120||document.hidden||this.flock.time<2.5||!this.helpers.length&&this.jobs.some(e=>e.order<3))return;if(!this.lively&&!this.flock.inAir){this.screenPace=Math.min(Math.max(this.screenPace?Bt(this.screenPace,s,.05):16.7,6),34);return}if(this.flock.inAir<8)return;let t=Math.max(this.screenPace||16.7,15);this.late=(this.late||0)*.985+(s>t*1.35?1:0),this.judged=(this.judged||0)+1,this.judged>20&&this.quality>1&&this.late>3.4&&this.setQuality(this.quality-1)},setQuality(s){this.quality=s,this.thrift=[1,1.32,1.06,1][s],this.stage.softShadows=s>2,this.stage.samples=s>1?4:2,this.stage.light=s<3,this.flock.breath=s>1,this.late=0,this.judged=-40},frame(s){this.next=requestAnimationFrame(c=>this.frame(c));let t=s-this.last,e=yt(t/1e3,0,.05),i=this.flock,n=this.stage;this.last=s,this.count++,this.collect();let r=!1;if(n&&(this.dirty&&n.measure(),r=n.place()),this.dirty||this.count%10===0){this.controls=this.controls.filter(c=>c.host.isConnected?!0:(c.retire(),!1));for(let c of this.controls)c.measure()}this.dirty=!1,i.reduced=this.calm.matches;let{scale:o}=this;Object.assign(i.view,{left:window.scrollX/o,top:window.scrollY/o,width:window.innerWidth/o,height:window.innerHeight/o,scale:o});let a=i.pointer;a.cx!==void 0&&(a.x=(a.cx+window.scrollX)/o,a.y=(a.cy+window.scrollY)/o);for(let c of this.controls)c.move();if(this.refit=!1,this.starting||n&&!n.ready)return;this.judge(t),this.owed=Math.min((this.owed||0)+e,.05);let l=this.lively||i.busy||r;this.lively=!1;for(let c of this.controls)if(c.shown)c.update(e);else if(c.birds.length){for(let h of c.birds)h.home=null,h.mode="gone";c.birds=[],c.state=void 0}(l||this.lively||i.changed||s-this.lastStep>30)&&(i.pace=i.time-this.lastTouch>25?2.5:1,i.step(this.owed),this.owed=0,this.lastStep=s,n&&n.setLight(i.theme,1-Math.exp(-e*4.5),this.styleName==="clean"?1:0,1-Math.exp(-e*12))&&(i.changed=this.lively=!0),n&&i.changed&&(i.changed=!1,n.draw(),this.draws=(this.draws||0)+1)),!this.drawn&&!this.jobs.some(c=>c.order===0)&&(this.drawn=!0,document.documentElement.dispatchEvent(new CustomEvent("birds-ready")))}};var Dc=1,rm=26,Ar={radius:34,share:.34,patience:1.6,bold:3.5,aloft:.55,reach:34},So={radius:26,share:1,hop:!0,bold:4},Oc={radio:So,rating:So,stepper:So,flocks:{...Ar,radius:26,share:.12},loading:{...Ar,aloft:1},hold:null,card:null,title:{radius:128,share:1,patience:5,bold:.35,aloft:.86,reach:120}},Fc=s=>s in Oc?Oc[s]:Ar;function am(s,t,e,i,n,r){let o=n-e,a=r-i,l=yt(((s-e)*o+(t-i)*a)/(o*o+a*a||1),0,1);return Math.hypot(s-e-o*l,t-i-a*l)}var om={watch(s){let t=this.pointer,e=(i,n,r)=>i.addEventListener(n,r,{passive:!0,signal:s});Object.assign(t,{mouse:!1,pressed:!1,stirred:-9,quietUntil:0,dirX:0,dirY:0}),e(window,"pointermove",i=>{t.mouse=i.pointerType==="mouse";let n=i.clientX-(t.lastX??i.clientX),r=i.clientY-(t.lastY??i.clientY),o=Math.hypot(n,r);t.lastX=i.clientX,t.lastY=i.clientY,o&&(t.stirred=this.time,t.dirX=Bt(t.dirX,n/o,.3),t.dirY=Bt(t.dirY,r/o,.3))}),e(window,"pointerdown",()=>t.pressed=!0);for(let i of["pointerup","pointercancel","blur"])e(window,i,()=>{t.pressed=!1,t.quietUntil=this.time+1.4});e(document,"pointerleave",()=>t.mouse=!1)},soothe(s){s.beside=s.aloft=s.scare=null},watchPointer(s){let t=this.pointer,e=this.time,i=e-t.stirred,[n,r]=t.seen??[t.x,t.y];t.seen=[t.x,t.y],i>Dc?t.tame??=[t.lastX??-1e4,t.lastY??-1e4]:t.tame&&Math.hypot(t.lastX-t.tame[0],t.lastY-t.tame[1])>rm&&(t.tame=null);let o=this.shy&&!this.reduced&&t.mouse&&!t.tame&&i<Dc,a=o&&!t.pressed&&i<.12;if(!a&&!this.birds.some(h=>h.scare))return;let l=new Map,c=new Map;for(let h of this.birds){let d=h.home;if(!d||!h.spot)continue;if(h.scare){c.set(d,(c.get(d)||0)+1),this.dare(h,o&&d.visible,s);continue}if(!a||!d.visible||h.mode!=="perch"||!d.manner||d.el.dataset.shy==="false")continue;let[u,m]=this.onScreen(h),v=am(u,m,n,r,t.x,t.y),y=d.manner;if(v>y.radius*1.3)continue;if(h.spot.doze||h.spot.gray||h.spot.tuck){h.spot.doze&&!h.move&&e>(d.peekAt||0)&&(d.peekAt=e+H(2.5,5),this.start(h,"peek",H(1.4,2.2)));continue}if(h.spot.glue&&!(d.pause&&!d.playing)||e<(h.boldUntil||0))continue;let p=Bt(.75,1.25,h.seed*7.13%1)*(h.meal>0?.45:1);v<y.radius*p&&(l.has(d)?l.get(d).push([v,h]):l.set(d,[[v,h]]))}for(let[h,d]of l){let u=h.manner,m=u.share<1?Math.floor(h.birds.length*u.share)-(c.get(h)||0):d.length;if(!(m<1)){d.sort((v,y)=>v[0]-y[0]);for(let[v,y]of d.slice(0,m))this.startle(y,u,v)}}},onScreen(s){return[s.x,s.z*Zt-s.y*ke-s.scale*.45]},startle(s,t,e){let i=this.pointer,n=e/t.radius*.05+H(0,.05),r=s.home;if(s.meal=0,s.stepX=s.stepZ=0,t.hop){let u=this.planFlight("dive",r,{});u.strength=H(9,15),s.boldUntil=this.time+t.bold+H(0,1),this.send(s,u,{});return}let[o,a]=this.onScreen(s),l=o-i.x+i.dirX*8,c=a-i.y+i.dirY*8,h=Math.hypot(l,c)||1;l/=h,c/=h,s.scare={since:0,calm:H(.12,.75)};let d=Object.assign(this.planFlight("scatter",r,{}),{cx:i.x,cz:i.y/Zt,strength:t.reach*H(.5,1)});if(Math.random()<t.aloft){let u=t.reach*H(.4,1.1);s.aloft={x:s.x+l*u,y:yt(t.reach*H(.9,1.9),42,190),z:s.z+c*u/Zt,radius:yt(t.reach*H(.3,.7),14,70),turn:(Math.random()<.5?-1:1)*H(2.2,3.6),angle:H(0,re)}}else s.beside=this.placeBeside(s,l,c,t);this.send(s,d,{quick:.8,delay:()=>n})},placeBeside(s,t,e,i){let n=s.home,[r,o]=[this.pointer.x,this.pointer.y],a=null,l=-1;for(let c=0;c<6;c++){let h=Math.atan2(e,t)+H(-.7,.7),d=i.radius*1.35+H(8,14+i.reach*.6),u=r+Math.cos(h)*d,m=yt(o+Math.sin(h)*d+s.scale*.45,n.y-6,n.y+n.height+4),v=Math.hypot(u-r,m-o)*.6;for(let y of n.birds)y!==s&&(v=Math.min(v,Math.hypot((y.beside?.[0]??y.x)-u,(y.beside?.[2]??y.z)*Zt-m)));v>l&&([a,l]=[[u,0,m/Zt],v])}return a},dare(s,t,e){let i=this.pointer,n=s.home.manner||Ar,r=s.scare,o=this.spotWorld(s.home,s.spot);r.since+=e;let a=Math.hypot(o[0]-i.x,o[2]*Zt-o[1]*ke-s.scale*.45-i.y)<n.radius*1.3;if(t&&a&&r.since<n.patience||(r.calm-=e)>0||r.since<.35)return;let l=r.since;this.soothe(s),s.boldUntil=this.time+n.bold*H(.8,1.2);let c=this.planFlight(this.chooseKind(""),s.home,{reach:n.reach*.6});this.send(s,c,{quick:l>.6?.2:.6})},circle(s,t){let e=s.aloft,[i,n]=this.wind(s.x,s.z);e.angle+=e.turn*t;let r=[e.x+Math.cos(e.angle)*e.radius,e.y+Math.sin(e.angle*.7+s.seed)*14,e.z+Math.sin(e.angle)*e.radius],o=[-Math.sin(e.angle)*e.radius*e.turn,0,Math.cos(e.angle)*e.radius*e.turn],a=(r[0]-s.x)*26+(o[0]-s.vx)*7+(s.pushX||0)*1500+i*260,l=(r[1]-s.y)*26-s.vy*7+(s.pushY||0)*1500,c=(r[2]-s.z)*26+(o[2]-s.vz)*7+(s.pushZ||0)*1500+n*260,h=Math.hypot(a,l,c),d=3400;return h>d&&([a,l,c]=[a,l,c].map(u=>u*d/h)),s.vx+=a*t,s.vy+=l*t,s.vz+=c*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.y<8&&(s.y=8,s.vy=Math.max(s.vy,0)),s.flightTime=1.6,s.timeLeft=Math.max(.6,1.6-(s.scare?.since||0)),[a,c]}};Object.assign(bn.prototype,om);var Rr={A:[84,"M0,100L42,0L84,100","M16,66H68"],B:[66,"M0,0V100","M0,0H38a23.5,23.5 0 0 1 0,47H0","M38,47a26.5,26.5 0 0 1 0,53H0"],C:[84,"M82,22A48,50 0 1 0 82,78"],D:[78,"M0,0V100","M0,0H30a48,50 0 0 1 0,100H0"],E:[60,"M60,0H0V100H60","M0,49H52"],F:[58,"M58,0H0V100","M0,49H50"],G:[90,"M84,20A48,50 0 1 0 88,60H54"],H:[76,"M0,0V100","M76,0V100","M0,49H76"],I:[0,"M0,0V100"],J:[50,"M50,0V70a25,30 0 0 1 -50,0"],K:[72,"M0,0V100","M70,0L0,62","M26,40L72,100"],L:[56,"M0,0V100H56"],M:[96,"M0,100V0L48,70L96,0V100"],N:[78,"M0,100V0L78,100V0"],O:[96,"M48,0a48,50 0 1 1 0,100a48,50 0 1 1 0,-100"],P:[64,"M0,100V0H36a28,28 0 0 1 0,56H0"],Q:[96,"M48,0a48,50 0 1 1 0,100a48,50 0 1 1 0,-100","M60,68L94,104"],R:[68,"M0,100V0H38a27,27 0 0 1 0,54H0","M34,54L68,100"],S:[66,"M62,16C52,-6 4,-6 4,25C4,58 64,42 64,74C64,106 8,106 0,80"],T:[76,"M0,0H76","M38,0V100"],U:[74,"M0,0V63a37,37 0 0 0 74,0V0"],V:[84,"M0,0L42,100L84,0"],W:[116,"M0,0L30,100L58,20L86,100L116,0"],X:[78,"M0,0L78,100","M78,0L0,100"],Y:[78,"M0,0L39,52L78,0","M39,52V100"],Z:[72,"M0,0H72L0,100H72"],0:[72,"M36,0a36,50 0 1 1 0,100a36,50 0 1 1 0,-100"],1:[28,"M0,20L28,0V100"],2:[66,"M2,26C4,-8 64,-10 64,28C64,52 20,74 0,100H66"],3:[66,"M2,12C20,-8 60,-2 60,24C60,44 40,48 26,48","M26,48C44,48 66,54 66,74C66,104 16,108 0,84"],4:[74,"M54,100V0L0,70H74"],5:[64,"M58,0H10L5,44C24,30 64,36 64,68C64,104 14,108 0,84"],6:[68,"M56,2C20,20 0,48 2,70a33,31 0 1 0 2,-12"],7:[66,"M0,0H66L22,100"],8:[66,"M33,47a26,23.5 0 1 1 .1,0","M33,47a32,26.5 0 1 0 .1,0"],9:[68,"M12,98C48,80 68,52 66,30a33,31 0 1 0 -2,12"]},Cr=36,zc=62,Bc=44,Eo=new Map;function lm(s){if(!Eo.has(s)){let t=document.createElementNS("http://www.w3.org/2000/svg","path");t.setAttribute("d",s);let e=t.getTotalLength(),i=Math.max(8,Math.ceil(e/2));Eo.set(s,Array.from({length:i+1},(n,r)=>t.getPointAtLength(e*r/i)))}return Eo.get(s)}function Vc(s,t,e,i){let n=lm(s).map(c=>[c.x*t,c.y*e]),r=[0];for(let c=1;c<n.length;c++)r.push(r[c-1]+Math.hypot(n[c][0]-n[c-1][0],n[c][1]-n[c-1][1]));let o=r[r.length-1],a=Math.max(1,Math.round(o/i)),l=[];for(let c=0,h=1;c<=a;c++){let d=o*c/a;for(;h<n.length-1&&r[h]<d;)h++;let u=n[h-1],m=n[h],v=r[h]-r[h-1]||1,y=yt((d-r[h-1])/v,0,1);l.push({x:Bt(u[0],m[0],y),y:Bt(u[1],m[1],y),acrossX:-(m[1]-u[1])/v,acrossY:(m[0]-u[0])/v})}return l}var Pr=class extends Pe{constructor(t,e){super(t,e,600,300),this.host.classList.add("bird-title"),this.text=e.textContent.trim().toUpperCase(),this.grains=[],this.larders=new Map,this.phase="waiting",this.clock=0,this.invited=0,this.width=this.fit(),this.size(),this.reshape(),t.flock.heaps.push(this),this.on(e,"throwseed",()=>this.throwSeed())}retire(){let t=this.kit.flock.heaps;t.splice(t.indexOf(this),1),super.retire()}get shrink(){return yt(this.kx*66/(this.kit.flock.theme.room*5.5),.42,1)}get thrift(){return this.kit.quality<2?this.kit.thrift:1}get unit(){return this.kit.flock.theme.room*this.thrift*this.shrink}settle(t,e){super.settle(t,e);for(let i of this.birds)i.scale=i.info.pixels*i.sizeFactor*this.shrink}fit(){let t=Math.max(240,this.space),e=this.text.split(/\s+/),i=t<760?e:[e.join(" ")],n=i.map(a=>this.measureLine(a)),r=t<760?58:60,o=(+this.el.dataset.height||300)/100;return this.kx=Math.min((t-r)/Math.max(...n),o),this.ky=Math.min(this.kx*(t<760?1.45:1),o),this.rows=i.map((a,l)=>({line:a,width:n[l]*this.kx})),this.height=Math.round(i.length*100*this.ky+(i.length-1)*Bc+60),t}measureLine(t){let e=0,i=!1;for(let n of t)n===" "?e+=zc-Cr:Rr[n]&&(e+=Rr[n][0]+(i?Cr:0),i=!0);return e}eachStroke(t){let e=0;return this.rows.forEach(({line:i,width:n},r)=>{let o=(this.width-n)/2,a=36+r*(100*this.ky+Bc);for(let l of i){if(l===" "&&(o+=(zc-Cr)*this.kx),!Rr[l])continue;let[c,...h]=Rr[l];h.forEach((d,u)=>t(d,o,a,e,u)),o+=(c+Cr)*this.kx,e++}}),e}reshape(t=!1){this.size();let e=this.places?this.invited/Math.max(this.places.length,1):0,i=this.unit,n=this.gap(this.kit.flock.theme.room>28?.42:.47),r=Math.min(i*.38,this.kx*7),o=n*.8,a=[];this.letters=this.eachStroke((c,h,d,u,m)=>Vc(c,this.kx,this.ky,n).forEach((v,y)=>{let p=y%2?r:-r,f=h+v.x+v.acrossX*p,x=d+v.y+v.acrossY*p+i*.42;a.some(_=>Math.hypot(_.x-f,_.y-x)<o)||a.push(this.spot(`${u}.${m}.${y}`,f,x,{reach:60}))}));let l="";this.eachStroke((c,h,d)=>l+=`<path d="${c}" transform="translate(${h},${d})scale(${this.kx},${this.ky})"/>`),this.light??=this.host.insertBefore(te("span","bird-title-light"),this.el),this.light.innerHTML=`<svg width="${this.width}" height="${this.height}" aria-hidden="true" stroke-width="${yt(this.kx*14,14,44)}">${l}</svg>`,a.forEach((c,h)=>c.turn=c.x+zi(h*3+1)*this.width*.16),this.places=a.sort((c,h)=>c.turn-h.turn),this.laidFor=this.kit.themeName+this.thrift,this.larders.clear(),this.phase!=="waiting"&&!t&&(this.clearGround(),this.phase="spelled"),this.invited=this.phase==="spelled"?this.places.length:Math.round(e*this.places.length)}clearGround(){this.grains=[],this.larders.clear(),this.feeds=!1,this.meal={start:null,length:1,total:0,eaten:0},this.kit.flock.changed=!0}throwSeed(){let t=this.kit.flock,e=t.theme.seed;if(t.reduced||this.phase==="thrown")return;this.clearGround();let i=yt(this.kx*13,15,40),n=[],r=5.7,o=[];for(this.eachStroke((d,u,m)=>o.push([d,u,m]));;){n.length=0;let d=Math.max(2,Math.round(i/r));for(let[u,m,v]of o)for(let y of Vc(u,this.kx,this.ky,r))for(let p=0;p<d;p++){let f=((p+.5)/d-.5)*i+H(-.3,.3)*r,x=H(-.4,.4)*r;n.push([m+y.x+y.acrossX*f+y.acrossY*x,v+y.y+y.acrossY*f-y.acrossX*x])}if(n.length<As-200)break;r*=1.08}let a=Math.max(3,Math.round(this.width/190)),l=t.view,c=l.top+l.height-this.y+90,h=Array.from({length:a},(d,u)=>({x:(u+.5)/a*this.width+(u%2?1:-1)*H(180,420),at:.05+u*.15+H(0,.06),flight:H(.62,.8)}));this.landed=0,this.touch=[];for(let[d,u]of n){Math.random()<.035&&(d+=H(-34,34),u+=H(-26,26));let m=yt(Math.floor(d/this.width*a+H(-.55,.55)),0,a-1),v=h[m],y=e[Math.floor(Math.random()*e.length)],p=v.flight*H(.86,1.12),f=H(.35,.85),x=Math.atan2(u-c,d-v.x)+H(-.5,.5),_=H(8,58);this.grains.push({x:d,z:u/Zt,y:0,toX:d,toZ:u/Zt,fromX:v.x+H(-26,26),fromZ:(c+H(-20,20))/Zt,touchX:d-Math.cos(x)*_,touchZ:(u-Math.sin(x)*_)/Zt,start:v.at+H(0,.09),flight:p,roll:f,arc:H(150,260),hop:H(2,13),spin:H(-14,14),turn:H(0,re),angle:0,size:Vi[y]*H(1.15,1.45),kind:Ai[y],alpha:0,gone:!1}),this.touch[m]=v.at+p,this.landed=Math.max(this.landed,v.at+.09+p+f)}this.moving=!0,this.feeds=!0,this.meal={start:null,length:8.5,total:this.grains.length,eaten:0},this.clock=0,this.phase="thrown";for(let d of this.birds){let u=yt(Math.floor(d.spot.x/this.width*a),0,a-1);d.leaveAt=(this.touch[u]??.5)-H(.05,.4)}}riseFrom(t){let e=this.kit.flock,i=e.pointer,n=Math.random()<.5?-1:1;t.meal=0,t.scare={since:0,calm:this.landed-this.clock-.35+H(0,1.1)},t.boldUntil=0,t.aloft={x:t.x+n*H(20,110),y:H(80,200),z:t.z+H(-90,60),radius:H(30,80),turn:n*H(1.8,3),angle:H(0,re)},e.send(t,Object.assign(e.planFlight("scatter",this,{}),{cx:t.x-n*20,cz:t.z+30,strength:80}),{quick:.9})}read(){return this.invited}show(t,e){this.laidFor!==this.kit.themeName+this.thrift&&this.reshape(!0),this.kit.flock.reduced&&(this.invited=this.places.length),this.state=this.invited;let i=this.phase==="changing"?this.change:e===void 0?{}:{grand:!0,enterSide:this.side};this.settle(this.places.slice(0,this.invited),this.options(i))}changeFlock(t,e=0){this.clearGround(),this.later=e,this.relayout=!0,this.phase!=="waiting"&&(this.phase="changing",this.invited=this.wave=0,this.change=t)}update(t){let e=this.kit.flock;if(this.later>0)return void this.later--;if(this.phase==="changing"&&(this.invited=Math.ceil(this.places.length*this.wave/14),this.kit.lively=!0),this.phase==="waiting"&&(this.side=Math.random()<.5?-1:1,e.reduced?(this.phase="spelled",this.invited=this.places.length):this.visible&&this.throwSeed()),this.laidFor!==this.kit.themeName+this.thrift&&(this.relayout=!0),this.phase==="thrown"){this.clock+=t,this.kit.lively=!0;for(let n of this.birds)n.leaveAt!==void 0&&this.clock>n.leaveAt&&(n.leaveAt=void 0,n.mode==="perch"&&this.riseFrom(n));let i=Math.floor(yt((this.clock-this.landed+.25)/1.5,0,1)*12)/12;this.invited=Math.max(this.invited,Math.ceil(i*this.places.length)),i===1&&(this.phase="spelled")}super.update(t),this.phase==="changing"&&this.wave++===14&&(this.phase="spelled"),this.grains.length&&this.moveGrains(t)}moveGrains(t){let e=this.meal,i=e.start!=null&&this.kit.flock.time>e.start+e.length+.8,n=!1,r=!1;if(this.moving)for(let o of this.grains){if(o.still)continue;let a=this.clock-o.start;if(n=!0,!(a<0))if(o.alpha=1,a<o.flight){let l=a/o.flight;o.x=Bt(o.fromX,o.touchX,l),o.z=Bt(o.fromZ,o.touchZ,l),o.y=120*(1-l)+4*o.arc*l*(1-l),o.angle=o.turn+(1-l)*9+o.spin*.8}else{let l=Math.min((a-o.flight)/o.roll,1),c=(1-l)**3,h=l/.4;o.x=Bt(o.toX,o.touchX,c),o.z=Bt(o.toZ,o.touchZ,c),o.y=h<1?o.hop*4*h*(1-h):0,o.angle=o.turn+c*o.spin*.8,l===1&&(o.still=!0)}}this.moving=n;for(let o of this.grains)i&&!o.gone&&Math.random()<t*2.5&&(o.gone=!0),o.gone&&(r=!0,o.alpha-=t/.12);r&&(this.grains=this.grains.filter(o=>o.alpha>0||!o.gone)),(n||r)&&(this.kit.flock.changed=this.kit.lively=!0)}seedFor(t){let e=this.larders.get(t.spot.key);if(!e){let i=t.scale*1.5,n=t.spot.y/Zt;e=this.grains.filter(r=>Math.hypot(r.toX-t.spot.x,(r.toZ-n)*.8)<i),this.larders.set(t.spot.key,e)}for(let i=0;i<6&&e.length;i++){let n=Math.floor(Math.random()*e.length);if(!e[n].gone)return e[n];e.splice(n,1)}return e.find(i=>!i.gone)||null}draw(t){if(!this.visible)return;let e=t.data,i=this.y/Zt;for(let n of this.grains){if(n.alpha<=0)continue;if(t.count>=t.most)return;let r=t.count++*t.stride;e[r++]=this.x+n.x,e[r++]=n.y,e[r++]=i+n.z,e[r++]=n.size,e[r++]=n.angle,e[r++]=n.kind,e[r++]=Oe(0,1,n.alpha),e[r++]=1}}};ts.title=Pr;for(let s in ts)ts[s].prototype.manner=Fc(s);var Hc=Uc;globalThis.BirdUI=Hc;})();
