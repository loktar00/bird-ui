/*! Bird UI 0.1.0 | (c) Loktar | MIT License | includes three.js, (c) three.js authors, MIT License */
(()=>{var yo=`.bird-canvas {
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
.bird-ui {
  position: relative;
  margin: 12px;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  color: var(--bird-ink);
  font: inherit;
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
  opacity: 0;
  transition-duration: 0.12s;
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
  inset: 0;
  width: 100%;
  height: 100%;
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
  font-size: 0.875em;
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
  font-size: 0.82em;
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
  font-size: 0.94em;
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
  left: 0;
  top: 0;
  pointer-events: none;
  opacity: 0;
  transition:
    opacity 0.28s ease,
    transform 0.16s cubic-bezier(0.23, 1, 0.32, 1),
    filter 0.15s;
}
.bird-lines svg {
  display: block;
  overflow: visible;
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
.bird-shape {
  fill: var(--bird-fill);
  stroke: var(--bird-stroke);
  stroke-width: 1.75;
  transition:
    fill 0.5s,
    stroke 0.15s;
}
.bird-shape.is-open {
  fill: none;
}
.bird-rule {
  fill: none;
  stroke: var(--bird-stroke);
  stroke-width: 2.5;
  stroke-linecap: round;
  transition: stroke 0.15s;
}
.bird-fill {
  fill: none;
  stroke: var(--bird-accent);
  stroke-width: 3.5;
  stroke-linecap: round;
}
.bird-glow {
  fill: none;
  stroke: var(--bird-glow, none);
  stroke-width: 20;
  stroke-linecap: round;
  filter: blur(13px);
}
.bird-grain {
  fill: var(--bird-stroke);
}
.bird-mark {
  fill: var(--bird-on);
  stroke: var(--bird-accent);
  stroke-width: 2.25;
  opacity: 0;
  transition:
    opacity 0.16s,
    transform 0.2s cubic-bezier(0.23, 1, 0.32, 1);
}
.bird-mark.is-on {
  opacity: 1;
}
.bird-mark.is-danger {
  fill: var(--bird-danger-on);
  stroke: var(--bird-danger);
  transition: none;
}
.bird-thumb {
  fill: var(--bird-fill);
  stroke: var(--bird-stroke);
  stroke-width: 1.75;
  transition:
    transform 0.2s cubic-bezier(0.23, 1, 0.32, 1),
    fill 0.2s,
    stroke 0.2s;
}
.is-on ~ .bird-thumb,
.bird-thumb.is-chosen {
  stroke: var(--bird-accent);
  stroke-width: 2.25;
}
@media (hover: hover) {
  .bird-ui:not(.bird-off, .is-many):hover .bird-shape,
  .bird-ui:not(.bird-off):hover .bird-rule {
    stroke: var(--bird-accent);
  }
}
.bird-ui:not(.bird-off, .is-many):has(.bird-native:active) .bird-lines {
  transform: scale(0.985);
  filter: brightness(0.94);
}
.bird-off .bird-shape {
  stroke-dasharray: 5 4;
}
.bird-off .bird-lines .bird-mark {
  filter: saturate(0.35);
  stroke-dasharray: 5 4;
}
.bird-off .bird-lines .bird-thumb {
  stroke-dasharray: 5 4;
}
[data-bird-style='clean'] .bird-pad,
[data-bird-style='clean'] .bird-moss,
[data-bird-style='clean'] .bird-word > span::before {
  opacity: 0 !important;
}
[data-bird-style='clean'] .bird-wire path:not(.is-played) {
  stroke: var(--bird-stroke);
  stroke-width: 2;
}
[data-bird-style='clean'] .bird-card-face .bird-face-words {
  top: -4px;
  border: 1.75px solid var(--bird-stroke);
  border-radius: 16px;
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
  .bird-mark,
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
`;var Q=(s,t,e)=>s<t?t:s>e?e:s,ut=(s,t,e)=>s+(t-s)*e,br=[{name:"goldfinch",cm:12,shape:[.97,1,.14,.075],tail:.85,wing:.95,stand:.4,pitch:.74,beat:8.6},{name:"robin",cm:24,shape:[.97,.92,.21,.056],tail:1.05,wing:1,stand:.44,pitch:.76,beat:7},{name:"chickadee",cm:13,shape:[1.02,1.12,.105,.05],tail:1.05,wing:.9,stand:.39,pitch:.7,beat:9.2},{name:"bluebird",cm:18,shape:[.98,1,.145,.05],tail:.9,wing:1,stand:.41,pitch:.8,beat:7.6},{name:"wren",cm:12.5,shape:[.97,1,.2,.036],tail:.7,wing:.78,stand:.39,pitch:.5,beat:9.8,tailUp:.85},{name:"house finch",cm:14,shape:[.95,.98,.13,.082],tail:1,wing:.95,stand:.4,pitch:.74,beat:8},{name:"crow",cm:47,shape:[.8,.86,.33,.098],tail:1.16,wing:1.24,stand:.52,pitch:.4,beat:4.6,long:1.1,flat:1,eye:.044},{name:"blue jay",cm:28,shape:[.88,.96,.2,.066],tail:1.34,wing:1.02,stand:.46,pitch:.6,beat:6.2,long:1.04,crest:.95},{name:"cardinal",cm:22,shape:[.94,.98,.13,.105],tail:1.28,wing:.92,stand:.42,pitch:.74,beat:7.2,crest:1},{name:"cardinal, female",cm:22,shape:[.94,.98,.13,.105],tail:1.28,wing:.92,stand:.42,pitch:.74,beat:7.2,crest:.9},{name:"junco",cm:15.5,shape:[.98,1.02,.12,.06],tail:1.05,wing:.92,stand:.38,pitch:.56,beat:8.4},{name:"snow bunting",cm:17,shape:[.99,.96,.12,.066],tail:.9,wing:1.12,stand:.36,pitch:.46,beat:7.8},{name:"goldfinch, female",cm:12,shape:[.97,1,.14,.075],tail:.85,wing:.95,stand:.4,pitch:.74,beat:8.6}];for(let s of br){Object.assign(s,{long:1,crest:0,flat:0,eye:.034,tailUp:.06,...s});let t=.2+.28*s.long+.165+s.shape[2],e=.64*s.long-.2+.52*s.tail;s.pixels=38*Math.pow(s.cm/14,.47)/(t+e)}var _r={key:[1.4,1.337,1.232],sky:[.38,.43,.5],bounce:[.3,.27,.24],shade:[.2,.15,.1],night:0,stone:[.6,.55,.47]},Fe={songbirds:{label:"Songbirds",birds:[0,1,2,3,4,5,0,3],one:1,five:[0,3,1,2,5],sample:[3,0,1,2],room:23.5,turn:[0,.95],seed:["millet","millet","sunflower"],css:{page:"#f7f3ec",ink:"#3d3630",soft:"#74695f",accent:"#2c58a8",hair:"rgba(74,58,40,.14)",floor:"241,234,221","floor-ink":"#3d3630","floor-soft":"#72675d",face:"#fffdf8","face-ink":"#3d3630","face-soft":"#74695f",edge:"rgba(92,68,38,.16)",drop:"rgba(92,68,38,.13)",line:"#7d6248",focus:"#2c58a8",pad:"rgba(255,253,246,.75)",moss:"rgba(176,190,116,.46)",danger:"#a2382c"},light:_r,wood:{twigs:[[216,194,152],[201,174,128],[232,216,180],[184,152,106],[222,203,166],[166,132,90],[240,228,200]],gap:[122,94,62],floor:[241,234,221],floorEdge:[233,223,205],shade:[92,68,38],drop:.26,inner:.3,bark:[[128,104,80],[188,166,138],[232,219,198]],mark:[84,62,44],bud:[[116,68,44],[170,108,70],[214,160,112]],tip:[[96,112,58],[140,156,86],[188,200,132]],twine:[196,170,124]}},goldfinches:{label:"Goldfinches",birds:[0,0,0,12],one:0,five:[0,12,0,12,0],sample:[0,12,0,0],room:22,turn:[0,1],seed:["nyjer","nyjer","millet"],css:{page:"#eef0dc",ink:"#2f3620",soft:"#5e6842",accent:"#5c6b12",hair:"rgba(66,76,30,.17)",floor:"230,234,206","floor-ink":"#2f3620","floor-soft":"#5a643f",face:"#fbfcf0","face-ink":"#2f3620","face-soft":"#5e6842",edge:"rgba(70,82,32,.18)",drop:"rgba(70,82,32,.15)",line:"#6b7040",focus:"#3f5f9e",pad:"rgba(252,255,232,.8)",moss:"rgba(150,176,84,.50)",danger:"#9c3a22"},light:{..._r,key:[1.43,1.35,1.17],bounce:[.29,.29,.21],shade:[.14,.16,.06],stone:[.56,.56,.44]},wood:{twigs:[[176,176,108],[150,154,88],[204,198,136],[128,130,72],[190,180,116],[112,108,62],[220,216,164]],gap:[82,84,44],floor:[230,234,206],floorEdge:[217,222,188],shade:[70,78,32],drop:.27,inner:.3,bark:[[96,98,58],[150,150,96],[206,204,154]],mark:[70,70,38],bud:[[122,92,32],[188,150,52],[236,208,108]],tip:[[82,104,44],[124,150,68],[178,200,116]],twine:[176,168,104]}},bluejays:{label:"Blue jays",birds:[7],one:7,five:[7,7,7,7,7],sample:[7,7],room:30,turn:[.45,1.45],seed:["peanut","peanut","corn","sunflower"],css:{page:"#dde8f3",ink:"#1c2f4a",soft:"#475c79",accent:"#1f55a4",hair:"rgba(28,54,94,.17)",floor:"240,244,248","floor-ink":"#1c2f4a","floor-soft":"#4c607c",face:"#fbfdff","face-ink":"#1c2f4a","face-soft":"#4c607c",edge:"rgba(36,62,102,.18)",drop:"rgba(36,62,102,.16)",line:"#566a86",focus:"#1f55a4",pad:"rgba(255,255,255,.8)",moss:"rgba(120,166,220,.42)",danger:"#a32e36"},light:{..._r,key:[1.37,1.35,1.29],sky:[.38,.45,.56],bounce:[.29,.31,.35],shade:[.07,.12,.22],stone:[.52,.55,.58]},wood:{twigs:[[176,172,168],[150,144,140],[206,203,198],[124,116,112],[190,184,176],[104,96,94],[224,222,218]],gap:[74,72,80],floor:[240,244,248],floorEdge:[225,232,241],shade:[34,58,98],drop:.27,inner:.3,bark:[[96,90,90],[158,153,150],[216,214,210]],mark:[64,60,64],bud:[[92,66,60],[146,108,92],[200,164,140]],tip:[[74,100,84],[118,146,118],[174,196,164]],twine:[176,172,160]}},cardinals:{label:"Cardinals",birds:[8,8,9],one:8,five:[8,9,8,9,8],sample:[8,9],room:27,turn:[.25,1.25],seed:["sunflower","safflower","sunflower"],css:{page:"#1f3730",ink:"#f3efe2",soft:"#b3c4b8",accent:"#ffb09c",hair:"rgba(214,232,216,.20)",floor:"222,220,203","floor-ink":"#26352d","floor-soft":"#4f6055",face:"#ece9da","face-ink":"#26352d","face-soft":"#4f6055",edge:"rgba(12,28,22,.25)",drop:"rgba(4,14,10,.32)",line:"#c0a582",focus:"#a9d2ff",pad:"rgba(255,253,240,.7)",moss:"rgba(116,152,112,.50)",asleep:".82",danger:"#a01f22"},light:{key:[1.4,1.3,1.16],sky:[.38,.43,.45],bounce:[.26,.28,.24],shade:[.01,.05,.035],night:0,stone:[.5,.52,.46]},wood:{twigs:[[176,142,106],[150,116,82],[198,168,130],[126,94,66],[186,152,116],[106,78,56],[212,186,150]],gap:[44,38,28],floor:[222,220,203],floorEdge:[204,203,183],shade:[6,20,15],drop:.5,inner:.34,bark:[[84,62,46],[146,114,86],[206,176,142]],mark:[48,34,26],bud:[[120,30,30],[186,52,46],[232,116,96]],tip:[[62,96,62],[100,142,92],[158,194,142]],twine:[206,186,146]}},snowbirds:{label:"Snowbirds",birds:[10,10,11],one:10,five:[10,11,10,11,10],sample:[10,11,10],room:25,turn:[.15,1.15],seed:["millet","sunflower","millet"],css:{page:"#f3f6f9",ink:"#28323f",soft:"#566373",accent:"#2f6496",hair:"rgba(50,70,96,.16)",floor:"199,212,226","floor-ink":"#28323f","floor-soft":"#43505f",face:"#ffffff","face-ink":"#28323f","face-soft":"#566373",edge:"rgba(60,82,110,.18)",drop:"rgba(60,82,110,.17)",line:"#6b6a72",focus:"#2f5fa8",pad:"rgba(232,240,250,.62)",moss:"rgba(120,154,192,.42)",danger:"#a3303a"},light:{key:[1.34,1.33,1.32],sky:[.42,.47,.55],bounce:[.35,.37,.42],shade:[.09,.14,.24],night:0,stone:[.54,.56,.6]},wood:{twigs:[[128,112,100],[106,92,84],[150,134,120],[88,76,72],[138,122,110],[74,66,64],[166,152,140]],gap:[54,50,56],floor:[199,212,226],floorEdge:[182,197,214],shade:[44,64,96],drop:.27,inner:.34,bark:[[70,60,58],[116,102,94],[168,154,144]],mark:[44,38,40],bud:[[84,56,52],[130,90,80],[184,148,134]],tip:[[84,56,52],[130,90,80],[184,148,134]],twine:[186,182,176],frost:[255,255,255],snow:!0}},crows:{label:"Crows",birds:[6],one:6,five:[6,6,6,6,6],sample:[6],room:36,turn:[.7,1.62],seed:["corn"],css:{page:"#1b1e26",ink:"#e6e9f1",soft:"#a3abbd",accent:"#a4beff",hair:"rgba(190,204,236,.16)",floor:"90,99,125","floor-ink":"#ffffff","floor-soft":"#eef1f8",face:"#2a2f3b","face-ink":"#e6e9f1","face-soft":"#a9b1c2",edge:"rgba(206,222,250,.15)",drop:"rgba(0,0,0,.34)",line:"#8b91a5",focus:"#a4beff",pad:"rgba(170,188,230,.30)",moss:"rgba(126,170,186,.34)",asleep:".7",danger:"#ffe0d9"},light:{key:[.775,.925,1.25],sky:[.23,.28,.42],bounce:[.1,.11,.15],shade:[0,0,.02],night:1,stone:[.3,.32,.37]},wood:{twigs:[[88,86,94],[74,73,82],[104,103,112],[64,62,71],[96,97,108],[58,57,66],[116,118,130]],gap:[22,23,29],floor:[90,99,125],floorEdge:[79,88,113],shade:[4,5,10],drop:.55,inner:.42,bark:[[52,51,59],[92,92,103],[142,147,164]],mark:[30,30,37],bud:[[58,50,58],[96,84,94],[150,144,160]],tip:[[58,50,58],[96,84,94],[150,144,160]],twine:[124,128,144],frost:[206,222,250],haze:[112,130,176]}}},Fc={songbirds:{stroke:"#8a7763",fill:"#fffdf9",on:"#d6e2f7","danger-on":"#f8dcd6",water:"#74b4d4","floor-soft":"#6d6258"},goldfinches:{stroke:"#7a7d3e",fill:"#fbfcf1",on:"#d3dfa2","danger-on":"#f8ddcf",water:"#6fb8b0","floor-soft":"#566040"},bluejays:{stroke:"#5d7ba3",fill:"#f8fbfe",on:"#bcd6f5","danger-on":"#f7d9da",water:"#6ba6df","floor-soft":"#475c79"},cardinals:{stroke:"#9dbbab",fill:"#2a4a40",on:"#4a6a5b","danger-on":"#64302f",water:"#5fa3ae",floor:"42,74,64","floor-ink":"#f3efe2","floor-soft":"#c6d4c9",danger:"#ffb9a8",face:"#2a4a40","face-ink":"#f3efe2","face-soft":"#c6d4c9"},snowbirds:{stroke:"#6f849e",fill:"#dfe8f1",on:"#b3cde8","danger-on":"#f3d7da",water:"#6fa9d0","floor-soft":"#4b5868"},crows:{stroke:"#93a4c8",fill:"#55617f",on:"#66759b","danger-on":"#5a3a4a",water:"#78b4e8",floor:"85,97,127",glow:"rgba(112,130,176,.30)"}},Mr=s=>[1,3,5].map(t=>parseInt(s.slice(t,t+2),16)/255);for(let s in Fe){let t=Fe[s],e=t.clean=Fc[s];t.flat={fill:Mr(e.fill),line:Mr(e.stroke),water:Mr(e.water)}}var _o=["nest","clean"],Gn=s=>/clean/i.test(s)?"clean":"nest",Ei={millet:2.5,sunflower:3.7,corn:3.5,peanut:4.8,nyjer:2.9,safflower:3.4},Wn=s=>{let t=String(s).toLowerCase().replace(/[^a-z]/g,""),e={light:"songbirds",dark:"crows"}[t]||t;return Fe[e]?e:"songbirds"};var Mo=38*Math.PI/180,It=Math.sin(Mo),xe=Math.cos(Mo),bo=`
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
}`,wo=`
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
}`,So=`
precision highp float;
in vec2 aA; in vec4 i0, i1;      // i0: ground x, ground y, size, blur;  i1: yaw, wing opening, strength, body length
uniform vec4 uView; uniform vec2 uTilt;
out vec2 vP; flat out vec4 vI;
void main() {
  vP = aA * (1.7 + i0.w); vI = vec4(i1.y, i0.w, i1.z, i1.w);
  float s = sin(i1.x), c = cos(i1.x); vec2 q = vec2(vP.x * c + vP.y * s, vP.y * c - vP.x * s) * i0.z;
  float sx = i0.x + q.x - uView.x, sy = i0.y + q.y * uTilt.x - uView.y;
  gl_Position = vec4(sx / uView.z * 2.0 - 1.0, 1.0 - sy / uView.w * 2.0, 0.0, 1.0);
}`,Eo=`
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
}`,hi={millet:0,sunflower:1,corn:2,peanut:3,nyjer:4,safflower:5,drop:6,husk:7},To=`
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
}`,Ao=`
precision highp float;
in vec2 vP; flat in vec4 vI; flat in vec2 vTurn; uniform vec3 uKey, uSky, uShade, uPool; uniform float uNight, uFlat; out vec4 outColor;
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
    a = max(a, glint); vec4 real = vec4(pow(clamp(mix(c, vec3(1.0), glint), 0.0, 1.0), vec3(1.0 / 2.2)) * a, a); float b = inside * vI.z;
    outColor = mix(real, vec4(mix(uPool, vec3(1.0), smoothstep(0.72, 0.6, d) * 0.45) * b, b), uFlat); return;
  }
  vec3 c = kind < 0.5 ? srgb(236., 186., 88.) : kind < 1.5 ? srgb(40., 37., 40.) : kind < 2.5 ? srgb(248., 190., 54.) : kind < 3.5 ? srgb(214., 168., 110.) : kind < 4.5 ? srgb(58., 48., 40.) : kind < 5.5 ? srgb(247., 240., 222.) : srgb(214., 190., 150.);
  if (kind > 0.5 && kind < 1.5) c = mix(c, srgb(236., 230., 216.), smoothstep(0.62, 0.86, abs(sin(vP.y * 7.2 / (1.0 - 0.4 * vP.x)))) * 0.92);
  if (kind > 1.5 && kind < 2.5) c = mix(c, srgb(255., 238., 180.), smoothstep(-0.25, -0.75, vP.x));
  if (kind > 2.5 && kind < 3.5) c *= 1.0 - 0.22 * smoothstep(0.4, 0.9, abs(sin(vP.x * 9.0) * sin(vP.y * 11.0)));
  vec3 color = c * (uKey * (0.18 + 0.82 * light) + uSky * 0.9) + uKey * shine * 0.22; color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));
  // A small soft shadow to the lower right.
  vec2 o = vec2(0.30, 0.38), back = vec2(o.x * vTurn.y + o.y * vTurn.x, o.y * vTurn.y - o.x * vTurn.x); float shade = (1.0 - smoothstep(0.55, 1.45, shape(vP - back, kind))) * 0.42 * (1.0 - inside);
  outColor = vec4(color * inside + uShade * shade, inside + shade) * vI.z;
}`,us={radius:78,height:30,inner:69},wr=s=>{let t=Math.min(s/us.inner,1);return 3+24*(t-.05*Math.sin(t*6*Math.PI))},Ro=`
precision highp float;
in vec2 aA; uniform vec4 uView, uSpot; uniform vec2 uTilt; out vec2 vP;   // uSpot: center of the bowl on the page
void main() { vP = vec2(aA.x * 104.0, aA.y * 82.0); vec2 s = uSpot.xy + vP - uView.xy; gl_Position = vec4(s.x / uView.z * 2.0 - 1.0, 1.0 - s.y / uView.w * 2.0, 0.0, 1.0); }`,Co=`
precision highp float;
in vec2 vP; uniform vec4 uView, uSpot, uWater; uniform vec2 uTilt; uniform vec4 uRings[8]; uniform float uNight, uSamples, uFlat; uniform vec3 uKey, uSky, uBounce, uShade, uStone, uFill, uLine, uPool;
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
vec3 rock(vec3 p, float wet) {
  float coarse = noise(p * 0.10 + 3.0), fine = noise(p * 0.55), grain = noise(p * 1.9);
  vec3 c = uStone * (0.80 + 0.26 * coarse + 0.20 * fine + 0.16 * (grain - 0.5)); c = mix(c, c * vec3(0.80, 0.90, 0.72), smoothstep(0.55, 0.85, coarse) * 0.45);
  c *= 1.0 - 0.35 * smoothstep(0.70, 0.78, noise(p * 0.8 + 9.0)); return c * mix(1.0, 0.52, wet);
}
vec3 bump(vec3 p, vec3 n) { float e = 0.7, a = noise(p * 0.55); return normalize(n + 0.55 * vec3(a - noise((p + vec3(e, 0, 0)) * 0.55), a - noise((p + vec3(0, e, 0)) * 0.55), a - noise((p + vec3(0, 0, e)) * 0.55))); }
float lit(vec3 p) { float s = 1.0; for (int i = 1; i < 9; i++) { vec3 q = p + L * (float(i) * 3.4); s = min(s, 0.5 + (q.y - stone(length(q.xz))) * 0.22); } return clamp(s, 0.0, 1.0); }
vec3 shadeRock(vec3 p, float wet) {
  vec3 n = bump(p, surface(p)); float r = length(p.xz), depth = r < INNER ? smoothstep(0.0, H, p.y) : 1.0;
  float ao = mix(0.55, 1.0, depth) * (r > R ? mix(0.42, 1.0, smoothstep(-2.0, 22.0, p.y)) : 1.0), l = max(dot(n, L), 0.0) * lit(p + n * 0.8);
  return rock(p, wet) * (uKey * l + mix(uBounce, uSky, n.y * 0.5 + 0.5) * ao);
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
// The clean style: what a line of sight meets, 0 nothing, 1 stone, 2 water, and how far the edge of the water is.
float met = 0.0, metDeep = 0.0, metOut = 0.0; vec2 metAt = vec2(0.0);
float oval(vec2 p, float y, float r) { p.y += y * uTilt.y; vec2 ab = vec2(r, r * uTilt.x); float f = length(p / ab), g = length(p / (ab * ab)); return f * (f - 1.0) / max(g, 1e-4); }
float pen(float d, float width) { return 1.0 - smoothstep(width * 0.5 - 0.35, width * 0.5 + 0.35, abs(d)); }
vec4 drawn(vec2 s) {
  vec4 c = vec4(0.0);
  if (met > 1.5) {
    float ring = 0.0, r = length(metAt) + 0.01; for (int i = 0; i < 8; i++) { vec4 w = uRings[i]; ring += pen(length(metAt - w.xy) - w.z * 34.0, 1.5) * w.w * exp(-w.z * 1.7); }
    ring += smoothstep(0.90, 0.985, sin(r * 0.42 - uWater.y * 5.0)) * uWater.w * exp(-r * 0.035);
    c = vec4(mix(uPool, vec3(1.0), clamp(ring, 0.0, 1.0) * 0.6), 1.0); c.rgb = mix(c.rgb, uLine, 1.0 - smoothstep(0.8, 1.7, metDeep));
  } else if (met > 0.5) c = vec4(mix(uFill, uLine, metOut < INNER ? 0.10 : 0.0), 1.0);
  float edge = 1e3; for (int i = 0; i < 7; i++) { float t = float(i) / 6.0; edge = min(edge, oval(s, H * t, mix(R + 4.6, R, t))); }
  float line = max(pen(edge + 0.9, 1.75), pen(oval(s, 27.5, INNER + 1.0), 1.4)); return mix(c, vec4(uLine, 1.0), line);
}
vec4 look(vec2 s, out float depthOut) {
  met = 0.0;
  float slope = uTilt.y / uTilt.x, z0 = s.y / uTilt.x; depthOut = 1.0; float level = uWater.x, y = H + 1.0; bool hit = false;
  // Down the line of sight, one pixel at a time, then closer in on the surface.
  for (int i = 0; i < 33; i++) { vec3 p = vec3(s.x, y, z0 + y * slope); if (y < stone(length(p.xz))) { hit = true; break; } y -= 1.0; if (y < 0.0) break; }
  if (hit) { float lo = y, hi = y + 1.0; for (int i = 0; i < 4; i++) { float m = 0.5 * (lo + hi); if (m < stone(length(vec2(s.x, z0 + m * slope)))) lo = m; else hi = m; } y = hi; }
  vec3 w = vec3(s.x, level, z0 + level * slope); float rw = length(w.xz);
  if (level > 3.2 && rw < INNER + 3.0 && stone(rw) < level && (!hit || y <= level + 0.02)) {
    float deep = level - stone(rw); met = 2.0; metDeep = deep / max(stone(rw + 0.5) - stone(rw - 0.5), 0.07); metAt = w.xz; if (uFlat > 0.999) { depthOut = 0.5 - ((uSpot.w + w.z - (uView.y + uView.w * 0.5) / uTilt.x) * uTilt.y + w.y * uTilt.x) / 8000.0; return vec4(0.0); }
    vec2 g = waves(w.xz) * smoothstep(0.0, 3.0, deep); vec3 n = normalize(vec3(-g.x, 2.4, -g.y)), v = vec3(0.0, uTilt.x, uTilt.y);
    // The bottom, seen through the bent line of sight.
    vec3 d = refract(-v, n, 0.752); d /= max(-d.y, 0.2); float h = level; vec3 b = w; for (int i = 0; i < 14; i++) { b = w + d * (level - h); if (h < stone(length(b.xz))) break; h -= 1.8; }
    b.y = max(stone(length(b.xz)), 2.0); float far = max(level - b.y, 0.0);
    vec3 bottom = shadeRock(b, 0.55) + uStone * uKey * caustic(b.xz + g * 5.0) * 0.55 * smoothstep(0.5, 5.0, far) * max(uWater.z, 0.35);
    vec3 tint = mix(vec3(0.10, 0.44, 0.56), vec3(0.05, 0.17, 0.42), uNight); vec3 c = mix(tint * (uSky * 0.9 + uKey * 0.18), bottom, exp(-far * vec3(0.150, 0.070, 0.050) - mix(vec3(0.42, 0.14, 0.06), vec3(0.75, 0.50, 0.25), uNight)));
    vec3 r = reflect(-v, n); float fresnel = 0.05 + 0.95 * pow(1.0 - max(dot(n, v), 0.0), 4.0);
    vec3 sky = mix(mix(vec3(0.72, 0.80, 0.86), vec3(0.93, 0.97, 1.0), clamp(r.y, 0.0, 1.0)), mix(vec3(0.05, 0.07, 0.12), vec3(0.34, 0.44, 0.68), pow(clamp(0.5 - r.x * 0.9 - r.z * 0.3, 0.0, 1.0), 2.0)), uNight);
    c = mix(c, sky, clamp(fresnel * 1.9, 0.0, 0.85));
    float glint = pow(max(dot(r, normalize(vec3(-0.22, 0.66, -0.72))), 0.0), 180.0); c += mix(vec3(1.0), vec3(0.75, 0.88, 1.15), uNight) * glint * 1.3;
    c = mix(c, c + uSky * 0.55, 1.0 - smoothstep(0.0, 1.1, deep));                               // the bright line where water meets stone
    float foam = uWater.w * smoothstep(13.0, 3.0, rw) * smoothstep(0.42, 0.75, noise(vec3(w.xz * 0.55, uWater.y * 5.0))); c = mix(c, vec3(0.92, 0.96, 1.0) * (uSky + uKey * 0.5), foam * 0.8);
    float depth = (uSpot.w + w.z - (uView.y + uView.w * 0.5) / uTilt.x) * uTilt.y + w.y * uTilt.x; depthOut = 0.5 - depth / 8000.0; return vec4(c, 1.0);
  }
  if (!hit) { vec2 q = (s - vec2(9.0, 8.0)) / vec2(1.0, uTilt.x); float a = (1.0 - smoothstep(R - 14.0, R + 16.0, length(q))) * 0.42 + (1.0 - smoothstep(R - 3.0, R + 9.0, length((s - vec2(2.0, 2.0)) / vec2(1.0, uTilt.x)))) * 0.25; return vec4(uShade, -max(a, 1e-4)); }
  vec3 p = vec3(s.x, y, z0 + y * slope); float r = length(p.xz); met = 1.0; metOut = r; float wet = r < INNER + 2.0 ? 1.0 - smoothstep(level, level + 3.0, p.y + 1.5 * noise(p * 0.3)) : 0.0;
  float depth = (uSpot.w + p.z - (uView.y + uView.w * 0.5) / uTilt.x) * uTilt.y + p.y * uTilt.x; depthOut = 0.5 - depth / 8000.0;
  if (uFlat > 0.999) return vec4(0.0);
  return vec4(shadeRock(p, wet * 0.8), 1.0);
}
void main() {
  vec4 sum = vec4(0.0), flat_ = vec4(0.0); float depth = 1.0, near = 1.0; float e = 0.5 / uSpot.z;
  for (int i = 0; i < 4; i++) { if (float(i) >= uSamples) break; vec2 o = vec2(i == 0 ? -0.375 : i == 1 ? 0.125 : i == 2 ? 0.375 : -0.125, i == 0 ? -0.125 : i == 1 ? -0.375 : i == 2 ? 0.125 : 0.375) * 2.0 * e; float d; vec4 c = look(vP + o, d); near = min(near, d); if (uFlat > 0.0) flat_ += drawn(vP + o);
    sum += c.a < 0.0 ? vec4(c.rgb * -c.a, -c.a) : vec4(pow(clamp(c.rgb / (1.0 + 0.10 * c.rgb), 0.0, 1.0), vec3(1.0 / 2.2)), 1.0); }
  if (uFlat > 0.0) sum = mix(sum, flat_, uFlat); if (sum.a < 0.004) discard; outColor = sum / uSamples; gl_FragDepth = near;
}`;var ds=1600,on=1400,fs=5e3,zc=["sweep","swirl","dive","scatter","wave","split"],kt=Math.PI*2,we=(s,t,e)=>{let i=Q((e-s)/(t-s),0,1);return i*i*(3-2*i)},k=(s=0,t=1)=>s+Math.random()*(t-s),Zt=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-e*i)),Ti=s=>s-kt*Math.round(s/kt);function Po(s,t,e,i,n){let r=t+"Speed",a=s[t]-e,o=s[r]||0;if(a===0&&o===0)return;let l=(o+i*a)*n,c=Math.exp(-i*n);o=(o-i*l)*c;let h=(a+l)*c;Math.abs(h)<.0012&&Math.abs(o)<.01&&(h=o=0),s[t]=e+h,s[r]=o,s.moving=!0}var Xn=(s,t,e,i)=>{let n=Zt(s,t,e,i);return Math.abs(n-t)<.0015?t:n},Sr=class{constructor(t){let e=br[t];Object.assign(this,{species:t,info:e,seed:k(0,100),sizeFactor:k(.95,1.05),scale:1,moving:!0,turnSide:Math.random()<.5?-1:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pitch:e.pitch,roll:0,mode:"fly",home:null,spot:null,wait:0,timeLeft:1,flightTime:1,maneuver:null,exit:null,fold:0,beatPhase:k(0,kt),beatSize:1,flare:0,legs:1,tail:.3,tailPitch:0,headYaw:0,headPitch:0,neck:0,puff:1,blink:0,gray:0,doze:0,peek:0,tuck:0,alpha:1,alphaTarget:1,crest:e.crest,sink:.3,gate:null,descent:null,stretch:0,move:"",moveTime:0,moveLength:1,moveSide:1,rest:k(1,14),meal:0,peckTime:0,peckGoal:null,lookYaw:k(-.5,.5),lookPitch:0,glanceTimer:k(0,1),stance:0,hop:0,spotSpeed:0,lastSpotHeight:0,flutter:0,glide:0,age:0,walk:0}),this.scale=e.pixels*this.sizeFactor}},ln=class{constructor(){this.birds=[],this.bits=[],this.heaps=[],this.time=0,this.bag=[],this.lastKind="",this.theme=Fe.songbirds,this.reduced=!1,this.pace=1,this.breath=!0,this.inAir=0,this.changed=!0,this.pointer={x:-1e4,y:-1e4,moved:0},this.view={left:0,top:0,width:1,height:1},this.windAngle=k(0,kt)}wind(t,e){let i=this.time,n=this.windAngle+.6*Math.sin(i*.13)+.3*Math.sin(i*.31+1.7),r=.5+.5*Math.sin((t*Math.cos(n)+e*Math.sin(n))*.004-i*1.5)*Math.sin(i*.7+t*.0011);return[Math.cos(n)*r,Math.sin(n)*r*.6,r]}chooseKind(t){let e=zc.filter(i=>i!==t&&i!==this.lastKind);return this.lastKind=e[Math.floor(Math.random()*e.length)]}nextSpecies(){if(!this.bag.length){this.bag=[...this.theme.birds];for(let t=this.bag.length-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[this.bag[t],this.bag[e]]=[this.bag[e],this.bag[t]]}}return this.bag.pop()}fits(t,e){return e.species!=null?t.species===e.species:this.theme.birds.includes(t.species)}goal(t){return t.beside||this.spotWorld(t.home,t.spot)}spotWorld(t,e){return[t.x+e.x,e.h||0,(t.y+e.y)/It]}settle(t,e,i={}){let n=new Map(e.map(d=>[d.key,d])),r=[];for(let d of t.birds){let m=d.spot&&n.get(d.spot.key);m&&this.fits(d,m)?(d.spot=m,n.delete(m.key)):r.push(d)}for(let d=r.length-1;d>=0;d--){let m=r[d];if(m.mode==="perch")for(let g of n.values()){if(!this.fits(m,g))continue;let v=this.spotWorld(t,g);if(Math.hypot(m.x-v[0],m.y-v[1],m.z-v[2])<5){this.soothe(m),m.spot=g,n.delete(g.key),r.splice(d,1);break}}}if(!n.size&&!r.length)return;let a=i.kind||this.chooseKind(t.lastKind);t.lastKind=a;let o=this.planFlight(a,t,i),l=(d,m,g,v)=>{let p=-1,f=g;for(let y=0;y<d.length;y++){let x=d[y];if(!x||!this.fits(x,v))continue;let S=Math.hypot(x.x-m[0],x.z-m[2],x.y-m[1])*k(.85,1.25);S<f&&(p=y,f=S)}return p},c=[...n.values()],h=[];if(!i.keepOrder)for(let d=c.length-1;d>0;d--){let m=Math.floor(Math.random()*(d+1));[c[d],c[m]]=[c[m],c[d]]}let u=this.birds.filter(d=>!d.home&&d.mode==="fly"&&d.alpha>.5);for(let d of c){let m=this.spotWorld(t,d),g=this.reduced?-1:l(r,m,1e9,d),v;g>=0?(v=r[g],r.splice(g,1)):!this.reduced&&t.visible&&!i.instant&&(g=l(u,m,620,d))>=0?(v=u[g],u.splice(g,1),this.adopt(v,t)):(v=this.callIn(t,d,o,i),h.push(v)),v&&(this.soothe(v),v.spot=d,(v.mode!=="perch"||!v.fresh)&&this.send(v,o,i),v.fresh=!1)}for(let d of r)this.release(d,o)}planFlight(t,e,i){let n=i.angle??k(0,kt),r=i.reach??Q(Math.max(e.width,90)*.55,60,170);return{kind:t,angle:n,strength:r*k(.75,1.45),turn:Math.random()<.5?-1:1,spin:k(3.5,6.5),climb:k(.7,1.5),cx:e.x+e.width/2,cz:(e.y+e.height/2)/It,straggler:0,order:0,exitAngle:i.exitAngle??(Math.random()<.5?Math.PI:0)+k(-.5,.5),enterSide:i.enterSide??0}}adopt(t,e){t.home=e,e.birds.push(t),t.exit=null}callIn(t,e,i,n){if(this.birds.length>=ds)return null;let r=new Sr(e.species??this.nextSpecies());this.birds.push(r),this.adopt(r,t),r.gray=e.gray||0,r.doze=e.doze||0;let[a,o,l]=this.spotWorld(t,e);if(this.reduced||n.instant||!t.visible||n.onSpot)return Object.assign(r,{x:a,y:o,z:l,mode:"perch",fold:n.onSpot?0:1,legs:0,yaw:e.yaw||0,fresh:!0,tuck:e.tuck||0}),this.reduced&&(r.alpha=0,r.alphaTarget=1),r;let c=this.view,h=a-c.left,u=i.enterSide||(h+k(-160,160)<c.width/2?-1:1);i.enterSide=i.enterSide||u;let d=r.scale*3+k(0,150);r.x=u<0?c.left-d:c.left+c.width+d,r.y=k(50,210),r.z=l+(k(-120,120)+Math.sin(i.angle)*160)/It;let m=l*It-c.top,g=Math.abs(a-r.x);return!n.grand&&m<g*.62&&(r.x=a+k(-190,190)+Math.cos(i.angle)*160,r.y=(m+d)/xe*.55+40,r.z=l-(m+d)*.55/It),r.vx=(a-r.x)*1.1,r.vy=0,r.vz=(l-r.z)*1.1,r.yaw=Math.atan2(r.vx,r.vz),r.pitch=0,r.fromAfar=!0,r}send(t,e,i={}){if(this.reduced)return;let[n,r,a]=this.goal(t),o=Math.hypot(n-t.x,r-t.y,a-t.z),l=Q((t.scale-21)/11,0,1),c=i.quick||0;e.order++;let h=.02+l*.09+k(0,.11),u=.52+o/1900+l*.06+k(0,.14);t.fromAfar&&(h=0,u=(i.grand?Q(.62+o/1500,.75,1.5):Q(.5+o/1900,.58,.9))+k(0,.14)+l*.05,t.fromAfar=!1),e.kind==="wave"&&(h+=Q((t.x-t.home.x)/Math.max(t.home.width,1),0,1)*.12),e.straggler<2&&e.order>4&&Math.random()<.1&&(e.straggler++,h+=k(.14,.26),u+=.08),c&&(h*=.3,u=ut(u,.34+o/1700,c)),i.delay&&(h+=i.delay(t.spot)),t.mode==="ready"?t.wait=Math.min(t.wait,h):(t.wait=t.mode==="perch"?h:0,t.mode=t.mode==="perch"?"ready":"fly");let d=Q(o/90,.35,1),m=n-t.x;t.descent=null,t.sink=ut(.34,.27,c)+l*.03+k(0,.04),t.gate=[-Math.sign(m||k(-1,1))*k(6,30)*d,k(20,34)*ut(1,.7,c)*(1+l*.2),-k(8,24)*d/It],t.timeLeft=t.flightTime=Math.max(u,t.sink+.24);let g=Q(o/200,.35,1.6);t.maneuver={kind:e.kind,angle:e.angle,strength:e.strength*g*k(.75,1.25)*(c?.4:1),turn:e.turn,spin:e.spin,climb:e.climb*k(.8,1.25),phase:k(-.35,.35),own:k(0,kt),side:Math.random()<.5?-1:1,cx:e.cx,cz:e.cz}}release(t,e){let i=t.home;if(i){let h=i.birds.indexOf(t);h>=0&&i.birds.splice(h,1)}if(this.soothe(t),t.home=null,t.spot=null,t.descent=null,this.reduced){t.mode="fade",t.alphaTarget=0;return}if(i&&!i.visible){t.mode="gone";return}let n=this.view,r=e.exitAngle+k(-.3,.3),o=(Math.cos(r)>=0?1:-1)>0?n.left+n.width+90:n.left-90,l=Math.abs(o-t.x);t.exit=[o,k(140,320),t.z+Math.sin(r)*l*.5-k(40,260)];let c=Q((t.scale-21)/11,0,1);t.wait=t.mode==="perch"?.01+c*.07+k(0,.12):0,t.mode=t.mode==="perch"?"ready":"fly",e.straggler<2&&Math.random()<.08&&t.wait&&(e.straggler++,t.wait+=k(.2,.4)),t.timeLeft=t.flightTime=.75+l/1250+k(0,.25),t.maneuver={kind:e.kind,angle:e.angle,strength:e.strength*1.5*k(.8,1.3),turn:e.turn,spin:e.spin,climb:e.climb,phase:k(-.35,.35),own:k(0,kt),side:Math.random()<.5?-1:1,cx:e.cx,cz:e.cz}}takeOff(t){let e=t.maneuver,i=k(150,230)*(t.exit?1.25:1)*Q(t.flightTime/.7,.45,1.1);t.mode="fly",t.vy+=i;let n=90,r=e.angle+k(-.3,.3);e.kind==="scatter"?(r=Math.atan2(t.z-e.cz,t.x-e.cx)+k(-.5,.5),n=250):e.kind==="swirl"?(r=Math.atan2(t.z-e.cz,t.x-e.cx)+e.turn*1.4,n=190):e.kind==="dive"&&(t.vy+=130,n=40),n*=Q(t.flightTime/.7,.3,1.1),t.vx+=Math.cos(r)*n,t.vz+=Math.sin(r)*n}detour(t,e){let i=t.maneuver,n=i.strength*e*e,r=[0,0,0];if(i.kind==="sweep")r[0]=Math.cos(i.angle)*n*1.7,r[2]=Math.sin(i.angle)*n*1.7,r[1]=n*.5;else if(i.kind==="swirl"){let a=i.angle+i.phase+i.turn*i.spin*(1-e);r[0]=Math.cos(a)*n*1.6,r[2]=Math.sin(a)*n*1.8,r[1]=n*.7}else i.kind==="dive"?(r[1]=n*2.5*i.climb,r[0]=Math.cos(i.own)*n*.35):i.kind==="scatter"?(r[0]=Math.cos(i.own)*n*1.9,r[2]=Math.sin(i.own)*n*1.9,r[1]=n*(.4+.6*i.climb)):i.kind==="wave"?(r[1]=n*(1+.9*Math.sin(e*9+t.x*.02)),r[2]=Math.sin(e*7+t.x*.015)*n*.9):(r[0]=-Math.sin(i.angle)*i.side*n*1.9,r[2]=Math.cos(i.angle)*i.side*n*1.9,r[1]=n*.6);return r}step(t){this.time+=t;let e=56,i=new Map,n=this.birds;this.inAir=0,this.odd=!this.odd,this.watchPointer(t);for(let r of n)if(r.mode==="fly"){this.inAir++;let a=Math.floor(r.x/e)*4096+Math.floor(r.z/e),o=i.get(a);o?o.push(r):i.set(a,[r])}this.busy=!1;for(let r=0;r<n.length;r++){let a=n[r];if(a.age+=t,a.moving=!1,a.mode==="ready"&&(a.wait-=t,a.wait<=0&&this.takeOff(a)),a.mode==="fly")this.fly(a,t,i,e,(r&1)===(this.odd?1:0)),a.moving=!0;else if(a.mode==="perch"&&a.home&&!a.home.visible){this.soothe(a);let c=this.spotWorld(a.home,a.spot);a.x=c[0],a.y=c[1],a.z=c[2],a.meal=0}else a.mode!=="gone"&&this.perch(a,t);a.alpha!==a.alphaTarget&&(a.alpha=Q(a.alpha+Math.sign(a.alphaTarget-a.alpha)*t/.22,0,1),a.moving=!0),a.mode==="fade"&&a.alpha<=0&&(a.mode="gone");let o=a.spot&&a.spot.gray||0,l=a.spot&&a.spot.doze||0;a.gray!==o&&(a.gray=Xn(a.gray,o,6,t),a.moving=!0),a.doze!==l&&(a.doze=Xn(a.doze,l,4,t),a.moving=!0),(a.moving||a.mode==="gone")&&(this.changed=!0,(a.mode==="fly"||a.mode==="ready"||a.mode==="perch"&&a.meal>0||a.hop||a.spot?.fly)&&(this.busy=!0))}this.stepBits(t),n.some(r=>r.mode==="gone")&&(this.birds=n.filter(r=>r.mode!=="gone"))}addSeeds(t,e,i=this.theme.seed){if(!this.reduced){for(let[n,r,a=0]of e){let o=i[Math.floor(Math.random()*i.length)];this.bits.length<on&&this.bits.push({control:t,x:n,z:r/It,y:a,ground:a,size:Ei[o]*k(.9,1.12),kind:hi[o],angle:k(0,kt),alpha:1,stretch:1,drop:k(8,24),age:0,seed:!0})}this.changed=!0}}clearSeeds(t){for(let e of this.bits)e.control===t&&e.seed&&(e.gone=!0)}splash(t,e,i,n,r){if(!this.reduced)for(let a=0;a<n&&this.bits.length<on;a++){let o=k(0,kt),l=k(.25,1)*r;this.bits.push({x:t,y:e,z:i,vx:Math.cos(o)*l*.6,vy:l*k(.8,1.5),vz:Math.sin(o)*l*.6,size:k(1,2.2),kind:hi.drop,angle:0,alpha:1,stretch:1,age:0,floor:e-2})}}stepBits(t){let e=this.bits;if(!e.length)return;let i=!1;e.some(n=>!n.seed||n.drop>0||n.gone)&&(this.busy=!0);for(let n of e)if(n.age+=t,n.seed)n.drop>0&&(n.fall=(n.fall||60)+900*t,n.drop=Math.max(0,n.drop-n.fall*t),this.changed=!0),n.gone?(n.alpha-=t/.12,this.changed=!0,n.alpha<=0&&(n.dead=i=!0)):(n.age>1.6&&!n.control.birds.some(r=>r.mode!=="perch"||r.meal>0)&&Math.random()<t*9||n.age>9)&&(n.gone=!0);else{this.changed=!0,n.vy-=640*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t;let r=n.vx,a=n.vz*It-n.vy*xe;n.angle=Math.atan2(a,r),n.stretch=1+Math.min(Math.hypot(r,a)/210,2.2),(n.y<n.floor||n.age>3)&&(n.dead=i=!0,n.onLand?.(n))}i&&(this.bits=e.filter(n=>!n.dead))}beginDescent(t,e){let i=t.sink,n=[t.x-e[0],Math.max(t.y-e[1],0),t.z-e[2]],r=[t.vx,t.vy,t.vz],a=n.map((o,l)=>l===1?Q(r[1]*i,-2.6*o,0):o<0?Q(r[l]*i,0,-2.6*o):Q(r[l]*i,-2.6*o,0));t.descent={rel:n,start:a,end:[0,-.35*n[1],0],T:i,t:0}}descend(t,e,i){let n=t.descent;n.t=Math.min(n.t+e,n.T),t.timeLeft=n.T-n.t;let r=n.t/n.T,a=(1+2*r)*(1-r)*(1-r),o=r*(1-r)*(1-r),l=r*r*(r-1),c=y=>n.rel[y]*a+n.start[y]*o+n.end[y]*l,h=i[0]+c(0),u=i[1]+c(1),d=i[2]+c(2),m=1/Math.max(e,.001),g=(h-t.x)*m,v=(d-t.z)*m,p=(g-t.vx)*m,f=(v-t.vz)*m;return t.x=h,t.z=d,t.y=u,t.vx=g,t.vy=0,t.vz=v,[p,f]}fly(t,e,i,n,r){let a=e>.012?2:1,o=e/a,l=0,c=0,h=0;if(r&&!t.descent){let W=0,F=0,J=0,Z=0,K=Math.floor(t.x/n),I=Math.floor(t.z/n),X=t.scale*1.7,et=t.x-K*n<n/2?-1:0,lt=t.z-I*n<n/2?-1:0;for(let ct=et;ct<et+2;ct++)for(let xt=lt;xt<lt+2;xt++){let Ut=i.get((K+ct)*4096+I+xt);if(Ut)for(let yt of Ut){if(yt===t)continue;let Mt=t.x-yt.x,te=t.y-yt.y,Ct=t.z-yt.z,B=Mt*Mt+te*te+Ct*Ct;if(B>X*X||B<1e-4)continue;let Me=Math.sqrt(B),vt=(1-Me/X)/Me;if(W+=Mt*vt,F+=te*vt,J+=Ct*vt,++Z>7)break}}t.pushX=W,t.pushY=F,t.pushZ=J}let u=t.pushX||0,d=t.pushY||0,m=t.pushZ||0,[g,v]=this.wind(t.x,t.z),p=!!t.home&&!t.aloft,f,y=0,x=0,S=0,w=p?this.goal(t):null,R=t.gate;if(p?(f=[w[0]+R[0],w[1]+R[1],w[2]+R[2]],y=-R[0]/t.sink,x=-R[1]/t.sink*.8,S=-R[2]/t.sink):t.aloft||(f=t.exit,y=Math.sign(f[0]-t.x)*620,x=40),t.aloft)[l,h]=this.circle(t,e);else if(t.descent)[l,h]=this.descend(t,e,w);else for(let W=0;W<a;W++){t.timeLeft-=o;let F=p?t.timeLeft-t.sink:t.timeLeft,J=p?t.flightTime-t.sink:t.flightTime,Z=Math.max(F,.07),K=Q(F/J,0,1),I=this.detour(t,K),X=we(.05,.4,F);l=6*(f[0]+I[0]-t.x-t.vx*Z)/(Z*Z)-2*(y-t.vx)/Z,c=6*(f[1]+I[1]-t.y-t.vy*Z)/(Z*Z)-2*(x-t.vy)/Z,h=6*(f[2]+I[2]-t.z-t.vz*Z)/(Z*Z)-2*(S-t.vz)/Z;let et=Math.hypot(l,c,h),lt=5200+9e3*(1-X)+Math.max(0,.9-t.flightTime)*9e3;if(et>lt){let Mt=lt/et;l*=Mt,c*=Mt,h*=Mt}l+=(u*2300+g*520)*X,c+=d*2300*X,h+=(m*2300+v*520)*X;let ct=p?w[1]+R[1]*.6:t.scale*.35;if(t.y<ct&&X>.2&&(c+=(ct-t.y)*420-Math.min(t.vy,0)*14),t.vx+=l*o,t.vy+=c*o,t.vz+=h*o,t.x+=t.vx*o,t.y+=t.vy*o,t.z+=t.vz*o,F>0)continue;if(!p)break;let xt=t.x-w[0],Ut=t.y-w[1],yt=(t.z-w[2])*It;if(Math.abs(xt)<60&&Ut>R[1]*.4&&Ut<R[1]*2.4&&yt<3&&yt>-60&&t.vy<30){this.beginDescent(t,w);break}t.timeLeft=t.sink}if(!p&&!t.aloft){let W=this.view,F=t.z*It-t.y*xe,J=70;if(t.x<W.left-J||t.x>W.left+W.width+J||F<W.top-J||F>W.top+W.height+J){t.mode="gone";return}t.timeLeft<=0&&(t.timeLeft=.4,t.exit=[t.x+Math.sign(t.vx||1)*500,t.y+40,t.z])}else p&&t.descent&&t.timeLeft<=0&&(t.mode="perch",t.descent=null,t.vx=t.vy=t.vz=0,t.move="",t.rest=k(1.5,12),t.stance=0,t.lastSpotHeight=t.spot.h||0,t.y=w[1],t.headYawSpeed=t.headPitchSpeed=0,t.lookYaw=k(-.6,.6),t.lookPitch=0,t.stepX=t.stepZ=0,t.beside||this.beginMeal(t));t.stretch=Zt(t.stretch,t.descent?.1:0,14,e);let A=Math.hypot(t.vx,t.vz),O=p?1-we(.1,.3,t.timeLeft):0,M=A>25?Math.atan2(t.vx,t.vz):t.yaw,E=p&&t.timeLeft<.16?t.spot.yaw||0:M;t.yaw=Ti(t.yaw+Ti(E-t.yaw)*(1-Math.exp(-e*(A>200?16:11))));let P=l*Math.cos(t.yaw)-h*Math.sin(t.yaw);t.roll=Zt(t.roll,Q(-P/1500,-1.15,1.15)*(1-O),11,e),t.pitch=Zt(t.pitch,ut(Q(Math.atan2(t.vy,A+60)*.75+.12,-.95,.95),.98,O),15,e),t.flare=Zt(t.flare,O,22,e);let N=t.flightTime-t.timeLeft,z=Q(.62+t.vy/260+(N<.25?.5:0)+O*.6,0,1.15),C=N>.3&&t.timeLeft>.32&&t.vy<60;t.glide=Zt(t.glide,C&&Math.sin(this.time*(t.scale>28?3.1:5.5)+t.seed)>(t.scale>28?0:.25)?1:0,14,e),t.beatSize=Zt(t.beatSize,ut(.55+.5*z,.05,t.glide),16,e),t.beatPhase+=kt*t.info.beat*(.78+.45*z)*e;let U=t.scale>28?0:t.glide*.35;t.fold=Zt(t.fold,Math.max(U,0),22,e),t.legs=Zt(t.legs,p&&t.timeLeft<.26?-1:1,18,e),t.tail=Zt(t.tail,.14+.62*O+Math.abs(t.roll)*.22+(N<.2?.3:0),14,e),t.tailPitch=Zt(t.tailPitch,-.1-.5*O,12,e),t.headYaw=Zt(t.headYaw,Q(-t.roll*.35,-.5,.5),10,e),t.headPitch=Zt(t.headPitch,-.08-.25*O,10,e),t.neck=Zt(t.neck,0,12,e),t.puff=Zt(t.puff,.92,10,e),t.tuck=Zt(t.tuck,0,14,e),t.blink=0,t.flutter=0,t.peek=0,t.hop=0,t.crest=Zt(t.crest,t.info.crest*ut(.45,1,O),8,e)}perch(t,e){let i=t.spot||{},n=i.fly?1:0,r=this.reduced;t.home&&t.spot&&t.mode==="perch"&&this.stay(t,i,e);let a=i.gray||0,o=Math.max(a,i.doze||0),l=i.doze&&t.seed%5<1.5,c=i.tuck||(i.doze&&!l?1:0),h=o||c,u=i.pitch??t.info.pitch,d=u,m=0,g=1,v=1.04,p=.07,f=t.info.tailUp,y=t.lookYaw,x=t.lookPitch,S=8.5,w=0,R=(i.yaw||0)+t.stance,A=9,O=t.meal>0&&t.mode==="perch"&&!h&&!r?this.dine(t,e):0;if(O===1){let z=t.peckDown;d=ut(u*.8,i.pitch?-.12:-.6,z),x=ut(-.25,i.pitch?-1.3:-1.05,z),y=0,S=22,f+=.14*z,A=20,R=t.peckYaw}else if(O===2)x=t.swallow-t.mealPause<.32?.38:t.lookPitch,y=t.swallow-t.mealPause<.25?0:t.lookYaw,S=12;else{!n&&!r&&this.idle(t,e,h,i);let z=t.move?Q(t.moveTime/t.moveLength,0,1):0,C=Math.sin(z*Math.PI)**2,U=we(0,.22,z)*(1-we(.78,1,z));if(t.move==="preen")y=ut(y,t.moveSide*2.2,U),x=ut(x,-.5+.13*Math.cos(z*kt*3),U),S=7.5,g=1-.06*U,v+=.05*U;else if(t.move==="fluff")v+=.15*C,p+=.18*C,g=1-.08*C;else if(t.move==="stretch")g=1-.4*C,d-=.22*C,p+=.28*C;else if(t.move==="snack"){let F=U*(.5-.5*Math.cos(z*kt*3));d=ut(u,-.35,F),x=-.85*F,y=0,S=14,A=12}else if(t.move==="flick")f+=.26*C;else if(t.move==="sip"){let F=we(.02,.2,z)*(1-we(.34,.5,z)),J=we(.45,.62,z)*(1-we(.85,1,z));d=u-(u+.62)*F+.12*J,x=-.95*F+.75*J,y=0,S=16}else if(t.move==="bathe"){let F=U*(.5+.5*Math.cos(z*kt*3+Math.PI));d=u-.75*U,x=-.5*F,g=1-.5*U,v+=.12*U,w=-.3*U,t.beatPhase+=kt*5.5*e,m=.1*U*Math.sin(z*kt*5)}else t.move==="shake"&&(m=.22*U*Math.sin(t.moveTime*44),v+=.18*U,g=1-.2*U,A=40);let W=t.move==="peek"?U:0;if(t.peek!==W&&(t.peek=Xn(t.peek,W,18,e),t.moving=!0),i.look&&(y=Q(Ti(-R)+t.lookYaw*.15,-1.6,1.6),x=.4),o){let F=t.info.long>1;y=Math.sin(t.seed*7)*.5,x=(F?-.3:-.55)+.25*t.peek,d=F?.72:d-.12,S=6}h&&(v=1.13+(t.move==="fluff"?.1*C:0)+(o&&!r&&this.breath?.03*Math.sin(this.time*(1.5+t.seed%1*.3)+t.seed):0))}if(t.tuck!==c&&(t.tuck=Xn(t.tuck,c,7,e),t.moving=!0),t.tuck>0){let z=t.seed%2<1?1:-1;y=ut(y,z*2.75,t.tuck),x=ut(x,-.35,t.tuck),d=ut(d,i.pitch??.35,t.tuck)}t.mode==="ready"&&(d-=.25,w=-.16,g=.8,v=.96,A=20);let M=Math.max(t.flutter,n);M>.02?(t.beatPhase+=kt*t.info.beat*1.15*e,t.beatSize=Zt(t.beatSize,n?.95:.8,10,e),g=Math.min(g,1-(1-(1-M)**2)),t.moving=!0):t.move==="bathe"&&(t.beatSize=.55,t.moving=!0),n&&(d=.35);let E=(z,C,U)=>{if(t[z]!==C){let W=t[z];t[z]=Xn(W,C,U,e),Math.abs(t[z]-W)>1e-5&&(t.moving=!0)}};E("fold",g,n?20:13),E("flare",n?.35:0,9),E("legs",n?-.8:0,20),E("stretch",w,t.mode==="ready"?20:11),E("tail",p+.4*M,14),E("tailPitch",f,13),E("puff",v,14),E("neck",Math.max(o*(t.info.long>1?.45:.8),t.tuck,.25),9),E("pitch",d,A),E("roll",m,A*1.6),E("crest",t.info.crest*(h?.6:1),6);let P=Ti(R-t.yaw);Math.abs(P)>.002?(t.yaw=Ti(t.yaw+P*(1-Math.exp(-e*(O===1?14:8)))),t.moving=!0):t.yaw=Ti(R),Po(t,"headYaw",Q(y,-2.8,2.8),S,e),Po(t,"headPitch",x,S,e);let N=o>.5||t.tuck>.5||t.blinkTime>0&&!r?1:0;t.blinkTime=Math.max(0,(t.blinkTime||0)-e),t.blink!==N&&(t.blink=N,t.moving=!0)}stay(t,e,i){let n=this.goal(t),r=n[0]+(t.stepX||0)-t.x,a=n[2]+(t.stepZ||0)-t.z,o=Math.hypot(r,a);if(e.glue)(o>.01||t.y!==n[1])&&(t.x+=r,t.z+=a,t.y=n[1],t.moving=!0);else{if(o>(e.reach||30))return this.send(t,this.planFlight(this.chooseKind(""),t.home,{reach:40}),{quick:1});if(o>.02){let u=Math.min(o,(26+o*7)*i);t.x+=r/o*u,t.z+=a/o*u,t.moving=!0,o>4?(t.walk+=u,t.hop=Math.abs(Math.sin(t.walk/t.scale*5.2))*t.scale*.05):t.hop*=.8}else t.hop&&(t.hop=t.hop<.05?0:t.hop*.7,t.moving=!0)}!e.glue&&t.y!==n[1]&&(t.y=Math.abs(t.y-n[1])<.02?n[1]:Zt(t.y,n[1],26,i),t.moving=!0);let l=e.h||0,c=(l-t.lastSpotHeight)/Math.max(i,.001);t.lastSpotHeight=l,t.spotSpeed=Math.abs(c)+Math.abs(t.spotSpeed)<.5?0:Zt(t.spotSpeed,c,14,i);let h=e.fly?1:Q((Math.abs(t.spotSpeed)-70)/120,0,.7);t.flutter=h===0&&t.flutter<.01?0:Zt(t.flutter,h,12,i)}beginMeal(t,e=k(0,.12)){let i=t.home.meal;if(!i||!t.home.feeds||this.reduced){t.meal=0;return}i.start??=this.time;let n=i.start+i.length;t.late=Math.random()<.25,t.meal=1,t.mealEnd=Math.max(this.time+Math.min(1.1,i.length),n+(t.late?k(.1,.6):k(-.28,.02)*i.length)),t.pecks=Math.floor(k(2,5)),t.peckLength=k(.28,.4),t.peckTime=-e,t.peckGoal=null,t.mealPause=0,t.peckDown=0,t.pecked=!1}endMeal(t){t.meal=0,t.peckDown=0,t.peckGoal=null,t.mealPause=0,t.stepX=t.stepZ=0,t.stance=0,t.rest=k(1.5,10)}dine(t,e){let i=t.home,n=i.meal;if(t.moving=!0,!i.feeds)return this.endMeal(t),0;if(t.mealPause>0){if(t.mealPause-=e,t.mealPause>0)return 2;if(this.time>t.mealEnd||!i.feeds)return this.endMeal(t),0;t.pecks=Math.floor(k(2,5)),t.peckLength=k(.28,.4),t.peckTime=0,t.peckGoal=null}if(!t.peckGoal){if(t.peckGoal=this.nextSeed(t),!t.peckGoal)return this.endMeal(t),0;let a=t.peckGoal,o=i.x+a.x-t.x,l=i.y/It+a.z-t.z,c=t.spot.yaw||0,h=t.spot.pitch?.18:t.info.long>1?.45:.75;t.peckYaw=Math.hypot(o,l)<4?c+t.stance:c+Q(Ti(Math.atan2(o,l)-c),-h,h)}t.peckTime+=e;let r=t.peckTime/t.peckLength;if(t.peckDown=r<0?0:we(0,.38,r)*(1-we(.58,1,r)),r>.45&&!t.pecked){t.pecked=!0;let a=t.peckGoal,o=n.total*(this.time-n.start)/n.length;!a.gone&&n.eaten<o&&(a.gone=!0,n.eaten++,Math.random()<.4&&a.kind!==hi.millet&&this.bits.push({x:i.x+a.x,y:a.y+2,z:i.y/It+a.z,vx:k(-40,40),vy:k(50,110),vz:k(-30,30),size:1.7,kind:hi.husk,angle:0,alpha:1,stretch:1,age:0,floor:a.y-1}))}return r<1||(t.peckTime=0,t.pecked=!1,t.peckGoal=null,t.peckLength=k(.28,.4),--t.pecks>0&&this.time<t.mealEnd+.3)?1:(t.mealPause=k(.45,.95)*Math.min(1,n.length/2),t.swallow=t.mealPause,t.lookYaw=Q((Math.random()<.5?-1:1)*k(.25,.95),-1,1),t.lookPitch=k(0,.15),Math.random()<.5&&(t.stance=k(-.28,.28),t.spot.glue||(t.stepX=k(-.1,.1)*t.scale,t.stepZ=k(-.07,.07)*t.scale)),2)}nextSeed(t){if(t.home.seedFor)return t.home.seedFor(t);let e=null,i=1e9,n=t.scale*1.55;for(let r of this.bits){if(!r.seed||r.gone||r.control!==t.home)continue;let a=Math.hypot(r.control.x+r.x-t.x,(r.control.y/It+r.z-t.z)*.8);if(a>n)continue;let o=a*k(.6,1.4)+(r.wanted&&r.wanted!==t&&r.wanted.peckGoal===r?n*.5:0);o<i&&(e=r,i=o)}return e&&(e.wanted=t),e}start(t,e,i){t.move=e,t.moveTime=0,t.moveLength=i,t.moveSide=Math.random()<.5?-1:1}idle(t,e,i,n){t.move&&(t.moving=!0,t.moveTime+=e,t.moveTime>=t.moveLength&&(t.move=""));let r=this.pointer;if(!i&&!n.look&&(t.glanceTimer-=e)<0){let c=r.x-t.x,h=r.y-(t.z*It-t.y*xe),u=c*c+h*h;if(t.glanceTimer=k(.7,2.2)*this.pace,u<28900&&u>64&&this.time-r.moved<5){let d=Ti(Math.atan2(c,h/It)-t.yaw);if(Math.abs(d)<2){let m=t.lookYaw+Q(Q(d,-1.5,1.5)-t.lookYaw,-1.2,1.2),g=t.home;Math.abs(m-t.lookYaw)>.3&&g&&this.time-(g.glancedAt||0)<.16?t.glanceTimer=k(.1,.5):Math.abs(m-t.lookYaw)>.3&&(g&&(g.glancedAt=this.time),t.lookYaw=m,t.lookPitch=.08,t.move==="preen"&&(t.move=""),t.watching=!0)}}else t.watching&&(t.watching=!1,t.lookYaw=k(-.6,.6),t.lookPitch=0)}if(t.move||(t.rest-=e)>0||this.pace>1&&this.time%6>2.2)return;let a=t.home,o=a?a.birds.reduce((c,h)=>c+(h.move&&h.move!=="shake"?1:0),0):0;if(a&&o>=Math.max(1,Math.round(a.birds.length*.12))){t.rest=k(.6,3);return}let l=Math.random();if(t.rest=k(7,22)*this.pace,Math.random()<.5&&(t.blinkTime=.13),n.wet)return t.rest=k(1.4,4.5),this.start(t,n.wet,n.wet==="sip"?k(1.3,1.7):k(1.2,1.6));if(n.snack&&l<.6)return t.rest=k(4,9)*this.pace,this.start(t,"snack",k(1.5,2));if(i)return l<.35?this.start(t,"fluff",k(1.2,1.7)):l<.75?this.start(t,"peek",k(1.4,2.4)):t.stance=k(-.25,.25);l<.46?(t.lookYaw=Q(t.lookYaw+(Math.random()<.5?-1:1)*k(.4,1.1),-1.1,1.1),t.lookPitch=k(-.12,.2)):l<.6?t.stance=k(-.35,.35):l<.76?this.start(t,"preen",k(1.8,2.8)):l<.88?this.start(t,"fluff",k(1,1.5)):l<.94?this.start(t,"stretch",k(1.1,1.5)):this.start(t,"flick",.7)}};/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Bc=0,Lo=1,Vc=2;var Kl=1,Hc=2,gi=3,Fi=0,De=1,Ye=2;var Ui=0,Rn=1,Io=2,No=3,Uo=4,Va=5,Ki=100,Gc=101,Wc=102,Do=103,ko=104,Xc=200,sr=201,qc=202,Yc=203,ia=204,Ln=205,Zc=206,$c=207,Jc=208,Kc=209,jc=210,Qc=211,th=212,eh=213,ih=214,nh=0,Ha=1,sh=2,Os=3,rh=4,ah=5,oh=6,lh=7,jl=0,ch=1,hh=2,Di=0,uh=1,dh=2,fh=3,ph=4,mh=5;var Ql=300,In=301,Nn=302,na=303,sa=304,rr=306,ra=1e3,ti=1001,aa=1002,Le=1003,Oo=1004;var Er=1005;var qe=1006,gh=1007;var Qn=1008;var ki=1009,vh=1010,xh=1011,Ga=1012,tc=1013,Ii=1014,Ni=1015,ts=1016,ec=1017,ic=1018,Qi=1020,yh=1021,ei=1023,_h=1024,Mh=1025,tn=1026,Un=1027,bh=1028,nc=1029,wh=1030,sc=1031,rc=1033,Tr=33776,Ar=33777,Rr=33778,Cr=33779,Fo=35840,zo=35841,Bo=35842,Vo=35843,Sh=36196,Ho=37492,Go=37496,Wo=37808,Xo=37809,qo=37810,Yo=37811,Zo=37812,$o=37813,Jo=37814,Ko=37815,jo=37816,Qo=37817,tl=37818,el=37819,il=37820,nl=37821,Pr=36492,sl=36494,rl=36495,Eh=36283,al=36284,ol=36285,ll=36286;var Fs=2300,zs=2301,Lr=2302,cl=2400,hl=2401,ul=2402;var ac=3e3,en=3001,Th=3200,Ah=3201,Rh=0,Ch=1,Ze="",ye="srgb",ii="srgb-linear",Wa="display-p3",ar="display-p3-linear",Bs="linear",ie="srgb",Vs="rec709",Hs="p3";var cn=7680;var dl=519,Ph=512,Lh=513,Ih=514,Nh=515,Uh=516,Dh=517,kh=518,Oh=519,oa=35044,oc=35048;var es="300 es",la=1035,yi=2e3,Gs=2001,zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ir=Math.PI/180,ca=180/Math.PI;function Oi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Se[s&255]+Se[s>>8&255]+Se[s>>16&255]+Se[s>>24&255]+"-"+Se[t&255]+Se[t>>8&255]+"-"+Se[t>>16&15|64]+Se[t>>24&255]+"-"+Se[e&63|128]+Se[e>>8&255]+"-"+Se[e>>16&255]+Se[e>>24&255]+Se[i&255]+Se[i>>8&255]+Se[i>>16&255]+Se[i>>24&255]).toLowerCase()}function Ue(s,t,e){return Math.max(t,Math.min(e,s))}function Fh(s,t){return(s%t+t)%t}function Nr(s,t,e){return(1-e)*s+e*t}function fl(s){return(s&s-1)===0&&s!==0}function ha(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function xi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Qt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var $t=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class s{constructor(t,e,i,n,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],m=i[5],g=i[8],v=n[0],p=n[3],f=n[6],y=n[1],x=n[4],S=n[7],w=n[2],R=n[5],A=n[8];return r[0]=a*v+o*y+l*w,r[3]=a*p+o*x+l*R,r[6]=a*f+o*S+l*A,r[1]=c*v+h*y+u*w,r[4]=c*p+h*x+u*R,r[7]=c*f+h*S+u*A,r[2]=d*v+m*y+g*w,r[5]=d*p+m*x+g*R,r[8]=d*f+m*S+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,m=c*r-a*l,g=e*u+i*d+n*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=d*v,t[4]=(h*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=m*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ur.makeScale(t,e)),this}rotate(t){return this.premultiply(Ur.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ur.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ur=new Vt;function lc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ws(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function zh(){let s=Ws("canvas");return s.style.display="block",s}var pl={};function Kn(s){s in pl||(pl[s]=!0,console.warn(s))}var ml=new Vt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),gl=new Vt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ps={[ii]:{transfer:Bs,primaries:Vs,toReference:s=>s,fromReference:s=>s},[ye]:{transfer:ie,primaries:Vs,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ar]:{transfer:Bs,primaries:Hs,toReference:s=>s.applyMatrix3(gl),fromReference:s=>s.applyMatrix3(ml)},[Wa]:{transfer:ie,primaries:Hs,toReference:s=>s.convertSRGBToLinear().applyMatrix3(gl),fromReference:s=>s.applyMatrix3(ml).convertLinearToSRGB()}},Bh=new Set([ii,ar]),Kt={enabled:!0,_workingColorSpace:ii,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(s){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!s},get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Bh.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let i=ps[t].toReference,n=ps[e].fromReference;return n(i(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return ps[s].primaries},getTransfer:function(s){return s===Ze?Bs:ps[s].transfer}};function Cn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Dr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var hn,Xs=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hn===void 0&&(hn=Ws("canvas")),hn.width=t.width,hn.height=t.height;let i=hn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=hn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ws("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cn(e[i]/255)*255):e[i]=Cn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vh=0,qs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=Oi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(kr(n[a].image)):r.push(kr(n[a]))}else r=kr(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function kr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xs.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hh=0,ni=class s extends zi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=ti,n=ti,r=qe,a=Qn,o=ei,l=ki,c=s.DEFAULT_ANISOTROPY,h=Ze){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Oi(),this.name="",this.source=new qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Kn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===en?ye:Ze),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ql)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ra:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ra:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Kn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ye?en:ac}set encoding(t){Kn("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===en?ye:Ze}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=Ql;ni.DEFAULT_ANISOTROPY=1;var ae=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],v=l[2],p=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,S=(m+1)/2,w=(f+1)/2,R=(h+d)/4,A=(u+v)/4,O=(g+p)/4;return x>S&&x>w?x<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(x),n=R/i,r=A/i):S>w?S<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(S),i=R/n,r=O/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=A/r,n=O/r),this.set(i,n,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+m+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ua=class extends zi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let n={width:t,height:e,depth:1};i.encoding!==void 0&&(Kn("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===en?ye:Ze),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new ni(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new qs(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends ua{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ys=class extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Le,this.minFilter=Le,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var da=class extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Le,this.minFilter=Le,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==m||h!==g){let p=1-o,f=l*d+c*m+h*g+u*v,y=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let w=Math.sqrt(x),R=Math.atan2(w,f*y);p=Math.sin(p*R)/w,o=Math.sin(o*R)/w}let S=o*y;if(l=l*p+d*S,c=c*p+m*S,h=h*p+g*S,u=u*p+v*S,p===1-o){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*m-c*d,t[e+1]=l*g+h*d+c*u-o*m,t[e+2]=c*g+h*m+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),m=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e!==!1&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-n)*m}else if(i>o&&i>u){let m=2*Math.sqrt(1+i-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(n+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-i-u);this._w=(r-c)/m,this._x=(n+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-i-o);this._w=(a-n)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*n+e*this._y,this._z=m*r+e*this._z,this.normalize(),this._onChangeCallback(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),n=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(n),i*Math.sin(r),i*Math.cos(r),e*Math.sin(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Or.copy(this).projectOnVector(t),this.sub(Or)}reflect(t){return this.sub(Or.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Or=new V,vl=new Bi,nn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ke.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ke.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ke.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ke):Ke.fromBufferAttribute(r,a),Ke.applyMatrix4(t.matrixWorld),this.expandByPoint(Ke);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ms.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ms.copy(i.boundingBox)),ms.applyMatrix4(t.matrixWorld),this.union(ms)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ke),Ke.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qn),gs.subVectors(this.max,qn),un.subVectors(t.a,qn),dn.subVectors(t.b,qn),fn.subVectors(t.c,qn),Ai.subVectors(dn,un),Ri.subVectors(fn,dn),qi.subVectors(un,fn);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-qi.z,qi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,qi.z,0,-qi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-qi.y,qi.x,0];return!Fr(e,un,dn,fn,gs)||(e=[1,0,0,0,1,0,0,0,1],!Fr(e,un,dn,fn,gs))?!1:(vs.crossVectors(Ai,Ri),e=[vs.x,vs.y,vs.z],Fr(e,un,dn,fn,gs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ke).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ke).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ui=[new V,new V,new V,new V,new V,new V,new V,new V],Ke=new V,ms=new nn,un=new V,dn=new V,fn=new V,Ai=new V,Ri=new V,qi=new V,qn=new V,gs=new V,vs=new V,Yi=new V;function Fr(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Yi.fromArray(s,r);let o=n.x*Math.abs(Yi.x)+n.y*Math.abs(Yi.y)+n.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),h=i.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Gh=new nn,Yn=new V,zr=new V,is=class{constructor(t=new V,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Gh.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yn.subVectors(t,this.center);let e=Yn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Yn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yn.copy(t.center).add(zr)),this.expandByPoint(Yn.copy(t.center).sub(zr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new V,Br=new V,xs=new V,Ci=new V,Vr=new V,ys=new V,Hr=new V,fa=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Br.copy(t).add(e).multiplyScalar(.5),xs.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(Br);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xs),o=Ci.dot(this.direction),l=-Ci.dot(xs),c=Ci.lengthSq(),h=Math.abs(1-a*a),u,d,m,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Br).addScaledVector(xs,d),m}intersectSphere(t,e){di.subVectors(t.center,this.origin);let i=di.dot(this.direction),n=di.dot(di)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,i,n,r){Vr.subVectors(e,t),ys.subVectors(i,t),Hr.crossVectors(Vr,ys);let a=this.direction.dot(Hr),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ci.subVectors(this.origin,t);let l=o*this.direction.dot(ys.crossVectors(Ci,ys));if(l<0)return null;let c=o*this.direction.dot(Vr.cross(Ci));if(c<0||l+c>a)return null;let h=-o*Ci.dot(Hr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class s{constructor(t,e,i,n,r,a,o,l,c,h,u,d,m,g,v,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,m,g,v,p)}set(t,e,i,n,r,a,o,l,c,h,u,d,m,g,v,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=n,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/pn.setFromMatrixColumn(t,0).length(),r=1/pn.setFromMatrixColumn(t,1).length(),a=1/pn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,m=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,m=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,m=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,m=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-m,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wh,t,Xh)}lookAt(t,e,i){let n=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),Pi.crossVectors(i,ze),Pi.lengthSq()===0&&(Math.abs(i.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),Pi.crossVectors(i,ze)),Pi.normalize(),_s.crossVectors(ze,Pi),n[0]=Pi.x,n[4]=_s.x,n[8]=ze.x,n[1]=Pi.y,n[5]=_s.y,n[9]=ze.y,n[2]=Pi.z,n[6]=_s.z,n[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],m=i[13],g=i[2],v=i[6],p=i[10],f=i[14],y=i[3],x=i[7],S=i[11],w=i[15],R=n[0],A=n[4],O=n[8],M=n[12],E=n[1],P=n[5],N=n[9],z=n[13],C=n[2],U=n[6],W=n[10],F=n[14],J=n[3],Z=n[7],K=n[11],I=n[15];return r[0]=a*R+o*E+l*C+c*J,r[4]=a*A+o*P+l*U+c*Z,r[8]=a*O+o*N+l*W+c*K,r[12]=a*M+o*z+l*F+c*I,r[1]=h*R+u*E+d*C+m*J,r[5]=h*A+u*P+d*U+m*Z,r[9]=h*O+u*N+d*W+m*K,r[13]=h*M+u*z+d*F+m*I,r[2]=g*R+v*E+p*C+f*J,r[6]=g*A+v*P+p*U+f*Z,r[10]=g*O+v*N+p*W+f*K,r[14]=g*M+v*z+p*F+f*I,r[3]=y*R+x*E+S*C+w*J,r[7]=y*A+x*P+S*U+w*Z,r[11]=y*O+x*N+S*W+w*K,r[15]=y*M+x*z+S*F+w*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],g=t[3],v=t[7],p=t[11],f=t[15];return g*(+r*l*u-n*c*u-r*o*d+i*c*d+n*o*m-i*l*m)+v*(+e*l*m-e*c*d+r*a*d-n*a*m+n*c*h-r*l*h)+p*(+e*c*u-e*o*m-r*a*u+i*a*m+r*o*h-i*c*h)+f*(-n*o*h-e*l*u+e*o*d+n*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],g=t[12],v=t[13],p=t[14],f=t[15],y=u*p*c-v*d*c+v*l*m-o*p*m-u*l*f+o*d*f,x=g*d*c-h*p*c-g*l*m+a*p*m+h*l*f-a*d*f,S=h*v*c-g*u*c+g*o*m-a*v*m-h*o*f+a*u*f,w=g*u*l-h*v*l-g*o*d+a*v*d+h*o*p-a*u*p,R=e*y+i*x+n*S+r*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/R;return t[0]=y*A,t[1]=(v*d*r-u*p*r-v*n*m+i*p*m+u*n*f-i*d*f)*A,t[2]=(o*p*r-v*l*r+v*n*c-i*p*c-o*n*f+i*l*f)*A,t[3]=(u*l*r-o*d*r-u*n*c+i*d*c+o*n*m-i*l*m)*A,t[4]=x*A,t[5]=(h*p*r-g*d*r+g*n*m-e*p*m-h*n*f+e*d*f)*A,t[6]=(g*l*r-a*p*r-g*n*c+e*p*c+a*n*f-e*l*f)*A,t[7]=(a*d*r-h*l*r+h*n*c-e*d*c-a*n*m+e*l*m)*A,t[8]=S*A,t[9]=(g*u*r-h*v*r-g*i*m+e*v*m+h*i*f-e*u*f)*A,t[10]=(a*v*r-g*o*r+g*i*c-e*v*c-a*i*f+e*o*f)*A,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*m-e*o*m)*A,t[12]=w*A,t[13]=(h*v*n-g*u*n+g*i*d-e*v*d-h*i*p+e*u*p)*A,t[14]=(g*o*n-a*v*n-g*i*l+e*v*l+a*i*p-e*o*p)*A,t[15]=(a*u*n-h*o*n+h*i*l-e*u*l-a*i*d+e*o*d)*A,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,m=r*h,g=r*u,v=a*h,p=a*u,f=o*u,y=l*c,x=l*h,S=l*u,w=i.x,R=i.y,A=i.z;return n[0]=(1-(v+f))*w,n[1]=(m+S)*w,n[2]=(g-x)*w,n[3]=0,n[4]=(m-S)*R,n[5]=(1-(d+f))*R,n[6]=(p+y)*R,n[7]=0,n[8]=(g+x)*A,n[9]=(p-y)*A,n[10]=(1-(d+v))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=pn.set(n[0],n[1],n[2]).length(),a=pn.set(n[4],n[5],n[6]).length(),o=pn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],je.copy(this);let c=1/r,h=1/a,u=1/o;return je.elements[0]*=c,je.elements[1]*=c,je.elements[2]*=c,je.elements[4]*=h,je.elements[5]*=h,je.elements[6]*=h,je.elements[8]*=u,je.elements[9]*=u,je.elements[10]*=u,e.setFromRotationMatrix(je),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=yi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),m,g;if(o===yi)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Gs)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=yi){let l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(a-r),d=(e+t)*c,m=(i+n)*h,g,v;if(o===yi)g=(a+r)*u,v=-2*u;else if(o===Gs)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},pn=new V,je=new Te,Wh=new V(0,0,0),Xh=new V(1,1,1),Pi=new V,_s=new V,ze=new V,xl=new Te,yl=new Bi,Zs=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],m=n[10];switch(e){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yl.setFromEuler(this),this.setFromQuaternion(yl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zs.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qh=0,_l=new V,mn=new Bi,fi=new Te,Ms=new V,Zn=new V,Yh=new V,Zh=new Bi,Ml=new V(1,0,0),bl=new V(0,1,0),wl=new V(0,0,1),$h={type:"added"},Jh={type:"removed"},si=class s extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new V,e=new Zs,i=new Bi,n=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Te},normalMatrix:{value:new Vt}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mn.setFromAxisAngle(t,e),this.quaternion.multiply(mn),this}rotateOnWorldAxis(t,e){return mn.setFromAxisAngle(t,e),this.quaternion.premultiply(mn),this}rotateX(t){return this.rotateOnAxis(Ml,t)}rotateY(t){return this.rotateOnAxis(bl,t)}rotateZ(t){return this.rotateOnAxis(wl,t)}translateOnAxis(t,e){return _l.copy(t).applyQuaternion(this.quaternion),this.position.add(_l.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ml,t)}translateY(t){return this.translateOnAxis(bl,t)}translateZ(t){return this.translateOnAxis(wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ms.copy(t):Ms.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Zn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Zn,Ms,this.up):fi.lookAt(Ms,Zn,this.up),this.quaternion.setFromRotationMatrix(fi),n&&(fi.extractRotation(n.matrixWorld),mn.setFromRotationMatrix(fi),this.quaternion.premultiply(mn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent($h)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jh)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e){let i=[];this[t]===e&&i.push(this);for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectsByProperty(t,e);a.length>0&&(i=i.concat(a))}return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zn,t,Yh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zn,Zh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++){let o=n[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};si.DEFAULT_UP=new V(0,1,0);si.DEFAULT_MATRIX_AUTO_UPDATE=!0;si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qe=new V,pi=new V,Gr=new V,mi=new V,gn=new V,vn=new V,Sl=new V,Wr=new V,Xr=new V,qr=new V,bs=!1,En=class s{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Qe.subVectors(t,e),n.cross(Qe);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Qe.subVectors(n,e),pi.subVectors(i,e),Gr.subVectors(t,e);let a=Qe.dot(Qe),o=Qe.dot(pi),l=Qe.dot(Gr),c=pi.dot(pi),h=pi.dot(Gr),u=a*c-o*o;if(u===0)return r.set(-2,-1,-1);let d=1/u,m=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,mi),mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getUV(t,e,i,n,r,a,o,l){return bs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),bs=!0),this.getInterpolation(t,e,i,n,r,a,o,l)}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,mi),l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l}static isFrontFacing(t,e,i,n){return Qe.subVectors(i,e),pi.subVectors(t,e),Qe.cross(pi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qe.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Qe.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,n,r){return bs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),bs=!0),s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;gn.subVectors(n,i),vn.subVectors(r,i),Wr.subVectors(t,i);let l=gn.dot(Wr),c=vn.dot(Wr);if(l<=0&&c<=0)return e.copy(i);Xr.subVectors(t,n);let h=gn.dot(Xr),u=vn.dot(Xr);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(gn,a);qr.subVectors(t,r);let m=gn.dot(qr),g=vn.dot(qr);if(g>=0&&m<=g)return e.copy(r);let v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(vn,o);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return Sl.subVectors(r,n),o=(u-h)/(u-h+(m-g)),e.copy(n).addScaledVector(Sl,o);let f=1/(p+v+d);return a=v*f,o=d*f,e.copy(i).addScaledVector(gn,a).addScaledVector(vn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ws={h:0,s:0,l:0};function Yr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Kt.workingColorSpace){if(t=Fh(t,1),e=Ue(e,0,1),i=Ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Yr(a,r,t+1/3),this.g=Yr(a,r,t),this.b=Yr(a,r,t-1/3)}return Kt.toWorkingColorSpace(this,n),this}setStyle(t,e=ye){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){let i=cc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return Kt.fromWorkingColorSpace(Ee.copy(this),t),Math.round(Ue(Ee.r*255,0,255))*65536+Math.round(Ue(Ee.g*255,0,255))*256+Math.round(Ue(Ee.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Ee.copy(this),e);let i=Ee.r,n=Ee.g,r=Ee.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=ye){Kt.fromWorkingColorSpace(Ee.copy(this),t);let e=Ee.r,i=Ee.g,n=Ee.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(ws);let i=Nr(Li.h,ws.h,e),n=Nr(Li.s,ws.s,e),r=Nr(Li.l,ws.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ee=new qt;qt.NAMES=cc;var Kh=0,Dn=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Rn,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=Ln,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cn,this.stencilZFail=cn,this.stencilZPass=cn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rn&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ia&&(i.blendSrc=this.blendSrc),this.blendDst!==Ln&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Js=class extends Dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var he=new V,Ss=new $t,_e=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=oa,this.updateRange={offset:0,count:-1},this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ss.fromBufferAttribute(this,e),Ss.applyMatrix3(t),this.setXY(e,Ss.x,Ss.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)he.fromBufferAttribute(this,e),he.applyMatrix3(t),this.setXYZ(e,he.x,he.y,he.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)he.fromBufferAttribute(this,e),he.applyMatrix4(t),this.setXYZ(e,he.x,he.y,he.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)he.fromBufferAttribute(this,e),he.applyNormalMatrix(t),this.setXYZ(e,he.x,he.y,he.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)he.fromBufferAttribute(this,e),he.transformDirection(t),this.setXYZ(e,he.x,he.y,he.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=xi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Qt(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),i=Qt(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),i=Qt(i,this.array),n=Qt(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),i=Qt(i,this.array),n=Qt(n,this.array),r=Qt(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oa&&(t.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(t.updateRange=this.updateRange),t}};var Ks=class extends _e{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var js=class extends _e{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var _i=class extends _e{constructor(t,e,i){super(new Float32Array(t),e,i)}};var jh=0,Xe=new Te,Zr=new si,xn=new V,Be=new nn,$n=new nn,me=new V,Vi=class s extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lc(t)?js:Ks)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Vt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xe.makeRotationFromQuaternion(t),this.applyMatrix4(Xe),this}rotateX(t){return Xe.makeRotationX(t),this.applyMatrix4(Xe),this}rotateY(t){return Xe.makeRotationY(t),this.applyMatrix4(Xe),this}rotateZ(t){return Xe.makeRotationZ(t),this.applyMatrix4(Xe),this}translate(t,e,i){return Xe.makeTranslation(t,e,i),this.applyMatrix4(Xe),this}scale(t,e,i){return Xe.makeScale(t,e,i),this.applyMatrix4(Xe),this}lookAt(t){return Zr.lookAt(t),Zr.updateMatrix(),this.applyMatrix4(Zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xn).negate(),this.translate(xn.x,xn.y,xn.z),this}setFromPoints(t){let e=[];for(let i=0,n=t.length;i<n;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new _i(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Be.setFromBufferAttribute(r),this.morphTargetsRelative?(me.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(me),me.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(me)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$n.setFromBufferAttribute(o),this.morphTargetsRelative?(me.addVectors(Be.min,$n.min),Be.expandByPoint(me),me.addVectors(Be.max,$n.max),Be.expandByPoint(me)):(Be.expandByPoint($n.min),Be.expandByPoint($n.max))}Be.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)me.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(me));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)me.fromBufferAttribute(o,c),l&&(xn.fromBufferAttribute(t,c),me.add(xn)),n=Math.max(n,i.distanceToSquared(me))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,n=e.position.array,r=e.normal.array,a=e.uv.array,o=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<o;E++)c[E]=new V,h[E]=new V;let u=new V,d=new V,m=new V,g=new $t,v=new $t,p=new $t,f=new V,y=new V;function x(E,P,N){u.fromArray(n,E*3),d.fromArray(n,P*3),m.fromArray(n,N*3),g.fromArray(a,E*2),v.fromArray(a,P*2),p.fromArray(a,N*2),d.sub(u),m.sub(u),v.sub(g),p.sub(g);let z=1/(v.x*p.y-p.x*v.y);isFinite(z)&&(f.copy(d).multiplyScalar(p.y).addScaledVector(m,-v.y).multiplyScalar(z),y.copy(m).multiplyScalar(v.x).addScaledVector(d,-p.x).multiplyScalar(z),c[E].add(f),c[P].add(f),c[N].add(f),h[E].add(y),h[P].add(y),h[N].add(y))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let E=0,P=S.length;E<P;++E){let N=S[E],z=N.start,C=N.count;for(let U=z,W=z+C;U<W;U+=3)x(i[U+0],i[U+1],i[U+2])}let w=new V,R=new V,A=new V,O=new V;function M(E){A.fromArray(r,E*3),O.copy(A);let P=c[E];w.copy(P),w.sub(A.multiplyScalar(A.dot(P))).normalize(),R.crossVectors(O,P);let z=R.dot(h[E])<0?-1:1;l[E*4]=w.x,l[E*4+1]=w.y,l[E*4+2]=w.z,l[E*4+3]=z}for(let E=0,P=S.length;E<P;++E){let N=S[E],z=N.start,C=N.count;for(let U=z,W=z+C;U<W;U+=3)M(i[U+0]),M(i[U+1]),M(i[U+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let n=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)me.fromBufferAttribute(t,e),me.normalize(),t.setXYZ(e,me.x,me.y,me.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[m++]}return new _e(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=t(d,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},El=new Te,Zi=new fa,Es=new is,Tl=new V,yn=new V,_n=new V,Mn=new V,$r=new V,Ts=new V,As=new $t,Rs=new $t,Cs=new $t,Al=new V,Rl=new V,Cl=new V,Ps=new V,Ls=new V,He=class extends si{constructor(t=new Vi,e=new Js){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Ts.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&($r.fromBufferAttribute(u,t),a?Ts.addScaledVector($r,h):Ts.addScaledVector($r.sub(e),h))}e.add(Ts)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Es.copy(i.boundingSphere),Es.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(Es.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Es,Tl)===null||Zi.origin.distanceToSquared(Tl)>(t.far-t.near)**2))&&(El.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(El),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let p=d[g],f=a[p.materialIndex],y=Math.max(p.start,m.start),x=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let S=y,w=x;S<w;S+=3){let R=o.getX(S),A=o.getX(S+1),O=o.getX(S+2);n=Is(this,f,t,i,c,h,u,R,A,O),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){let y=o.getX(p),x=o.getX(p+1),S=o.getX(p+2);n=Is(this,a,t,i,c,h,u,y,x,S),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let p=d[g],f=a[p.materialIndex],y=Math.max(p.start,m.start),x=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=y,w=x;S<w;S+=3){let R=S,A=S+1,O=S+2;n=Is(this,f,t,i,c,h,u,R,A,O),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){let y=p,x=p+1,S=p+2;n=Is(this,a,t,i,c,h,u,y,x,S),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function Qh(s,t,e,i,n,r,a,o){let l;if(t.side===De?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Fi,o),l===null)return null;Ls.copy(o),Ls.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ls);return c<e.near||c>e.far?null:{distance:c,point:Ls.clone(),object:s}}function Is(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,yn),s.getVertexPosition(l,_n),s.getVertexPosition(c,Mn);let h=Qh(s,t,e,i,yn,_n,Mn,Ps);if(h){n&&(As.fromBufferAttribute(n,o),Rs.fromBufferAttribute(n,l),Cs.fromBufferAttribute(n,c),h.uv=En.getInterpolation(Ps,yn,_n,Mn,As,Rs,Cs,new $t)),r&&(As.fromBufferAttribute(r,o),Rs.fromBufferAttribute(r,l),Cs.fromBufferAttribute(r,c),h.uv1=En.getInterpolation(Ps,yn,_n,Mn,As,Rs,Cs,new $t),h.uv2=h.uv1),a&&(Al.fromBufferAttribute(a,o),Rl.fromBufferAttribute(a,l),Cl.fromBufferAttribute(a,c),h.normal=En.getInterpolation(Ps,yn,_n,Mn,Al,Rl,Cl,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};En.getNormal(yn,_n,Mn,u.normal),h.face=u}return h}var ns=class s extends Vi{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new _i(c,3)),this.setAttribute("normal",new _i(h,3)),this.setAttribute("uv",new _i(u,2));function g(v,p,f,y,x,S,w,R,A,O,M){let E=S/A,P=w/O,N=S/2,z=w/2,C=R/2,U=A+1,W=O+1,F=0,J=0,Z=new V;for(let K=0;K<W;K++){let I=K*P-z;for(let X=0;X<U;X++){let et=X*E-N;Z[v]=et*y,Z[p]=I*x,Z[f]=C,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[p]=0,Z[f]=R>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(X/A),u.push(1-K/O),F+=1}}for(let K=0;K<O;K++)for(let I=0;I<A;I++){let X=d+I+U*K,et=d+I+U*(K+1),lt=d+(I+1)+U*(K+1),ct=d+(I+1)+U*K;l.push(X,et,ct),l.push(et,lt,ct),J+=6}o.addGroup(m,J,M),m+=J,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function kn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Pe(s){let t={};for(let e=0;e<s.length;e++){let i=kn(s[e]);for(let n in i)t[n]=i[n]}return t}function tu(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function hc(s){return s.getRenderTarget()===null?s.outputColorSpace:Kt.workingColorSpace}var eu={clone:kn,merge:Pe},iu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends Dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iu,this.fragmentShader=nu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kn(t.uniforms),this.uniformsGroups=tu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},On=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ve=class extends On{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ir*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},bn=-90,wn=1,pa=class extends si{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ve(bn,wn,t,e);n.layers=this.layers,this.add(n);let r=new Ve(bn,wn,t,e);r.layers=this.layers,this.add(r);let a=new Ve(bn,wn,t,e);a.layers=this.layers,this.add(a);let o=new Ve(bn,wn,t,e);o.layers=this.layers,this.add(o);let l=new Ve(bn,wn,t,e);l.layers=this.layers,this.add(l);let c=new Ve(bn,wn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===yi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Qs=class extends ni{constructor(t,e,i,n,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:In,super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ma=class extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];e.encoding!==void 0&&(Kn("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===en?ye:Ze),this.texture=new Qs(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ns(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:kn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:De,blending:Ui});r.uniforms.tEquirect.value=e;let a=new He(n,r),o=e.minFilter;return e.minFilter===Qn&&(e.minFilter=qe),new pa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Jr=new V,su=new V,ru=new Vt,vi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Jr.subVectors(i,e).cross(su.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Jr),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ru.getNormalMatrix(t),n=this.coplanarPoint(Jr).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new is,Ns=new V,tr=class{constructor(t=new vi,e=new vi,i=new vi,n=new vi,r=new vi,a=new vi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yi){let i=this.planes,n=t.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],m=n[8],g=n[9],v=n[10],p=n[11],f=n[12],y=n[13],x=n[14],S=n[15];if(i[0].setComponents(l-r,d-c,p-m,S-f).normalize(),i[1].setComponents(l+r,d+c,p+m,S+f).normalize(),i[2].setComponents(l+a,d+h,p+g,S+y).normalize(),i[3].setComponents(l-a,d-h,p-g,S-y).normalize(),i[4].setComponents(l-o,d-u,p-v,S-x).normalize(),e===yi)i[5].setComponents(l+o,d+u,p+v,S+x).normalize();else if(e===Gs)i[5].setComponents(o,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ns.x=n.normal.x>0?t.max.x:t.min.x,Ns.y=n.normal.y>0?t.max.y:t.min.y,Ns.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ns)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function uc(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function au(s,t){let e=t.isWebGL2,i=new WeakMap;function n(c,h){let u=c.array,d=c.usage,m=s.createBuffer();s.bindBuffer(h,m),s.bufferData(h,u,d),c.onUploadCallback();let g;if(u instanceof Float32Array)g=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)g=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=s.SHORT;else if(u instanceof Uint32Array)g=s.UNSIGNED_INT;else if(u instanceof Int32Array)g=s.INT;else if(u instanceof Int8Array)g=s.BYTE;else if(u instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version}}function r(c,h,u){let d=h.array,m=h.updateRange;s.bindBuffer(u,c),m.count===-1?s.bufferSubData(u,0,d):(e?s.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):s.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(s.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u===void 0?i.set(c,n(c,h)):u.version<c.version&&(r(u.buffer,c,h),u.version=c.version)}return{get:a,remove:o,update:l}}var ga=class s extends Vi{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,m=[],g=[],v=[],p=[];for(let f=0;f<h;f++){let y=f*d-a;for(let x=0;x<c;x++){let S=x*u-r;g.push(S,-y,0),v.push(0,0,1),p.push(x/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let x=y+c*f,S=y+c*(f+1),w=y+1+c*(f+1),R=y+1+c*f;m.push(x,S,R),m.push(S,w,R)}this.setIndex(m),this.setAttribute("position",new _i(g,3)),this.setAttribute("normal",new _i(v,3)),this.setAttribute("uv",new _i(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ou=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lu=`#ifdef USE_ALPHAHASH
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
#endif`,cu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uu=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,du=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fu=`#ifdef USE_AOMAP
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
#endif`,pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xu=`#ifdef USE_IRIDESCENCE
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
#endif`,yu=`#ifdef USE_BUMPMAP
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
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Su=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Eu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Au=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ru=`#define PI 3.141592653589793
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
} // validated`,Cu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pu=`vec3 transformedNormal = objectNormal;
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
#endif`,Lu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Iu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Du="gl_FragColor = linearToOutputTexel( gl_FragColor );",ku=`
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
}`,Ou=`#ifdef USE_ENVMAP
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
#endif`,Fu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zu=`#ifdef USE_ENVMAP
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
#endif`,Bu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vu=`#ifdef USE_ENVMAP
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
#endif`,Hu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qu=`#ifdef USE_GRADIENTMAP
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
}`,Yu=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Zu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$u=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ku=`uniform bool receiveShadow;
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
#endif`,ju=`#ifdef USE_ENVMAP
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
#endif`,Qu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ed=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nd=`PhysicalMaterial material;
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
#endif`,sd=`struct PhysicalMaterial {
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
}`,rd=`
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
#endif`,ad=`#if defined( RE_IndirectDiffuse )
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
#endif`,od=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ld=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ud=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,dd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,md=`#if defined( USE_POINTS_UV )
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
#endif`,gd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xd=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yd=`#ifdef USE_MORPHNORMALS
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
#endif`,_d=`#ifdef USE_MORPHTARGETS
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
#endif`,Md=`#ifdef USE_MORPHTARGETS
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
#endif`,bd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Td=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ad=`#ifdef USE_NORMALMAP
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
#endif`,Rd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ld=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Id=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ud=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Od=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gd=`float getShadowMask() {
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
}`,Wd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xd=`#ifdef USE_SKINNING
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
#endif`,qd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yd=`#ifdef USE_SKINNING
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
#endif`,Zd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$d=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jd=`#ifdef USE_TRANSMISSION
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
#endif`,Qd=`#ifdef USE_TRANSMISSION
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
#endif`,tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,af=`uniform sampler2D t2D;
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
}`,of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uf=`#include <common>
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
}`,df=`#if DEPTH_PACKING == 3200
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
}`,ff=`#define DISTANCE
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
}`,pf=`#define DISTANCE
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
}`,mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vf=`uniform float scale;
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
}`,xf=`uniform vec3 diffuse;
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
}`,yf=`#include <common>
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
}`,_f=`uniform vec3 diffuse;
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
}`,Mf=`#define LAMBERT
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
}`,bf=`#define LAMBERT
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
}`,wf=`#define MATCAP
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
}`,Sf=`#define MATCAP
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
}`,Ef=`#define NORMAL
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
}`,Tf=`#define NORMAL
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
}`,Af=`#define PHONG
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
}`,Rf=`#define PHONG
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
}`,Cf=`#define STANDARD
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
}`,Pf=`#define STANDARD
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
}`,Lf=`#define TOON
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
}`,If=`#define TOON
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
}`,Nf=`uniform float size;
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
}`,Uf=`uniform vec3 diffuse;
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
}`,Df=`#include <common>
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
}`,kf=`uniform vec3 color;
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
}`,Of=`uniform float rotation;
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
}`,Ff=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:ou,alphahash_pars_fragment:lu,alphamap_fragment:cu,alphamap_pars_fragment:hu,alphatest_fragment:uu,alphatest_pars_fragment:du,aomap_fragment:fu,aomap_pars_fragment:pu,begin_vertex:mu,beginnormal_vertex:gu,bsdfs:vu,iridescence_fragment:xu,bumpmap_pars_fragment:yu,clipping_planes_fragment:_u,clipping_planes_pars_fragment:Mu,clipping_planes_pars_vertex:bu,clipping_planes_vertex:wu,color_fragment:Su,color_pars_fragment:Eu,color_pars_vertex:Tu,color_vertex:Au,common:Ru,cube_uv_reflection_fragment:Cu,defaultnormal_vertex:Pu,displacementmap_pars_vertex:Lu,displacementmap_vertex:Iu,emissivemap_fragment:Nu,emissivemap_pars_fragment:Uu,colorspace_fragment:Du,colorspace_pars_fragment:ku,envmap_fragment:Ou,envmap_common_pars_fragment:Fu,envmap_pars_fragment:zu,envmap_pars_vertex:Bu,envmap_physical_pars_fragment:ju,envmap_vertex:Vu,fog_vertex:Hu,fog_pars_vertex:Gu,fog_fragment:Wu,fog_pars_fragment:Xu,gradientmap_pars_fragment:qu,lightmap_fragment:Yu,lightmap_pars_fragment:Zu,lights_lambert_fragment:$u,lights_lambert_pars_fragment:Ju,lights_pars_begin:Ku,lights_toon_fragment:Qu,lights_toon_pars_fragment:td,lights_phong_fragment:ed,lights_phong_pars_fragment:id,lights_physical_fragment:nd,lights_physical_pars_fragment:sd,lights_fragment_begin:rd,lights_fragment_maps:ad,lights_fragment_end:od,logdepthbuf_fragment:ld,logdepthbuf_pars_fragment:cd,logdepthbuf_pars_vertex:hd,logdepthbuf_vertex:ud,map_fragment:dd,map_pars_fragment:fd,map_particle_fragment:pd,map_particle_pars_fragment:md,metalnessmap_fragment:gd,metalnessmap_pars_fragment:vd,morphcolor_vertex:xd,morphnormal_vertex:yd,morphtarget_pars_vertex:_d,morphtarget_vertex:Md,normal_fragment_begin:bd,normal_fragment_maps:wd,normal_pars_fragment:Sd,normal_pars_vertex:Ed,normal_vertex:Td,normalmap_pars_fragment:Ad,clearcoat_normal_fragment_begin:Rd,clearcoat_normal_fragment_maps:Cd,clearcoat_pars_fragment:Pd,iridescence_pars_fragment:Ld,opaque_fragment:Id,packing:Nd,premultiplied_alpha_fragment:Ud,project_vertex:Dd,dithering_fragment:kd,dithering_pars_fragment:Od,roughnessmap_fragment:Fd,roughnessmap_pars_fragment:zd,shadowmap_pars_fragment:Bd,shadowmap_pars_vertex:Vd,shadowmap_vertex:Hd,shadowmask_pars_fragment:Gd,skinbase_vertex:Wd,skinning_pars_vertex:Xd,skinning_vertex:qd,skinnormal_vertex:Yd,specularmap_fragment:Zd,specularmap_pars_fragment:$d,tonemapping_fragment:Jd,tonemapping_pars_fragment:Kd,transmission_fragment:jd,transmission_pars_fragment:Qd,uv_pars_fragment:tf,uv_pars_vertex:ef,uv_vertex:nf,worldpos_vertex:sf,background_vert:rf,background_frag:af,backgroundCube_vert:of,backgroundCube_frag:lf,cube_vert:cf,cube_frag:hf,depth_vert:uf,depth_frag:df,distanceRGBA_vert:ff,distanceRGBA_frag:pf,equirect_vert:mf,equirect_frag:gf,linedashed_vert:vf,linedashed_frag:xf,meshbasic_vert:yf,meshbasic_frag:_f,meshlambert_vert:Mf,meshlambert_frag:bf,meshmatcap_vert:wf,meshmatcap_frag:Sf,meshnormal_vert:Ef,meshnormal_frag:Tf,meshphong_vert:Af,meshphong_frag:Rf,meshphysical_vert:Cf,meshphysical_frag:Pf,meshtoon_vert:Lf,meshtoon_frag:If,points_vert:Nf,points_frag:Uf,shadow_vert:Df,shadow_frag:kf,sprite_vert:Of,sprite_frag:Ff},ot={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},oi={basic:{uniforms:Pe([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Pe([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new qt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Pe([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Pe([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Pe([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new qt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Pe([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Pe([ot.points,ot.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Pe([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Pe([ot.common,ot.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Pe([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Pe([ot.sprite,ot.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Pe([ot.common,ot.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Pe([ot.lights,ot.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};oi.physical={uniforms:Pe([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Us={r:0,b:0,g:0};function zf(s,t,e,i,n,r,a){let o=new qt(0),l=r===!0?0:1,c,h,u=null,d=0,m=null;function g(p,f){let y=!1,x=f.isScene===!0?f.background:null;x&&x.isTexture&&(x=(f.backgroundBlurriness>0?e:t).get(x)),x===null?v(o,l):x&&x.isColor&&(v(x,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===rr)?(h===void 0&&(h=new He(new ns(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:kn(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=Kt.getTransfer(x.colorSpace)!==ie,(u!==x||d!==x.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,m=s.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new He(new ga(2,2),new li({name:"BackgroundMaterial",uniforms:kn(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(x.colorSpace)!==ie,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,m=s.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function v(p,f){p.getRGB(Us,hc(s)),i.buffers.color.setClear(Us.r,Us.g,Us.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(p,f=1){o.set(p),l=f,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,v(o,l)},render:g}}function Bf(s,t,e,i){let n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function u(C,U,W,F,J){let Z=!1;if(a){let K=v(F,W,U);c!==K&&(c=K,m(c.object)),Z=f(C,F,W,J),Z&&y(C,F,W,J)}else{let K=U.wireframe===!0;(c.geometry!==F.id||c.program!==W.id||c.wireframe!==K)&&(c.geometry=F.id,c.program=W.id,c.wireframe=K,Z=!0)}J!==null&&e.update(J,s.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,O(C,U,W,F),J!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function d(){return i.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function m(C){return i.isWebGL2?s.bindVertexArray(C):r.bindVertexArrayOES(C)}function g(C){return i.isWebGL2?s.deleteVertexArray(C):r.deleteVertexArrayOES(C)}function v(C,U,W){let F=W.wireframe===!0,J=o[C.id];J===void 0&&(J={},o[C.id]=J);let Z=J[U.id];Z===void 0&&(Z={},J[U.id]=Z);let K=Z[F];return K===void 0&&(K=p(d()),Z[F]=K),K}function p(C){let U=[],W=[],F=[];for(let J=0;J<n;J++)U[J]=0,W[J]=0,F[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:W,attributeDivisors:F,object:C,attributes:{},index:null}}function f(C,U,W,F){let J=c.attributes,Z=U.attributes,K=0,I=W.getAttributes();for(let X in I)if(I[X].location>=0){let lt=J[X],ct=Z[X];if(ct===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(ct=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(ct=C.instanceColor)),lt===void 0||lt.attribute!==ct||ct&&lt.data!==ct.data)return!0;K++}return c.attributesNum!==K||c.index!==F}function y(C,U,W,F){let J={},Z=U.attributes,K=0,I=W.getAttributes();for(let X in I)if(I[X].location>=0){let lt=Z[X];lt===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(lt=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(lt=C.instanceColor));let ct={};ct.attribute=lt,lt&&lt.data&&(ct.data=lt.data),J[X]=ct,K++}c.attributes=J,c.attributesNum=K,c.index=F}function x(){let C=c.newAttributes;for(let U=0,W=C.length;U<W;U++)C[U]=0}function S(C){w(C,0)}function w(C,U){let W=c.newAttributes,F=c.enabledAttributes,J=c.attributeDivisors;W[C]=1,F[C]===0&&(s.enableVertexAttribArray(C),F[C]=1),J[C]!==U&&((i.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,U),J[C]=U)}function R(){let C=c.newAttributes,U=c.enabledAttributes;for(let W=0,F=U.length;W<F;W++)U[W]!==C[W]&&(s.disableVertexAttribArray(W),U[W]=0)}function A(C,U,W,F,J,Z,K){K===!0?s.vertexAttribIPointer(C,U,W,J,Z):s.vertexAttribPointer(C,U,W,F,J,Z)}function O(C,U,W,F){if(i.isWebGL2===!1&&(C.isInstancedMesh||F.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let J=F.attributes,Z=W.getAttributes(),K=U.defaultAttributeValues;for(let I in Z){let X=Z[I];if(X.location>=0){let et=J[I];if(et===void 0&&(I==="instanceMatrix"&&C.instanceMatrix&&(et=C.instanceMatrix),I==="instanceColor"&&C.instanceColor&&(et=C.instanceColor)),et!==void 0){let lt=et.normalized,ct=et.itemSize,xt=e.get(et);if(xt===void 0)continue;let Ut=xt.buffer,yt=xt.type,Mt=xt.bytesPerElement,te=i.isWebGL2===!0&&(yt===s.INT||yt===s.UNSIGNED_INT||et.gpuType===tc);if(et.isInterleavedBufferAttribute){let Ct=et.data,B=Ct.stride,Me=et.offset;if(Ct.isInstancedInterleavedBuffer){for(let vt=0;vt<X.locationSize;vt++)w(X.location+vt,Ct.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let vt=0;vt<X.locationSize;vt++)S(X.location+vt);s.bindBuffer(s.ARRAY_BUFFER,Ut);for(let vt=0;vt<X.locationSize;vt++)A(X.location+vt,ct/X.locationSize,yt,lt,B*Mt,(Me+ct/X.locationSize*vt)*Mt,te)}else{if(et.isInstancedBufferAttribute){for(let Ct=0;Ct<X.locationSize;Ct++)w(X.location+Ct,et.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Ct=0;Ct<X.locationSize;Ct++)S(X.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,Ut);for(let Ct=0;Ct<X.locationSize;Ct++)A(X.location+Ct,ct/X.locationSize,yt,lt,ct*Mt,ct/X.locationSize*Ct*Mt,te)}}else if(K!==void 0){let lt=K[I];if(lt!==void 0)switch(lt.length){case 2:s.vertexAttrib2fv(X.location,lt);break;case 3:s.vertexAttrib3fv(X.location,lt);break;case 4:s.vertexAttrib4fv(X.location,lt);break;default:s.vertexAttrib1fv(X.location,lt)}}}}R()}function M(){N();for(let C in o){let U=o[C];for(let W in U){let F=U[W];for(let J in F)g(F[J].object),delete F[J];delete U[W]}delete o[C]}}function E(C){if(o[C.id]===void 0)return;let U=o[C.id];for(let W in U){let F=U[W];for(let J in F)g(F[J].object),delete F[J];delete U[W]}delete o[C.id]}function P(C){for(let U in o){let W=o[U];if(W[C.id]===void 0)continue;let F=W[C.id];for(let J in F)g(F[J].object),delete F[J];delete W[C.id]}}function N(){z(),h=!0,c!==l&&(c=l,m(c.object))}function z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:N,resetDefaultState:z,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:S,disableUnusedAttributes:R}}function Vf(s,t,e,i){let n=i.isWebGL2,r;function a(c){r=c}function o(c,h){s.drawArrays(r,c,h),e.update(h,r,1)}function l(c,h,u){if(u===0)return;let d,m;if(n)d=s,m="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[m](r,c,h,u),e.update(h,r,u)}this.setMode=a,this.render=o,this.renderInstances=l}function Hf(s,t,e){let i;function n(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),f=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,S=a||t.has("OES_texture_float"),w=x&&S,R=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:n,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:p,maxVaryings:f,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:S,floatVertexTextures:w,maxSamples:R}}function Gf(s){let t=this,e=null,i=0,n=!1,r=!1,a=new vi,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||n;return n=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,f=s.get(u);if(!n||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,x=y*4,S=f.clippingState||null;l.value=S,S=h(g,d,x,m);for(let w=0;w!==x;++w)S[w]=e[w];f.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,m,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let f=m+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let x=0,S=m;x!==v;++x,S+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Wf(s){let t=new WeakMap;function e(a,o){return o===na?a.mapping=In:o===sa&&(a.mapping=Nn),a}function i(a){if(a&&a.isTexture&&a.isRenderTargetTexture===!1){let o=a.mapping;if(o===na||o===sa)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ma(l.height/2);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var va=class extends On{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tn=4,Pl=[.125,.215,.35,.446,.526,.582],ji=20,Kr=new va,Ll=new qt,jr=null,Qr=0,ta=0,Ji=(1+Math.sqrt(5))/2,Sn=1/Ji,Il=[new V(1,1,1),new V(-1,1,1),new V(1,1,-1),new V(-1,1,-1),new V(0,Ji,Sn),new V(0,Ji,-Sn),new V(Sn,0,Ji),new V(-Sn,0,Ji),new V(Ji,Sn,0),new V(-Ji,Sn,0)],er=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){jr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ul(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jr,Qr,ta),t.scissorTest=!1,Ds(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===In||t.mapping===Nn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:ts,format:ei,colorSpace:ii,depthBuffer:!1},n=Nl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nl(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xf(r)),this._blurMaterial=qf(r,t,e)}return n}_compileMaterial(t){let e=new He(this._lodPlanes[0],t);this._renderer.compile(e,Kr)}_sceneToCubeUV(t,e,i,n){let o=new Ve(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ll),h.toneMapping=Di,h.autoClear=!1;let m=new Js({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),g=new He(new ns,m),v=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy(Ll),v=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):y===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let x=this._cubeSize;Ds(n,y*x,f>2?x:0,x,x),h.setRenderTarget(n),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===In||t.mapping===Nn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ul());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new He(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ds(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Kr)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let r=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=Il[(n-1)%Il.length];this._blur(t,n-1,n,r,a)}e.autoClear=i}_blur(t,e,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new He(this._lodPlanes[n],c),d=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ji-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):ji;p>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ji}`);let f=[],y=0;for(let A=0;A<ji;++A){let O=A/v,M=Math.exp(-O*O/2);f.push(M),A===0?y+=M:A<p&&(y+=2*M)}for(let A=0;A<f.length;A++)f[A]=f[A]/y;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;let S=this._sizeLods[n],w=3*S*(n>x-Tn?n-x+Tn:0),R=4*(this._cubeSize-S);Ds(e,w,R,3*S,2*S),l.setRenderTarget(e),l.render(u,Kr)}};function Xf(s){let t=[],e=[],i=[],n=s,r=s-Tn+1+Pl.length;for(let a=0;a<r;a++){let o=Math.pow(2,n);e.push(o);let l=1/o;a>s-Tn?l=Pl[a-s+Tn-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,v=3,p=2,f=1,y=new Float32Array(v*g*m),x=new Float32Array(p*g*m),S=new Float32Array(f*g*m);for(let R=0;R<m;R++){let A=R%3*2/3-1,O=R>2?0:-1,M=[A,O,0,A+2/3,O,0,A+2/3,O+1,0,A,O,0,A+2/3,O+1,0,A,O+1,0];y.set(M,v*g*R),x.set(d,p*g*R);let E=[R,R,R,R,R,R];S.set(E,f*g*R)}let w=new Vi;w.setAttribute("position",new _e(y,v)),w.setAttribute("uv",new _e(x,p)),w.setAttribute("faceIndex",new _e(S,f)),t.push(w),n>Tn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Nl(s,t,e){let i=new Mi(s,t,e);return i.texture.mapping=rr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ds(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function qf(s,t,e){let i=new Float32Array(ji),n=new V(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Xa(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Ul(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xa(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Dl(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Xa(){return`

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
	`}function Yf(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===na||l===sa,h=l===In||l===Nn;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new er(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&n(u)){e===null&&(e=new er(s));let d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Zf(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?e("EXT_color_buffer_float"):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let n=e(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function $f(s,t,e,i){let n={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let p=0,f=v.length;p<f;p++)t.remove(v[p])}d.removeEventListener("dispose",a),delete n[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],s.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let v=m[g];for(let p=0,f=v.length;p<f;p++)t.update(v[p],s.ARRAY_BUFFER)}}function c(u){let d=[],m=u.index,g=u.attributes.position,v=0;if(m!==null){let y=m.array;v=m.version;for(let x=0,S=y.length;x<S;x+=3){let w=y[x+0],R=y[x+1],A=y[x+2];d.push(w,R,R,A,A,w)}}else if(g!==void 0){let y=g.array;v=g.version;for(let x=0,S=y.length/3-1;x<S;x+=3){let w=x+0,R=x+1,A=x+2;d.push(w,R,R,A,A,w)}}else return;let p=new(lc(d)?js:Ks)(d,1);p.version=v;let f=r.get(u);f&&t.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Jf(s,t,e,i){let n=i.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function h(d,m){s.drawElements(r,m,o,d*l),e.update(m,r,1)}function u(d,m,g){if(g===0)return;let v,p;if(n)v=s,p="drawElementsInstanced";else if(v=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[p](r,m,o,d*l,g),e.update(m,r,g)}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u}function Kf(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function jf(s,t){return s[0]-t[0]}function Qf(s,t){return Math.abs(t[1])-Math.abs(s[1])}function tp(s,t,e){let i={},n=new Float32Array(8),r=new WeakMap,a=new ae,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,v=r.get(h);if(v===void 0||v.count!==g){let C=function(){N.dispose(),r.delete(h),h.removeEventListener("dispose",C)};v!==void 0&&v.texture.dispose();let y=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,w=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],O=0;y===!0&&(O=1),x===!0&&(O=2),S===!0&&(O=3);let M=h.attributes.position.count*O,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let P=new Float32Array(M*E*4*g),N=new Ys(P,M,E,g);N.type=Ni,N.needsUpdate=!0;let z=O*4;for(let U=0;U<g;U++){let W=w[U],F=R[U],J=A[U],Z=M*E*4*U;for(let K=0;K<W.count;K++){let I=K*z;y===!0&&(a.fromBufferAttribute(W,K),P[Z+I+0]=a.x,P[Z+I+1]=a.y,P[Z+I+2]=a.z,P[Z+I+3]=0),x===!0&&(a.fromBufferAttribute(F,K),P[Z+I+4]=a.x,P[Z+I+5]=a.y,P[Z+I+6]=a.z,P[Z+I+7]=0),S===!0&&(a.fromBufferAttribute(J,K),P[Z+I+8]=a.x,P[Z+I+9]=a.y,P[Z+I+10]=a.z,P[Z+I+11]=J.itemSize===4?a.w:1)}}v={count:g,texture:N,size:new $t(M,E)},r.set(h,v),h.addEventListener("dispose",C)}let p=0;for(let y=0;y<d.length;y++)p+=d[y];let f=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",f),u.getUniforms().setValue(s,"morphTargetInfluences",d),u.getUniforms().setValue(s,"morphTargetsTexture",v.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}else{let m=d===void 0?0:d.length,g=i[h.id];if(g===void 0||g.length!==m){g=[];for(let x=0;x<m;x++)g[x]=[x,0];i[h.id]=g}for(let x=0;x<m;x++){let S=g[x];S[0]=x,S[1]=d[x]}g.sort(Qf);for(let x=0;x<8;x++)x<m&&g[x][1]?(o[x][0]=g[x][0],o[x][1]=g[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(jf);let v=h.morphAttributes.position,p=h.morphAttributes.normal,f=0;for(let x=0;x<8;x++){let S=o[x],w=S[0],R=S[1];w!==Number.MAX_SAFE_INTEGER&&R?(v&&h.getAttribute("morphTarget"+x)!==v[w]&&h.setAttribute("morphTarget"+x,v[w]),p&&h.getAttribute("morphNormal"+x)!==p[w]&&h.setAttribute("morphNormal"+x,p[w]),n[x]=R,f+=R):(v&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),p&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),n[x]=0)}let y=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(s,"morphTargetBaseInfluence",y),u.getUniforms().setValue(s,"morphTargetInfluences",n)}}return{update:l}}function ep(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function a(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var dc=new ni,fc=new Ys,pc=new da,mc=new Qs,kl=[],Ol=[],Fl=new Float32Array(16),zl=new Float32Array(9),Bl=new Float32Array(4);function zn(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=kl[n];if(r===void 0&&(r=new Float32Array(n),kl[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ue(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function de(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function or(s,t){let e=Ol[t];e===void 0&&(e=new Int32Array(t),Ol[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function ip(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function np(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;s.uniform2fv(this.addr,t),de(e,t)}}function sp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ue(e,t))return;s.uniform3fv(this.addr,t),de(e,t)}}function rp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;s.uniform4fv(this.addr,t),de(e,t)}}function ap(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ue(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),de(e,t)}else{if(ue(e,i))return;Bl.set(i),s.uniformMatrix2fv(this.addr,!1,Bl),de(e,i)}}function op(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ue(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),de(e,t)}else{if(ue(e,i))return;zl.set(i),s.uniformMatrix3fv(this.addr,!1,zl),de(e,i)}}function lp(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ue(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),de(e,t)}else{if(ue(e,i))return;Fl.set(i),s.uniformMatrix4fv(this.addr,!1,Fl),de(e,i)}}function cp(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function hp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;s.uniform2iv(this.addr,t),de(e,t)}}function up(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ue(e,t))return;s.uniform3iv(this.addr,t),de(e,t)}}function dp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;s.uniform4iv(this.addr,t),de(e,t)}}function fp(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function pp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;s.uniform2uiv(this.addr,t),de(e,t)}}function mp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ue(e,t))return;s.uniform3uiv(this.addr,t),de(e,t)}}function gp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;s.uniform4uiv(this.addr,t),de(e,t)}}function vp(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2D(t||dc,n)}function xp(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||pc,n)}function yp(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||mc,n)}function _p(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||fc,n)}function Mp(s){switch(s){case 5126:return ip;case 35664:return np;case 35665:return sp;case 35666:return rp;case 35674:return ap;case 35675:return op;case 35676:return lp;case 5124:case 35670:return cp;case 35667:case 35671:return hp;case 35668:case 35672:return up;case 35669:case 35673:return dp;case 5125:return fp;case 36294:return pp;case 36295:return mp;case 36296:return gp;case 35678:case 36198:case 36298:case 36306:case 35682:return vp;case 35679:case 36299:case 36307:return xp;case 35680:case 36300:case 36308:case 36293:return yp;case 36289:case 36303:case 36311:case 36292:return _p}}function bp(s,t){s.uniform1fv(this.addr,t)}function wp(s,t){let e=zn(t,this.size,2);s.uniform2fv(this.addr,e)}function Sp(s,t){let e=zn(t,this.size,3);s.uniform3fv(this.addr,e)}function Ep(s,t){let e=zn(t,this.size,4);s.uniform4fv(this.addr,e)}function Tp(s,t){let e=zn(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ap(s,t){let e=zn(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Rp(s,t){let e=zn(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Cp(s,t){s.uniform1iv(this.addr,t)}function Pp(s,t){s.uniform2iv(this.addr,t)}function Lp(s,t){s.uniform3iv(this.addr,t)}function Ip(s,t){s.uniform4iv(this.addr,t)}function Np(s,t){s.uniform1uiv(this.addr,t)}function Up(s,t){s.uniform2uiv(this.addr,t)}function Dp(s,t){s.uniform3uiv(this.addr,t)}function kp(s,t){s.uniform4uiv(this.addr,t)}function Op(s,t,e){let i=this.cache,n=t.length,r=or(e,n);ue(i,r)||(s.uniform1iv(this.addr,r),de(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||dc,r[a])}function Fp(s,t,e){let i=this.cache,n=t.length,r=or(e,n);ue(i,r)||(s.uniform1iv(this.addr,r),de(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||pc,r[a])}function zp(s,t,e){let i=this.cache,n=t.length,r=or(e,n);ue(i,r)||(s.uniform1iv(this.addr,r),de(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||mc,r[a])}function Bp(s,t,e){let i=this.cache,n=t.length,r=or(e,n);ue(i,r)||(s.uniform1iv(this.addr,r),de(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||fc,r[a])}function Vp(s){switch(s){case 5126:return bp;case 35664:return wp;case 35665:return Sp;case 35666:return Ep;case 35674:return Tp;case 35675:return Ap;case 35676:return Rp;case 5124:case 35670:return Cp;case 35667:case 35671:return Pp;case 35668:case 35672:return Lp;case 35669:case 35673:return Ip;case 5125:return Np;case 36294:return Up;case 36295:return Dp;case 36296:return kp;case 35678:case 36198:case 36298:case 36306:case 35682:return Op;case 35679:case 36299:case 36307:return Fp;case 35680:case 36300:case 36308:case 36293:return zp;case 36289:case 36303:case 36311:case 36292:return Bp}}var xa=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.setValue=Mp(e.type)}},ya=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.size=e.size,this.setValue=Vp(e.type)}},_a=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},ea=/(\w+)(\])?(\[|\.)?/g;function Vl(s,t){s.seq.push(t),s.map[t.id]=t}function Hp(s,t,e){let i=s.name,n=i.length;for(ea.lastIndex=0;;){let r=ea.exec(i),a=ea.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Vl(e,c===void 0?new xa(o,s,t):new ya(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new _a(o),Vl(e,u)),e=u}}}var Pn=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);Hp(r,a,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Hl(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Gp=37297,Wp=0;function Xp(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function qp(s){let t=Kt.getPrimaries(Kt.workingColorSpace),e=Kt.getPrimaries(s),i;switch(t===e?i="":t===Hs&&e===Vs?i="LinearDisplayP3ToLinearSRGB":t===Vs&&e===Hs&&(i="LinearSRGBToLinearDisplayP3"),s){case ii:case ar:return[i,"LinearTransferOETF"];case ye:case Wa:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[i,"LinearTransferOETF"]}}function Gl(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+Xp(s.getShaderSource(t),a)}else return n}function Yp(s,t){let e=qp(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Zp(s,t){let e;switch(t){case uh:e="Linear";break;case dh:e="Reinhard";break;case fh:e="OptimizedCineon";break;case ph:e="ACESFilmic";break;case mh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function $p(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Jn).join(`
`)}function Jp(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Kp(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Jn(s){return s!==""}function Wl(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ma(s){return s.replace(jp,t0)}var Qp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function t0(s,t){let e=Ot[t];if(e===void 0){let i=Qp.get(t);if(i!==void 0)e=Ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ma(e)}var e0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ql(s){return s.replace(e0,i0)}function i0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Yl(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function n0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Kl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Hc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function s0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case In:case Nn:t="ENVMAP_TYPE_CUBE";break;case rr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function r0(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Nn&&(t="ENVMAP_MODE_REFRACTION"),t}function a0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case jl:t="ENVMAP_BLENDING_MULTIPLY";break;case ch:t="ENVMAP_BLENDING_MIX";break;case hh:t="ENVMAP_BLENDING_ADD";break}return t}function o0(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function l0(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=n0(e),c=s0(e),h=r0(e),u=a0(e),d=o0(e),m=e.isWebGL2?"":$p(e),g=Jp(r),v=n.createProgram(),p,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jn).join(`
`),p.length>0&&(p+=`
`),f=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jn).join(`
`),f.length>0&&(f+=`
`)):(p=[Yl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jn).join(`
`),f=[m,Yl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?Ot.tonemapping_pars_fragment:"",e.toneMapping!==Di?Zp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Yp("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jn).join(`
`)),a=Ma(a),a=Wl(a,e),a=Xl(a,e),o=Ma(o),o=Wl(o,e),o=Xl(o,e),a=ql(a),o=ql(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===es?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===es?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=y+p+a,S=y+f+o,w=Hl(n,n.VERTEX_SHADER,x),R=Hl(n,n.FRAGMENT_SHADER,S);n.attachShader(v,w),n.attachShader(v,R),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function A(P){if(s.debug.checkShaderErrors){let N=n.getProgramInfoLog(v).trim(),z=n.getShaderInfoLog(w).trim(),C=n.getShaderInfoLog(R).trim(),U=!0,W=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,w,R);else{let F=Gl(n,w,"vertex"),J=Gl(n,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Program Info Log: `+N+`
`+F+`
`+J)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||C==="")&&(W=!1);W&&(P.diagnostics={runnable:U,programLog:N,vertexShader:{log:z,prefix:p},fragmentShader:{log:C,prefix:f}})}n.deleteShader(w),n.deleteShader(R),O=new Pn(n,v),M=Kp(n,v)}let O;this.getUniforms=function(){return O===void 0&&A(this),O};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=n.getProgramParameter(v,Gp)),E},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=R,this}var c0=0,ba=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wa(t),e.set(t,i)),i}},wa=class{constructor(t){this.id=c0++,this.code=t,this.usedTimes=0}};function h0(s,t,e,i,n,r,a){let o=new $s,l=new ba,c=[],h=n.isWebGL2,u=n.logarithmicDepthBuffer,d=n.vertexTextures,m=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return M===0?"uv":`uv${M}`}function p(M,E,P,N,z){let C=N.fog,U=z.geometry,W=M.isMeshStandardMaterial?N.environment:null,F=(M.isMeshStandardMaterial?e:t).get(M.envMap||W),J=F&&F.mapping===rr?F.image.height:null,Z=g[M.type];M.precision!==null&&(m=n.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let K=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,I=K!==void 0?K.length:0,X=0;U.morphAttributes.position!==void 0&&(X=1),U.morphAttributes.normal!==void 0&&(X=2),U.morphAttributes.color!==void 0&&(X=3);let et,lt,ct,xt;if(Z){let le=oi[Z];et=le.vertexShader,lt=le.fragmentShader}else et=M.vertexShader,lt=M.fragmentShader,l.update(M),ct=l.getVertexShaderID(M),xt=l.getFragmentShaderID(M);let Ut=s.getRenderTarget(),yt=z.isInstancedMesh===!0,Mt=!!M.map,te=!!M.matcap,Ct=!!F,B=!!M.aoMap,Me=!!M.lightMap,vt=!!M.bumpMap,Rt=!!M.normalMap,At=!!M.displacementMap,se=!!M.emissiveMap,zt=!!M.metalnessMap,Bt=!!M.roughnessMap,jt=M.anisotropy>0,fe=M.clearcoat>0,be=M.iridescence>0,T=M.sheen>0,_=M.transmission>0,H=jt&&!!M.anisotropyMap,it=fe&&!!M.clearcoatMap,j=fe&&!!M.clearcoatNormalMap,nt=fe&&!!M.clearcoatRoughnessMap,mt=be&&!!M.iridescenceMap,at=be&&!!M.iridescenceThicknessMap,dt=T&&!!M.sheenColorMap,St=T&&!!M.sheenRoughnessMap,Wt=!!M.specularMap,tt=!!M.specularColorMap,Jt=!!M.specularIntensityMap,Pt=_&&!!M.transmissionMap,Et=_&&!!M.thicknessMap,_t=!!M.gradientMap,pt=!!M.alphaMap,Gt=M.alphaTest>0,L=!!M.alphaHash,ht=!!M.extensions,st=!!U.attributes.uv1,$=!!U.attributes.uv2,rt=!!U.attributes.uv3,bt=Di;return M.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(bt=s.toneMapping),{isWebGL2:h,shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:et,fragmentShader:lt,defines:M.defines,customVertexShaderID:ct,customFragmentShaderID:xt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,instancing:yt,instancingColor:yt&&z.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Ut===null?s.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ii,map:Mt,matcap:te,envMap:Ct,envMapMode:Ct&&F.mapping,envMapCubeUVHeight:J,aoMap:B,lightMap:Me,bumpMap:vt,normalMap:Rt,displacementMap:d&&At,emissiveMap:se,normalMapObjectSpace:Rt&&M.normalMapType===Ch,normalMapTangentSpace:Rt&&M.normalMapType===Rh,metalnessMap:zt,roughnessMap:Bt,anisotropy:jt,anisotropyMap:H,clearcoat:fe,clearcoatMap:it,clearcoatNormalMap:j,clearcoatRoughnessMap:nt,iridescence:be,iridescenceMap:mt,iridescenceThicknessMap:at,sheen:T,sheenColorMap:dt,sheenRoughnessMap:St,specularMap:Wt,specularColorMap:tt,specularIntensityMap:Jt,transmission:_,transmissionMap:Pt,thicknessMap:Et,gradientMap:_t,opaque:M.transparent===!1&&M.blending===Rn,alphaMap:pt,alphaTest:Gt,alphaHash:L,combine:M.combine,mapUv:Mt&&v(M.map.channel),aoMapUv:B&&v(M.aoMap.channel),lightMapUv:Me&&v(M.lightMap.channel),bumpMapUv:vt&&v(M.bumpMap.channel),normalMapUv:Rt&&v(M.normalMap.channel),displacementMapUv:At&&v(M.displacementMap.channel),emissiveMapUv:se&&v(M.emissiveMap.channel),metalnessMapUv:zt&&v(M.metalnessMap.channel),roughnessMapUv:Bt&&v(M.roughnessMap.channel),anisotropyMapUv:H&&v(M.anisotropyMap.channel),clearcoatMapUv:it&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:j&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:at&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:St&&v(M.sheenRoughnessMap.channel),specularMapUv:Wt&&v(M.specularMap.channel),specularColorMapUv:tt&&v(M.specularColorMap.channel),specularIntensityMapUv:Jt&&v(M.specularIntensityMap.channel),transmissionMapUv:Pt&&v(M.transmissionMap.channel),thicknessMapUv:Et&&v(M.thicknessMap.channel),alphaMapUv:pt&&v(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Rt||jt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:st,vertexUv2s:$,vertexUv3s:rt,pointsUvs:z.isPoints===!0&&!!U.attributes.uv&&(Mt||pt),fog:!!C,useFog:M.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:z.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:X,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:bt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Mt&&M.map.isVideoTexture===!0&&Kt.getTransfer(M.map.colorSpace)===ie,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ye,flipSided:M.side===De,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:ht&&M.extensions.derivatives===!0,extensionFragDepth:ht&&M.extensions.fragDepth===!0,extensionDrawBuffers:ht&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:ht&&M.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function f(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)E.push(P),E.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(y(E,M),x(E,M),E.push(s.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function y(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function x(M,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function S(M){let E=g[M.type],P;if(E){let N=oi[E];P=eu.clone(N.uniforms)}else P=M.uniforms;return P}function w(M,E){let P;for(let N=0,z=c.length;N<z;N++){let C=c[N];if(C.cacheKey===E){P=C,++P.usedTimes;break}}return P===void 0&&(P=new l0(s,E,M,r),c.push(P)),P}function R(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),M.destroy()}}function A(M){l.remove(M)}function O(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:S,acquireProgram:w,releaseProgram:R,releaseShaderCache:A,programs:c,dispose:O}}function u0(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function i(r,a,o){s.get(r)[a]=o}function n(){s=new WeakMap}return{get:t,remove:e,update:i,dispose:n}}function d0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Zl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function $l(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u,d,m,g,v,p){let f=s[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},s[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=p),t++,f}function o(u,d,m,g,v,p){let f=a(u,d,m,g,v,p);m.transmission>0?i.push(f):m.transparent===!0?n.push(f):e.push(f)}function l(u,d,m,g,v,p){let f=a(u,d,m,g,v,p);m.transmission>0?i.unshift(f):m.transparent===!0?n.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||d0),i.length>1&&i.sort(d||Zl),n.length>1&&n.sort(d||Zl)}function h(){for(let u=t,d=s.length;u<d;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:h,sort:c}}function f0(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new $l,s.set(i,[a])):n>=r.length?(a=new $l,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function p0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new qt};break;case"SpotLight":e={position:new V,direction:new V,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new V,halfWidth:new V,halfHeight:new V};break}return s[t.id]=e,e}}}function m0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var g0=0;function v0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function x0(s,t){let e=new p0,i=m0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new V);let r=new V,a=new Te,o=new Te;function l(h,u){let d=0,m=0,g=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let v=0,p=0,f=0,y=0,x=0,S=0,w=0,R=0,A=0,O=0,M=0;h.sort(v0);let E=u===!0?Math.PI:1;for(let N=0,z=h.length;N<z;N++){let C=h[N],U=C.color,W=C.intensity,F=C.distance,J=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=U.r*W*E,m+=U.g*W*E,g+=U.b*W*E;else if(C.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(C.sh.coefficients[Z],W);M++}else if(C.isDirectionalLight){let Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity*E),C.castShadow){let K=C.shadow,I=i.get(C);I.shadowBias=K.bias,I.shadowNormalBias=K.normalBias,I.shadowRadius=K.radius,I.shadowMapSize=K.mapSize,n.directionalShadow[v]=I,n.directionalShadowMap[v]=J,n.directionalShadowMatrix[v]=C.shadow.matrix,S++}n.directional[v]=Z,v++}else if(C.isSpotLight){let Z=e.get(C);Z.position.setFromMatrixPosition(C.matrixWorld),Z.color.copy(U).multiplyScalar(W*E),Z.distance=F,Z.coneCos=Math.cos(C.angle),Z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Z.decay=C.decay,n.spot[f]=Z;let K=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,K.updateMatrices(C),C.castShadow&&O++),n.spotLightMatrix[f]=K.matrix,C.castShadow){let I=i.get(C);I.shadowBias=K.bias,I.shadowNormalBias=K.normalBias,I.shadowRadius=K.radius,I.shadowMapSize=K.mapSize,n.spotShadow[f]=I,n.spotShadowMap[f]=J,R++}f++}else if(C.isRectAreaLight){let Z=e.get(C);Z.color.copy(U).multiplyScalar(W),Z.halfWidth.set(C.width*.5,0,0),Z.halfHeight.set(0,C.height*.5,0),n.rectArea[y]=Z,y++}else if(C.isPointLight){let Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity*E),Z.distance=C.distance,Z.decay=C.decay,C.castShadow){let K=C.shadow,I=i.get(C);I.shadowBias=K.bias,I.shadowNormalBias=K.normalBias,I.shadowRadius=K.radius,I.shadowMapSize=K.mapSize,I.shadowCameraNear=K.camera.near,I.shadowCameraFar=K.camera.far,n.pointShadow[p]=I,n.pointShadowMap[p]=J,n.pointShadowMatrix[p]=C.shadow.matrix,w++}n.point[p]=Z,p++}else if(C.isHemisphereLight){let Z=e.get(C);Z.skyColor.copy(C.color).multiplyScalar(W*E),Z.groundColor.copy(C.groundColor).multiplyScalar(W*E),n.hemi[x]=Z,x++}}y>0&&(t.isWebGL2||s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=d,n.ambient[1]=m,n.ambient[2]=g;let P=n.hash;(P.directionalLength!==v||P.pointLength!==p||P.spotLength!==f||P.rectAreaLength!==y||P.hemiLength!==x||P.numDirectionalShadows!==S||P.numPointShadows!==w||P.numSpotShadows!==R||P.numSpotMaps!==A||P.numLightProbes!==M)&&(n.directional.length=v,n.spot.length=f,n.rectArea.length=y,n.point.length=p,n.hemi.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=R,n.spotShadowMap.length=R,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=R+A-O,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=M,P.directionalLength=v,P.pointLength=p,P.spotLength=f,P.rectAreaLength=y,P.hemiLength=x,P.numDirectionalShadows=S,P.numPointShadows=w,P.numSpotShadows=R,P.numSpotMaps=A,P.numLightProbes=M,n.version=g0++)}function c(h,u){let d=0,m=0,g=0,v=0,p=0,f=u.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let S=h[y];if(S.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),d++}else if(S.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),g++}else if(S.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(f),o.identity(),a.copy(S.matrixWorld),a.premultiply(f),o.extractRotation(a),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(f),m++}else if(S.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(f),p++}}}return{setup:l,setupView:c,state:n}}function Jl(s,t){let e=new x0(s,t),i=[],n=[];function r(){i.length=0,n.length=0}function a(u){i.push(u)}function o(u){n.push(u)}function l(u){e.setup(i,u)}function c(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:n,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function y0(s,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),l;return o===void 0?(l=new Jl(s,t),e.set(r,[l])):a>=o.length?(l=new Jl(s,t),o.push(l)):l=o[a],l}function n(){e=new WeakMap}return{get:i,dispose:n}}var Sa=class extends Dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends Dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},_0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M0=`uniform sampler2D shadow_pass;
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
}`;function b0(s,t,e){let i=new tr,n=new $t,r=new $t,a=new ae,o=new Sa({depthPacking:Ah}),l=new Ea,c={},h=e.maxTextureSize,u={[Fi]:De,[De]:Fi,[Ye]:Ye},d=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:_0,fragmentShader:M0}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Vi;g.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new He(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl;let f=this.type;this.render=function(w,R,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let O=s.getRenderTarget(),M=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Ui),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=f!==gi&&this.type===gi,z=f===gi&&this.type!==gi;for(let C=0,U=w.length;C<U;C++){let W=w[C],F=W.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;n.copy(F.mapSize);let J=F.getFrameExtents();if(n.multiply(J),r.copy(F.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/J.x),n.x=r.x*J.x,F.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/J.y),n.y=r.y*J.y,F.mapSize.y=r.y)),F.map===null||N===!0||z===!0){let K=this.type!==gi?{minFilter:Le,magFilter:Le}:{};F.map!==null&&F.map.dispose(),F.map=new Mi(n.x,n.y,K),F.map.texture.name=W.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();let Z=F.getViewportCount();for(let K=0;K<Z;K++){let I=F.getViewport(K);a.set(r.x*I.x,r.y*I.y,r.x*I.z,r.y*I.w),P.viewport(a),F.updateMatrices(W,K),i=F.getFrustum(),S(R,A,F.camera,W,this.type)}F.isPointLightShadow!==!0&&this.type===gi&&y(F,A),F.needsUpdate=!1}f=this.type,p.needsUpdate=!1,s.setRenderTarget(O,M,E)};function y(w,R){let A=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Mi(n.x,n.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(R,null,A,d,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(R,null,A,m,v,null)}function x(w,R,A,O){let M=null,E=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)M=E;else if(M=A.isPointLight===!0?l:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let P=M.uuid,N=R.uuid,z=c[P];z===void 0&&(z={},c[P]=z);let C=z[N];C===void 0&&(C=M.clone(),z[N]=C),M=C}if(M.visible=R.visible,M.wireframe=R.wireframe,O===gi?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=s.properties.get(M);P.light=A}return M}function S(w,R,A,O,M){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===gi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let N=t.update(w),z=w.material;if(Array.isArray(z)){let C=N.groups;for(let U=0,W=C.length;U<W;U++){let F=C[U],J=z[F.materialIndex];if(J&&J.visible){let Z=x(w,J,O,M);s.renderBufferDirect(A,null,N,Z,w,F)}}}else if(z.visible){let C=x(w,z,O,M);s.renderBufferDirect(A,null,N,C,w,null)}}let P=w.children;for(let N=0,z=P.length;N<z;N++)S(P[N],R,A,O,M)}}function w0(s,t,e){let i=e.isWebGL2;function n(){let L=!1,ht=new ae,st=null,$=new ae(0,0,0,0);return{setMask:function(rt){st!==rt&&!L&&(s.colorMask(rt,rt,rt,rt),st=rt)},setLocked:function(rt){L=rt},setClear:function(rt,bt,Xt,le,We){We===!0&&(rt*=le,bt*=le,Xt*=le),ht.set(rt,bt,Xt,le),$.equals(ht)===!1&&(s.clearColor(rt,bt,Xt,le),$.copy(ht))},reset:function(){L=!1,st=null,$.set(-1,0,0,0)}}}function r(){let L=!1,ht=null,st=null,$=null;return{setTest:function(rt){rt?Mt(s.DEPTH_TEST):te(s.DEPTH_TEST)},setMask:function(rt){ht!==rt&&!L&&(s.depthMask(rt),ht=rt)},setFunc:function(rt){if(st!==rt){switch(rt){case nh:s.depthFunc(s.NEVER);break;case Ha:s.depthFunc(s.ALWAYS);break;case sh:s.depthFunc(s.LESS);break;case Os:s.depthFunc(s.LEQUAL);break;case rh:s.depthFunc(s.EQUAL);break;case ah:s.depthFunc(s.GEQUAL);break;case oh:s.depthFunc(s.GREATER);break;case lh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=rt}},setLocked:function(rt){L=rt},setClear:function(rt){$!==rt&&(s.clearDepth(rt),$=rt)},reset:function(){L=!1,ht=null,st=null,$=null}}}function a(){let L=!1,ht=null,st=null,$=null,rt=null,bt=null,Xt=null,le=null,We=null;return{setTest:function(ee){L||(ee?Mt(s.STENCIL_TEST):te(s.STENCIL_TEST))},setMask:function(ee){ht!==ee&&!L&&(s.stencilMask(ee),ht=ee)},setFunc:function(ee,Ae,ai){(st!==ee||$!==Ae||rt!==ai)&&(s.stencilFunc(ee,Ae,ai),st=ee,$=Ae,rt=ai)},setOp:function(ee,Ae,ai){(bt!==ee||Xt!==Ae||le!==ai)&&(s.stencilOp(ee,Ae,ai),bt=ee,Xt=Ae,le=ai)},setLocked:function(ee){L=ee},setClear:function(ee){We!==ee&&(s.clearStencil(ee),We=ee)},reset:function(){L=!1,ht=null,st=null,$=null,rt=null,bt=null,Xt=null,le=null,We=null}}}let o=new n,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},m={},g=new WeakMap,v=[],p=null,f=!1,y=null,x=null,S=null,w=null,R=null,A=null,O=null,M=new qt(0,0,0),E=0,P=!1,N=null,z=null,C=null,U=null,W=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,Z=0,K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(K)[1]),J=Z>=1):K.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),J=Z>=2);let I=null,X={},et=s.getParameter(s.SCISSOR_BOX),lt=s.getParameter(s.VIEWPORT),ct=new ae().fromArray(et),xt=new ae().fromArray(lt);function Ut(L,ht,st,$){let rt=new Uint8Array(4),bt=s.createTexture();s.bindTexture(L,bt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xt=0;Xt<st;Xt++)i&&(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)?s.texImage3D(ht,0,s.RGBA,1,1,$,0,s.RGBA,s.UNSIGNED_BYTE,rt):s.texImage2D(ht+Xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,rt);return bt}let yt={};yt[s.TEXTURE_2D]=Ut(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=Ut(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(yt[s.TEXTURE_2D_ARRAY]=Ut(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=Ut(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Mt(s.DEPTH_TEST),l.setFunc(Os),zt(!1),Bt(Lo),Mt(s.CULL_FACE),At(Ui);function Mt(L){d[L]!==!0&&(s.enable(L),d[L]=!0)}function te(L){d[L]!==!1&&(s.disable(L),d[L]=!1)}function Ct(L,ht){return m[L]!==ht?(s.bindFramebuffer(L,ht),m[L]=ht,i&&(L===s.DRAW_FRAMEBUFFER&&(m[s.FRAMEBUFFER]=ht),L===s.FRAMEBUFFER&&(m[s.DRAW_FRAMEBUFFER]=ht)),!0):!1}function B(L,ht){let st=v,$=!1;if(L)if(st=g.get(ht),st===void 0&&(st=[],g.set(ht,st)),L.isWebGLMultipleRenderTargets){let rt=L.texture;if(st.length!==rt.length||st[0]!==s.COLOR_ATTACHMENT0){for(let bt=0,Xt=rt.length;bt<Xt;bt++)st[bt]=s.COLOR_ATTACHMENT0+bt;st.length=rt.length,$=!0}}else st[0]!==s.COLOR_ATTACHMENT0&&(st[0]=s.COLOR_ATTACHMENT0,$=!0);else st[0]!==s.BACK&&(st[0]=s.BACK,$=!0);$&&(e.isWebGL2?s.drawBuffers(st):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(st))}function Me(L){return p!==L?(s.useProgram(L),p=L,!0):!1}let vt={[Ki]:s.FUNC_ADD,[Gc]:s.FUNC_SUBTRACT,[Wc]:s.FUNC_REVERSE_SUBTRACT};if(i)vt[Do]=s.MIN,vt[ko]=s.MAX;else{let L=t.get("EXT_blend_minmax");L!==null&&(vt[Do]=L.MIN_EXT,vt[ko]=L.MAX_EXT)}let Rt={[Xc]:s.ZERO,[sr]:s.ONE,[qc]:s.SRC_COLOR,[ia]:s.SRC_ALPHA,[jc]:s.SRC_ALPHA_SATURATE,[Jc]:s.DST_COLOR,[Zc]:s.DST_ALPHA,[Yc]:s.ONE_MINUS_SRC_COLOR,[Ln]:s.ONE_MINUS_SRC_ALPHA,[Kc]:s.ONE_MINUS_DST_COLOR,[$c]:s.ONE_MINUS_DST_ALPHA,[Qc]:s.CONSTANT_COLOR,[th]:s.ONE_MINUS_CONSTANT_COLOR,[eh]:s.CONSTANT_ALPHA,[ih]:s.ONE_MINUS_CONSTANT_ALPHA};function At(L,ht,st,$,rt,bt,Xt,le,We,ee){if(L===Ui){f===!0&&(te(s.BLEND),f=!1);return}if(f===!1&&(Mt(s.BLEND),f=!0),L!==Va){if(L!==y||ee!==P){if((x!==Ki||R!==Ki)&&(s.blendEquation(s.FUNC_ADD),x=Ki,R=Ki),ee)switch(L){case Rn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Io:s.blendFunc(s.ONE,s.ONE);break;case No:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uo:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Rn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Io:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case No:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uo:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}S=null,w=null,A=null,O=null,M.set(0,0,0),E=0,y=L,P=ee}return}rt=rt||ht,bt=bt||st,Xt=Xt||$,(ht!==x||rt!==R)&&(s.blendEquationSeparate(vt[ht],vt[rt]),x=ht,R=rt),(st!==S||$!==w||bt!==A||Xt!==O)&&(s.blendFuncSeparate(Rt[st],Rt[$],Rt[bt],Rt[Xt]),S=st,w=$,A=bt,O=Xt),(le.equals(M)===!1||We!==E)&&(s.blendColor(le.r,le.g,le.b,We),M.copy(le),E=We),y=L,P=!1}function se(L,ht){L.side===Ye?te(s.CULL_FACE):Mt(s.CULL_FACE);let st=L.side===De;ht&&(st=!st),zt(st),L.blending===Rn&&L.transparent===!1?At(Ui):At(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),l.setFunc(L.depthFunc),l.setTest(L.depthTest),l.setMask(L.depthWrite),o.setMask(L.colorWrite);let $=L.stencilWrite;c.setTest($),$&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),fe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Mt(s.SAMPLE_ALPHA_TO_COVERAGE):te(s.SAMPLE_ALPHA_TO_COVERAGE)}function zt(L){N!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),N=L)}function Bt(L){L!==Bc?(Mt(s.CULL_FACE),L!==z&&(L===Lo?s.cullFace(s.BACK):L===Vc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):te(s.CULL_FACE),z=L}function jt(L){L!==C&&(J&&s.lineWidth(L),C=L)}function fe(L,ht,st){L?(Mt(s.POLYGON_OFFSET_FILL),(U!==ht||W!==st)&&(s.polygonOffset(ht,st),U=ht,W=st)):te(s.POLYGON_OFFSET_FILL)}function be(L){L?Mt(s.SCISSOR_TEST):te(s.SCISSOR_TEST)}function T(L){L===void 0&&(L=s.TEXTURE0+F-1),I!==L&&(s.activeTexture(L),I=L)}function _(L,ht,st){st===void 0&&(I===null?st=s.TEXTURE0+F-1:st=I);let $=X[st];$===void 0&&($={type:void 0,texture:void 0},X[st]=$),($.type!==L||$.texture!==ht)&&(I!==st&&(s.activeTexture(st),I=st),s.bindTexture(L,ht||yt[L]),$.type=L,$.texture=ht)}function H(){let L=X[I];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function it(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function mt(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function at(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function St(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Wt(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Jt(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pt(L){ct.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),ct.copy(L))}function Et(L){xt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),xt.copy(L))}function _t(L,ht){let st=u.get(ht);st===void 0&&(st=new WeakMap,u.set(ht,st));let $=st.get(L);$===void 0&&($=s.getUniformBlockIndex(ht,L.name),st.set(L,$))}function pt(L,ht){let $=u.get(ht).get(L);h.get(ht)!==$&&(s.uniformBlockBinding(ht,$,L.__bindingPointIndex),h.set(ht,$))}function Gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),i===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},I=null,X={},m={},g=new WeakMap,v=[],p=null,f=!1,y=null,x=null,S=null,w=null,R=null,A=null,O=null,M=new qt(0,0,0),E=0,P=!1,N=null,z=null,C=null,U=null,W=null,ct.set(0,0,s.canvas.width,s.canvas.height),xt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Mt,disable:te,bindFramebuffer:Ct,drawBuffers:B,useProgram:Me,setBlending:At,setMaterial:se,setFlipSided:zt,setCullFace:Bt,setLineWidth:jt,setPolygonOffset:fe,setScissorTest:be,activeTexture:T,bindTexture:_,unbindTexture:H,compressedTexImage2D:it,compressedTexImage3D:j,texImage2D:tt,texImage3D:Jt,updateUBOMapping:_t,uniformBlockBinding:pt,texStorage2D:St,texStorage3D:Wt,texSubImage2D:nt,texSubImage3D:mt,compressedTexSubImage2D:at,compressedTexSubImage3D:dt,scissor:Pt,viewport:Et,reset:Gt}}function S0(s,t,e,i,n,r,a){let o=n.isWebGL2,l=n.maxTextures,c=n.maxCubemapSize,h=n.maxTextureSize,u=n.maxSamples,d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap,v,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(T,_){return f?new OffscreenCanvas(T,_):Ws("canvas")}function x(T,_,H,it){let j=1;if((T.width>it||T.height>it)&&(j=it/Math.max(T.width,T.height)),j<1||_===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let nt=_?ha:Math.floor,mt=nt(j*T.width),at=nt(j*T.height);v===void 0&&(v=y(mt,at));let dt=H?y(mt,at):v;return dt.width=mt,dt.height=at,dt.getContext("2d").drawImage(T,0,0,mt,at),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+mt+"x"+at+")."),dt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function S(T){return fl(T.width)&&fl(T.height)}function w(T){return o?!1:T.wrapS!==ti||T.wrapT!==ti||T.minFilter!==Le&&T.minFilter!==qe}function R(T,_){return T.generateMipmaps&&_&&T.minFilter!==Le&&T.minFilter!==qe}function A(T){s.generateMipmap(T)}function O(T,_,H,it,j=!1){if(o===!1)return _;if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let nt=_;if(_===s.RED&&(H===s.FLOAT&&(nt=s.R32F),H===s.HALF_FLOAT&&(nt=s.R16F),H===s.UNSIGNED_BYTE&&(nt=s.R8)),_===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(nt=s.R8UI),H===s.UNSIGNED_SHORT&&(nt=s.R16UI),H===s.UNSIGNED_INT&&(nt=s.R32UI),H===s.BYTE&&(nt=s.R8I),H===s.SHORT&&(nt=s.R16I),H===s.INT&&(nt=s.R32I)),_===s.RG&&(H===s.FLOAT&&(nt=s.RG32F),H===s.HALF_FLOAT&&(nt=s.RG16F),H===s.UNSIGNED_BYTE&&(nt=s.RG8)),_===s.RGBA){let mt=j?Bs:Kt.getTransfer(it);H===s.FLOAT&&(nt=s.RGBA32F),H===s.HALF_FLOAT&&(nt=s.RGBA16F),H===s.UNSIGNED_BYTE&&(nt=mt===ie?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function M(T,_,H){return R(T,H)===!0||T.isFramebufferTexture&&T.minFilter!==Le&&T.minFilter!==qe?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function E(T){return T===Le||T===Oo||T===Er?s.NEAREST:s.LINEAR}function P(T){let _=T.target;_.removeEventListener("dispose",P),z(_),_.isVideoTexture&&g.delete(_)}function N(T){let _=T.target;_.removeEventListener("dispose",N),U(_)}function z(T){let _=i.get(T);if(_.__webglInit===void 0)return;let H=T.source,it=p.get(H);if(it){let j=it[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&C(T),Object.keys(it).length===0&&p.delete(H)}i.remove(T)}function C(T){let _=i.get(T);s.deleteTexture(_.__webglTexture);let H=T.source,it=p.get(H);delete it[_.__cacheKey],a.memory.textures--}function U(T){let _=T.texture,H=i.get(T),it=i.get(_);if(it.__webglTexture!==void 0&&(s.deleteTexture(it.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(H.__webglFramebuffer[j]))for(let nt=0;nt<H.__webglFramebuffer[j].length;nt++)s.deleteFramebuffer(H.__webglFramebuffer[j][nt]);else s.deleteFramebuffer(H.__webglFramebuffer[j]);H.__webglDepthbuffer&&s.deleteRenderbuffer(H.__webglDepthbuffer[j])}else{if(Array.isArray(H.__webglFramebuffer))for(let j=0;j<H.__webglFramebuffer.length;j++)s.deleteFramebuffer(H.__webglFramebuffer[j]);else s.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&s.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&s.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let j=0;j<H.__webglColorRenderbuffer.length;j++)H.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(H.__webglColorRenderbuffer[j]);H.__webglDepthRenderbuffer&&s.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let j=0,nt=_.length;j<nt;j++){let mt=i.get(_[j]);mt.__webglTexture&&(s.deleteTexture(mt.__webglTexture),a.memory.textures--),i.remove(_[j])}i.remove(_),i.remove(T)}let W=0;function F(){W=0}function J(){let T=W;return T>=l&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+l),W+=1,T}function Z(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function K(T,_){let H=i.get(T);if(T.isVideoTexture&&fe(T),T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){let it=T.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(H,T,_);return}}e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+_)}function I(T,_){let H=i.get(T);if(T.version>0&&H.__version!==T.version){Mt(H,T,_);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+_)}function X(T,_){let H=i.get(T);if(T.version>0&&H.__version!==T.version){Mt(H,T,_);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+_)}function et(T,_){let H=i.get(T);if(T.version>0&&H.__version!==T.version){te(H,T,_);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+_)}let lt={[ra]:s.REPEAT,[ti]:s.CLAMP_TO_EDGE,[aa]:s.MIRRORED_REPEAT},ct={[Le]:s.NEAREST,[Oo]:s.NEAREST_MIPMAP_NEAREST,[Er]:s.NEAREST_MIPMAP_LINEAR,[qe]:s.LINEAR,[gh]:s.LINEAR_MIPMAP_NEAREST,[Qn]:s.LINEAR_MIPMAP_LINEAR},xt={[Ph]:s.NEVER,[Oh]:s.ALWAYS,[Lh]:s.LESS,[Nh]:s.LEQUAL,[Ih]:s.EQUAL,[kh]:s.GEQUAL,[Uh]:s.GREATER,[Dh]:s.NOTEQUAL};function Ut(T,_,H){if(H?(s.texParameteri(T,s.TEXTURE_WRAP_S,lt[_.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,lt[_.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,lt[_.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,ct[_.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,ct[_.minFilter])):(s.texParameteri(T,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(T,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(_.wrapS!==ti||_.wrapT!==ti)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(T,s.TEXTURE_MAG_FILTER,E(_.magFilter)),s.texParameteri(T,s.TEXTURE_MIN_FILTER,E(_.minFilter)),_.minFilter!==Le&&_.minFilter!==qe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,xt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let it=t.get("EXT_texture_filter_anisotropic");if(_.magFilter===Le||_.minFilter!==Er&&_.minFilter!==Qn||_.type===Ni&&t.has("OES_texture_float_linear")===!1||o===!1&&_.type===ts&&t.has("OES_texture_half_float_linear")===!1)return;(_.anisotropy>1||i.get(_).__currentAnisotropy)&&(s.texParameterf(T,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,n.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy)}}function yt(T,_){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",P));let it=_.source,j=p.get(it);j===void 0&&(j={},p.set(it,j));let nt=Z(_);if(nt!==T.__cacheKey){j[nt]===void 0&&(j[nt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[nt].usedTimes++;let mt=j[T.__cacheKey];mt!==void 0&&(j[T.__cacheKey].usedTimes--,mt.usedTimes===0&&C(_)),T.__cacheKey=nt,T.__webglTexture=j[nt].texture}return H}function Mt(T,_,H){let it=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(it=s.TEXTURE_3D);let j=yt(T,_),nt=_.source;e.bindTexture(it,T.__webglTexture,s.TEXTURE0+H);let mt=i.get(nt);if(nt.version!==mt.__version||j===!0){e.activeTexture(s.TEXTURE0+H);let at=Kt.getPrimaries(Kt.workingColorSpace),dt=_.colorSpace===Ze?null:Kt.getPrimaries(_.colorSpace),St=_.colorSpace===Ze||at===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Wt=w(_)&&S(_.image)===!1,tt=x(_.image,Wt,!1,h);tt=be(_,tt);let Jt=S(tt)||o,Pt=r.convert(_.format,_.colorSpace),Et=r.convert(_.type),_t=O(_.internalFormat,Pt,Et,_.colorSpace,_.isVideoTexture);Ut(it,_,Jt);let pt,Gt=_.mipmaps,L=o&&_.isVideoTexture!==!0,ht=mt.__version===void 0||j===!0,st=M(_,tt,Jt);if(_.isDepthTexture)_t=s.DEPTH_COMPONENT,o?_.type===Ni?_t=s.DEPTH_COMPONENT32F:_.type===Ii?_t=s.DEPTH_COMPONENT24:_.type===Qi?_t=s.DEPTH24_STENCIL8:_t=s.DEPTH_COMPONENT16:_.type===Ni&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===tn&&_t===s.DEPTH_COMPONENT&&_.type!==Ga&&_.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=Ii,Et=r.convert(_.type)),_.format===Un&&_t===s.DEPTH_COMPONENT&&(_t=s.DEPTH_STENCIL,_.type!==Qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=Qi,Et=r.convert(_.type))),ht&&(L?e.texStorage2D(s.TEXTURE_2D,1,_t,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,_t,tt.width,tt.height,0,Pt,Et,null));else if(_.isDataTexture)if(Gt.length>0&&Jt){L&&ht&&e.texStorage2D(s.TEXTURE_2D,st,_t,Gt[0].width,Gt[0].height);for(let $=0,rt=Gt.length;$<rt;$++)pt=Gt[$],L?e.texSubImage2D(s.TEXTURE_2D,$,0,0,pt.width,pt.height,Pt,Et,pt.data):e.texImage2D(s.TEXTURE_2D,$,_t,pt.width,pt.height,0,Pt,Et,pt.data);_.generateMipmaps=!1}else L?(ht&&e.texStorage2D(s.TEXTURE_2D,st,_t,tt.width,tt.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,tt.width,tt.height,Pt,Et,tt.data)):e.texImage2D(s.TEXTURE_2D,0,_t,tt.width,tt.height,0,Pt,Et,tt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){L&&ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,st,_t,Gt[0].width,Gt[0].height,tt.depth);for(let $=0,rt=Gt.length;$<rt;$++)pt=Gt[$],_.format!==ei?Pt!==null?L?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,pt.width,pt.height,tt.depth,Pt,pt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,_t,pt.width,pt.height,tt.depth,0,pt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,pt.width,pt.height,tt.depth,Pt,Et,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,_t,pt.width,pt.height,tt.depth,0,Pt,Et,pt.data)}else{L&&ht&&e.texStorage2D(s.TEXTURE_2D,st,_t,Gt[0].width,Gt[0].height);for(let $=0,rt=Gt.length;$<rt;$++)pt=Gt[$],_.format!==ei?Pt!==null?L?e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,pt.width,pt.height,Pt,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,$,_t,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?e.texSubImage2D(s.TEXTURE_2D,$,0,0,pt.width,pt.height,Pt,Et,pt.data):e.texImage2D(s.TEXTURE_2D,$,_t,pt.width,pt.height,0,Pt,Et,pt.data)}else if(_.isDataArrayTexture)L?(ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,st,_t,tt.width,tt.height,tt.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,Pt,Et,tt.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,_t,tt.width,tt.height,tt.depth,0,Pt,Et,tt.data);else if(_.isData3DTexture)L?(ht&&e.texStorage3D(s.TEXTURE_3D,st,_t,tt.width,tt.height,tt.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,Pt,Et,tt.data)):e.texImage3D(s.TEXTURE_3D,0,_t,tt.width,tt.height,tt.depth,0,Pt,Et,tt.data);else if(_.isFramebufferTexture){if(ht)if(L)e.texStorage2D(s.TEXTURE_2D,st,_t,tt.width,tt.height);else{let $=tt.width,rt=tt.height;for(let bt=0;bt<st;bt++)e.texImage2D(s.TEXTURE_2D,bt,_t,$,rt,0,Pt,Et,null),$>>=1,rt>>=1}}else if(Gt.length>0&&Jt){L&&ht&&e.texStorage2D(s.TEXTURE_2D,st,_t,Gt[0].width,Gt[0].height);for(let $=0,rt=Gt.length;$<rt;$++)pt=Gt[$],L?e.texSubImage2D(s.TEXTURE_2D,$,0,0,Pt,Et,pt):e.texImage2D(s.TEXTURE_2D,$,_t,Pt,Et,pt);_.generateMipmaps=!1}else L?(ht&&e.texStorage2D(s.TEXTURE_2D,st,_t,tt.width,tt.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,Pt,Et,tt)):e.texImage2D(s.TEXTURE_2D,0,_t,Pt,Et,tt);R(_,Jt)&&A(it),mt.__version=nt.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function te(T,_,H){if(_.image.length!==6)return;let it=yt(T,_),j=_.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+H);let nt=i.get(j);if(j.version!==nt.__version||it===!0){e.activeTexture(s.TEXTURE0+H);let mt=Kt.getPrimaries(Kt.workingColorSpace),at=_.colorSpace===Ze?null:Kt.getPrimaries(_.colorSpace),dt=_.colorSpace===Ze||mt===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let St=_.isCompressedTexture||_.image[0].isCompressedTexture,Wt=_.image[0]&&_.image[0].isDataTexture,tt=[];for(let $=0;$<6;$++)!St&&!Wt?tt[$]=x(_.image[$],!1,!0,c):tt[$]=Wt?_.image[$].image:_.image[$],tt[$]=be(_,tt[$]);let Jt=tt[0],Pt=S(Jt)||o,Et=r.convert(_.format,_.colorSpace),_t=r.convert(_.type),pt=O(_.internalFormat,Et,_t,_.colorSpace),Gt=o&&_.isVideoTexture!==!0,L=nt.__version===void 0||it===!0,ht=M(_,Jt,Pt);Ut(s.TEXTURE_CUBE_MAP,_,Pt);let st;if(St){Gt&&L&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ht,pt,Jt.width,Jt.height);for(let $=0;$<6;$++){st=tt[$].mipmaps;for(let rt=0;rt<st.length;rt++){let bt=st[rt];_.format!==ei?Et!==null?Gt?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,0,0,bt.width,bt.height,Et,bt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,pt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,0,0,bt.width,bt.height,Et,_t,bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt,pt,bt.width,bt.height,0,Et,_t,bt.data)}}}else{st=_.mipmaps,Gt&&L&&(st.length>0&&ht++,e.texStorage2D(s.TEXTURE_CUBE_MAP,ht,pt,tt[0].width,tt[0].height));for(let $=0;$<6;$++)if(Wt){Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,tt[$].width,tt[$].height,Et,_t,tt[$].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,pt,tt[$].width,tt[$].height,0,Et,_t,tt[$].data);for(let rt=0;rt<st.length;rt++){let Xt=st[rt].image[$].image;Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,0,0,Xt.width,Xt.height,Et,_t,Xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,pt,Xt.width,Xt.height,0,Et,_t,Xt.data)}}else{Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Et,_t,tt[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,pt,Et,_t,tt[$]);for(let rt=0;rt<st.length;rt++){let bt=st[rt];Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,0,0,Et,_t,bt.image[$]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,rt+1,pt,Et,_t,bt.image[$])}}}R(_,Pt)&&A(s.TEXTURE_CUBE_MAP),nt.__version=j.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Ct(T,_,H,it,j,nt){let mt=r.convert(H.format,H.colorSpace),at=r.convert(H.type),dt=O(H.internalFormat,mt,at,H.colorSpace);if(!i.get(_).__hasExternalTextures){let Wt=Math.max(1,_.width>>nt),tt=Math.max(1,_.height>>nt);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,nt,dt,Wt,tt,_.depth,0,mt,at,null):e.texImage2D(j,nt,dt,Wt,tt,0,mt,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),jt(_)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,j,i.get(H).__webglTexture,0,Bt(_)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,j,i.get(H).__webglTexture,nt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function B(T,_,H){if(s.bindRenderbuffer(s.RENDERBUFFER,T),_.depthBuffer&&!_.stencilBuffer){let it=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(H||jt(_)){let j=_.depthTexture;j&&j.isDepthTexture&&(j.type===Ni?it=s.DEPTH_COMPONENT32F:j.type===Ii&&(it=s.DEPTH_COMPONENT24));let nt=Bt(_);jt(_)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt,it,_.width,_.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,it,_.width,_.height)}else s.renderbufferStorage(s.RENDERBUFFER,it,_.width,_.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,T)}else if(_.depthBuffer&&_.stencilBuffer){let it=Bt(_);H&&jt(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,s.DEPTH24_STENCIL8,_.width,_.height):jt(_)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,s.DEPTH24_STENCIL8,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,T)}else{let it=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let j=0;j<it.length;j++){let nt=it[j],mt=r.convert(nt.format,nt.colorSpace),at=r.convert(nt.type),dt=O(nt.internalFormat,mt,at,nt.colorSpace),St=Bt(_);H&&jt(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,St,dt,_.width,_.height):jt(_)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St,dt,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,dt,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Me(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),K(_.depthTexture,0);let it=i.get(_.depthTexture).__webglTexture,j=Bt(_);if(_.depthTexture.format===tn)jt(_)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(_.depthTexture.format===Un)jt(_)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function vt(T){let _=i.get(T),H=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Me(_.__webglFramebuffer,T)}else if(H){_.__webglDepthbuffer=[];for(let it=0;it<6;it++)e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[it]),_.__webglDepthbuffer[it]=s.createRenderbuffer(),B(_.__webglDepthbuffer[it],T,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=s.createRenderbuffer(),B(_.__webglDepthbuffer,T,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(T,_,H){let it=i.get(T);_!==void 0&&Ct(it.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&vt(T)}function At(T){let _=T.texture,H=i.get(T),it=i.get(_);T.addEventListener("dispose",N),T.isWebGLMultipleRenderTargets!==!0&&(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=_.version,a.memory.textures++);let j=T.isWebGLCubeRenderTarget===!0,nt=T.isWebGLMultipleRenderTargets===!0,mt=S(T)||o;if(j){H.__webglFramebuffer=[];for(let at=0;at<6;at++)if(o&&_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer[at]=[];for(let dt=0;dt<_.mipmaps.length;dt++)H.__webglFramebuffer[at][dt]=s.createFramebuffer()}else H.__webglFramebuffer[at]=s.createFramebuffer()}else{if(o&&_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer=[];for(let at=0;at<_.mipmaps.length;at++)H.__webglFramebuffer[at]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(nt)if(n.drawBuffers){let at=T.texture;for(let dt=0,St=at.length;dt<St;dt++){let Wt=i.get(at[dt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&jt(T)===!1){let at=nt?_:[_];H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let dt=0;dt<at.length;dt++){let St=at[dt];H.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[dt]);let Wt=r.convert(St.format,St.colorSpace),tt=r.convert(St.type),Jt=O(St.internalFormat,Wt,tt,St.colorSpace,T.isXRRenderTarget===!0),Pt=Bt(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt,Jt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,H.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),B(H.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),Ut(s.TEXTURE_CUBE_MAP,_,mt);for(let at=0;at<6;at++)if(o&&_.mipmaps&&_.mipmaps.length>0)for(let dt=0;dt<_.mipmaps.length;dt++)Ct(H.__webglFramebuffer[at][dt],T,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,dt);else Ct(H.__webglFramebuffer[at],T,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);R(_,mt)&&A(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){let at=T.texture;for(let dt=0,St=at.length;dt<St;dt++){let Wt=at[dt],tt=i.get(Wt);e.bindTexture(s.TEXTURE_2D,tt.__webglTexture),Ut(s.TEXTURE_2D,Wt,mt),Ct(H.__webglFramebuffer,T,Wt,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,0),R(Wt,mt)&&A(s.TEXTURE_2D)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?at=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(at,it.__webglTexture),Ut(at,_,mt),o&&_.mipmaps&&_.mipmaps.length>0)for(let dt=0;dt<_.mipmaps.length;dt++)Ct(H.__webglFramebuffer[dt],T,_,s.COLOR_ATTACHMENT0,at,dt);else Ct(H.__webglFramebuffer,T,_,s.COLOR_ATTACHMENT0,at,0);R(_,mt)&&A(at),e.unbindTexture()}T.depthBuffer&&vt(T)}function se(T){let _=S(T)||o,H=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let it=0,j=H.length;it<j;it++){let nt=H[it];if(R(nt,_)){let mt=T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,at=i.get(nt).__webglTexture;e.bindTexture(mt,at),A(mt),e.unbindTexture()}}}function zt(T){if(o&&T.samples>0&&jt(T)===!1){let _=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],H=T.width,it=T.height,j=s.COLOR_BUFFER_BIT,nt=[],mt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=i.get(T),dt=T.isWebGLMultipleRenderTargets===!0;if(dt)for(let St=0;St<_.length;St++)e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let St=0;St<_.length;St++){nt.push(s.COLOR_ATTACHMENT0+St),T.depthBuffer&&nt.push(mt);let Wt=at.__ignoreDepthValues!==void 0?at.__ignoreDepthValues:!1;if(Wt===!1&&(T.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),dt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,at.__webglColorRenderbuffer[St]),Wt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[mt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[mt])),dt){let tt=i.get(_[St]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,tt,0)}s.blitFramebuffer(0,0,H,it,0,0,H,it,j,s.NEAREST),m&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,nt)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let St=0;St<_.length;St++){e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,at.__webglColorRenderbuffer[St]);let Wt=i.get(_[St]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,Wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}}function Bt(T){return Math.min(u,T.samples)}function jt(T){let _=i.get(T);return o&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function fe(T){let _=a.render.frame;g.get(T)!==_&&(g.set(T,_),T.update())}function be(T,_){let H=T.colorSpace,it=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===la||H!==ii&&H!==Ze&&(Kt.getTransfer(H)===ie?o===!1?t.has("EXT_sRGB")===!0&&it===ei?(T.format=la,T.minFilter=qe,T.generateMipmaps=!1):_=Xs.sRGBToLinear(_):(it!==ei||j!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),_}this.allocateTextureUnit=J,this.resetTextureUnits=F,this.setTexture2D=K,this.setTexture2DArray=I,this.setTexture3D=X,this.setTextureCube=et,this.rebindTextures=Rt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=jt}function E0(s,t,e){let i=e.isWebGL2;function n(r,a=Ze){let o,l=Kt.getTransfer(a);if(r===ki)return s.UNSIGNED_BYTE;if(r===ec)return s.UNSIGNED_SHORT_4_4_4_4;if(r===ic)return s.UNSIGNED_SHORT_5_5_5_1;if(r===vh)return s.BYTE;if(r===xh)return s.SHORT;if(r===Ga)return s.UNSIGNED_SHORT;if(r===tc)return s.INT;if(r===Ii)return s.UNSIGNED_INT;if(r===Ni)return s.FLOAT;if(r===ts)return i?s.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===yh)return s.ALPHA;if(r===ei)return s.RGBA;if(r===_h)return s.LUMINANCE;if(r===Mh)return s.LUMINANCE_ALPHA;if(r===tn)return s.DEPTH_COMPONENT;if(r===Un)return s.DEPTH_STENCIL;if(r===la)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===bh)return s.RED;if(r===nc)return s.RED_INTEGER;if(r===wh)return s.RG;if(r===sc)return s.RG_INTEGER;if(r===rc)return s.RGBA_INTEGER;if(r===Tr||r===Ar||r===Rr||r===Cr)if(l===ie)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Tr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ar)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Rr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Cr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Tr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ar)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Rr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Cr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Fo||r===zo||r===Bo||r===Vo)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Fo)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===zo)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Bo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Vo)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Sh)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ho||r===Go)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Ho)return l===ie?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Go)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Wo||r===Xo||r===qo||r===Yo||r===Zo||r===$o||r===Jo||r===Ko||r===jo||r===Qo||r===tl||r===el||r===il||r===nl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Wo)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Xo)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===qo)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Yo)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Zo)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===$o)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Jo)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ko)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===jo)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Qo)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===tl)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===el)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===il)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===nl)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Pr||r===sl||r===rl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Pr)return l===ie?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===sl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===rl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Eh||r===al||r===ol||r===ll)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Pr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===al)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ol)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ll)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Qi?i?s.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:n}}var Ta=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},An=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},jn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),f=this._getHandJoint(c,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new An;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Aa=class extends ni{constructor(t,e,i,n,r,a,o,l,c,h){if(h=h!==void 0?h:tn,h!==tn&&h!==Un)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===tn&&(i=Ii),i===void 0&&h===Un&&(i=Qi),super(null,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Le,this.minFilter=l!==void 0?l:Le,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ra=class extends zi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null,v=e.getContextAttributes(),p=null,f=null,y=[],x=[],S=new Ve;S.layers.enable(1),S.viewport=new ae;let w=new Ve;w.layers.enable(2),w.viewport=new ae;let R=[S,w],A=new Ta;A.layers.enable(1),A.layers.enable(2);let O=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let X=y[I];return X===void 0&&(X=new jn,y[I]=X),X.getTargetRaySpace()},this.getControllerGrip=function(I){let X=y[I];return X===void 0&&(X=new jn,y[I]=X),X.getGripSpace()},this.getHand=function(I){let X=y[I];return X===void 0&&(X=new jn,y[I]=X),X.getHandSpace()};function E(I){let X=x.indexOf(I.inputSource);if(X===-1)return;let et=y[X];et!==void 0&&(et.update(I.inputSource,I.frame,c||a),et.dispatchEvent({type:I.type,data:I.inputSource}))}function P(){n.removeEventListener("select",E),n.removeEventListener("selectstart",E),n.removeEventListener("selectend",E),n.removeEventListener("squeeze",E),n.removeEventListener("squeezestart",E),n.removeEventListener("squeezeend",E),n.removeEventListener("end",P),n.removeEventListener("inputsourceschange",N);for(let I=0;I<y.length;I++){let X=x[I];X!==null&&(x[I]=null,y[I].disconnect(X))}O=null,M=null,t.setRenderTarget(p),m=null,d=null,u=null,n=null,f=null,K.stop(),i.isPresenting=!1,i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){o=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(I){if(n=I,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",E),n.addEventListener("selectstart",E),n.addEventListener("selectend",E),n.addEventListener("squeeze",E),n.addEventListener("squeezestart",E),n.addEventListener("squeezeend",E),n.addEventListener("end",P),n.addEventListener("inputsourceschange",N),v.xrCompatible!==!0&&await e.makeXRCompatible(),n.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let X={antialias:n.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(n,e,X),n.updateRenderState({baseLayer:m}),f=new Mi(m.framebufferWidth,m.framebufferHeight,{format:ei,type:ki,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let X=null,et=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=v.stencil?Un:tn,et=v.stencil?Qi:Ii);let ct={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(ct),n.updateRenderState({layers:[d]}),f=new Mi(d.textureWidth,d.textureHeight,{format:ei,type:ki,depthTexture:new Aa(d.textureWidth,d.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});let xt=t.properties.get(f);xt.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),K.setContext(n),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};function N(I){for(let X=0;X<I.removed.length;X++){let et=I.removed[X],lt=x.indexOf(et);lt>=0&&(x[lt]=null,y[lt].disconnect(et))}for(let X=0;X<I.added.length;X++){let et=I.added[X],lt=x.indexOf(et);if(lt===-1){for(let xt=0;xt<y.length;xt++)if(xt>=x.length){x.push(et),lt=xt;break}else if(x[xt]===null){x[xt]=et,lt=xt;break}if(lt===-1)break}let ct=y[lt];ct&&ct.connect(et)}}let z=new V,C=new V;function U(I,X,et){z.setFromMatrixPosition(X.matrixWorld),C.setFromMatrixPosition(et.matrixWorld);let lt=z.distanceTo(C),ct=X.projectionMatrix.elements,xt=et.projectionMatrix.elements,Ut=ct[14]/(ct[10]-1),yt=ct[14]/(ct[10]+1),Mt=(ct[9]+1)/ct[5],te=(ct[9]-1)/ct[5],Ct=(ct[8]-1)/ct[0],B=(xt[8]+1)/xt[0],Me=Ut*Ct,vt=Ut*B,Rt=lt/(-Ct+B),At=Rt*-Ct;X.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(At),I.translateZ(Rt),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert();let se=Ut+Rt,zt=yt+Rt,Bt=Me-At,jt=vt+(lt-At),fe=Mt*yt/zt*se,be=te*yt/zt*se;I.projectionMatrix.makePerspective(Bt,jt,fe,be,se,zt),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}function W(I,X){X===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(X.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(n===null)return;A.near=w.near=S.near=I.near,A.far=w.far=S.far=I.far,(O!==A.near||M!==A.far)&&(n.updateRenderState({depthNear:A.near,depthFar:A.far}),O=A.near,M=A.far);let X=I.parent,et=A.cameras;W(A,X);for(let lt=0;lt<et.length;lt++)W(et[lt],X);et.length===2?U(A,S,w):A.projectionMatrix.copy(S.projectionMatrix),F(I,A,X)};function F(I,X,et){et===null?I.matrix.copy(X.matrixWorld):(I.matrix.copy(et.matrixWorld),I.matrix.invert(),I.matrix.multiply(X.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(X.projectionMatrix),I.projectionMatrixInverse.copy(X.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=ca*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(I){l=I,d!==null&&(d.fixedFoveation=I),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=I)};let J=null;function Z(I,X){if(h=X.getViewerPose(c||a),g=X,h!==null){let et=h.views;m!==null&&(t.setRenderTargetFramebuffer(f,m.framebuffer),t.setRenderTarget(f));let lt=!1;et.length!==A.cameras.length&&(A.cameras.length=0,lt=!0);for(let ct=0;ct<et.length;ct++){let xt=et[ct],Ut=null;if(m!==null)Ut=m.getViewport(xt);else{let Mt=u.getViewSubImage(d,xt);Ut=Mt.viewport,ct===0&&(t.setRenderTargetTextures(f,Mt.colorTexture,d.ignoreDepthValues?void 0:Mt.depthStencilTexture),t.setRenderTarget(f))}let yt=R[ct];yt===void 0&&(yt=new Ve,yt.layers.enable(ct),yt.viewport=new ae,R[ct]=yt),yt.matrix.fromArray(xt.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(xt.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),ct===0&&(A.matrix.copy(yt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),lt===!0&&A.cameras.push(yt)}}for(let et=0;et<y.length;et++){let lt=x[et],ct=y[et];lt!==null&&ct!==void 0&&ct.update(lt,X,c||a)}J&&J(I,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),g=null}let K=new uc;K.setAnimationLoop(Z),this.setAnimationLoop=function(I){J=I},this.dispose=function(){}}};function A0(s,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,hc(s)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function n(p,f,y,x,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,S)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),v(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,y,x):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===De&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===De&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=t.get(f).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;let x=s._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*x,e(f.lightMap,p.lightMapTransform)}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,y,x){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=x*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),t.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,y){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===De&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){let y=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function R0(s,t,e,i){let n={},r={},a=[],o=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,x){let S=x.program;i.uniformBlockBinding(y,S)}function c(y,x){let S=n[y.id];S===void 0&&(g(y),S=h(y),n[y.id]=S,y.addEventListener("dispose",p));let w=x.program;i.updateUBOMapping(y,w);let R=t.render.frame;r[y.id]!==R&&(d(y),r[y.id]=R)}function h(y){let x=u();y.__bindingPointIndex=x;let S=s.createBuffer(),w=y.__size,R=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,w,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,S),S}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=n[y.id],S=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let R=0,A=S.length;R<A;R++){let O=S[R];if(m(O,R,w)===!0){let M=O.__offset,E=Array.isArray(O.value)?O.value:[O.value],P=0;for(let N=0;N<E.length;N++){let z=E[N],C=v(z);typeof z=="number"?(O.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,M+P,O.__data)):z.isMatrix3?(O.__data[0]=z.elements[0],O.__data[1]=z.elements[1],O.__data[2]=z.elements[2],O.__data[3]=z.elements[0],O.__data[4]=z.elements[3],O.__data[5]=z.elements[4],O.__data[6]=z.elements[5],O.__data[7]=z.elements[0],O.__data[8]=z.elements[6],O.__data[9]=z.elements[7],O.__data[10]=z.elements[8],O.__data[11]=z.elements[0]):(z.toArray(O.__data,P),P+=C.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,M,O.__data)}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(y,x,S){let w=y.value;if(S[x]===void 0){if(typeof w=="number")S[x]=w;else{let R=Array.isArray(w)?w:[w],A=[];for(let O=0;O<R.length;O++)A.push(R[O].clone());S[x]=A}return!0}else if(typeof w=="number"){if(S[x]!==w)return S[x]=w,!0}else{let R=Array.isArray(S[x])?S[x]:[S[x]],A=Array.isArray(w)?w:[w];for(let O=0;O<R.length;O++){let M=R[O];if(M.equals(A[O])===!1)return M.copy(A[O]),!0}}return!1}function g(y){let x=y.uniforms,S=0,w=16,R=0;for(let A=0,O=x.length;A<O;A++){let M=x[A],E={boundary:0,storage:0},P=Array.isArray(M.value)?M.value:[M.value];for(let N=0,z=P.length;N<z;N++){let C=P[N],U=v(C);E.boundary+=U.boundary,E.storage+=U.storage}if(M.__data=new Float32Array(E.storage/Float32Array.BYTES_PER_ELEMENT),M.__offset=S,A>0){R=S%w;let N=w-R;R!==0&&N-E.boundary<0&&(S+=w-R,M.__offset=S)}S+=E.storage}return R=S%w,R>0&&(S+=w-R),y.__size=S,y.__cache={},this}function v(y){let x={boundary:0,storage:0};return typeof y=="number"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function p(y){let x=y.target;x.removeEventListener("dispose",p);let S=a.indexOf(x.__bindingPointIndex);a.splice(S,1),s.deleteBuffer(n[x.id]),delete n[x.id],delete r[x.id]}function f(){for(let y in n)s.deleteBuffer(n[y]);a=[],n={},r={}}return{bind:l,update:c,dispose:f}}var ss=class{constructor(t={}){let{canvas:e=zh(),context:i=null,depth:n=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;let m=new Uint32Array(4),g=new Int32Array(4),v=null,p=null,f=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ye,this._useLegacyLights=!1,this.toneMapping=Di,this.toneMappingExposure=1;let x=this,S=!1,w=0,R=0,A=null,O=-1,M=null,E=new ae,P=new ae,N=null,z=new qt(0),C=0,U=e.width,W=e.height,F=1,J=null,Z=null,K=new ae(0,0,U,W),I=new ae(0,0,U,W),X=!1,et=new tr,lt=!1,ct=!1,xt=null,Ut=new Te,yt=new $t,Mt=new V,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ct(){return A===null?F:1}let B=i;function Me(b,D){for(let G=0;G<b.length;G++){let q=b[G],Y=e.getContext(q,D);if(Y!==null)return Y}return null}try{let b={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r158"),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",L,!1),e.addEventListener("webglcontextcreationerror",ht,!1),B===null){let D=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&D.shift(),B=Me(D,b),B===null)throw Me(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&B instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let vt,Rt,At,se,zt,Bt,jt,fe,be,T,_,H,it,j,nt,mt,at,dt,St,Wt,tt,Jt,Pt,Et;function _t(){vt=new Zf(B),Rt=new Hf(B,vt,t),vt.init(Rt),Jt=new E0(B,vt,Rt),At=new w0(B,vt,Rt),se=new Kf(B),zt=new u0,Bt=new S0(B,vt,At,zt,Rt,Jt,se),jt=new Wf(x),fe=new Yf(x),be=new au(B,Rt),Pt=new Bf(B,vt,be,Rt),T=new $f(B,be,se,Pt),_=new ep(B,T,be,se),St=new tp(B,Rt,Bt),mt=new Gf(zt),H=new h0(x,jt,fe,vt,Rt,Pt,mt),it=new A0(x,zt),j=new f0,nt=new y0(vt,Rt),dt=new zf(x,jt,fe,At,_,d,l),at=new b0(x,_,Rt),Et=new R0(B,se,Rt,At),Wt=new Vf(B,vt,se,Rt),tt=new Jf(B,vt,se,Rt),se.programs=H.programs,x.capabilities=Rt,x.extensions=vt,x.properties=zt,x.renderLists=j,x.shadowMap=at,x.state=At,x.info=se}_t();let pt=new Ra(x,B);this.xr=pt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let b=vt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=vt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(b){b!==void 0&&(F=b,this.setSize(U,W,!1))},this.getSize=function(b){return b.set(U,W)},this.setSize=function(b,D,G=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=b,W=D,e.width=Math.floor(b*F),e.height=Math.floor(D*F),G===!0&&(e.style.width=b+"px",e.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(U*F,W*F).floor()},this.setDrawingBufferSize=function(b,D,G){U=b,W=D,F=G,e.width=Math.floor(b*G),e.height=Math.floor(D*G),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(E)},this.getViewport=function(b){return b.copy(K)},this.setViewport=function(b,D,G,q){b.isVector4?K.set(b.x,b.y,b.z,b.w):K.set(b,D,G,q),At.viewport(E.copy(K).multiplyScalar(F).floor())},this.getScissor=function(b){return b.copy(I)},this.setScissor=function(b,D,G,q){b.isVector4?I.set(b.x,b.y,b.z,b.w):I.set(b,D,G,q),At.scissor(P.copy(I).multiplyScalar(F).floor())},this.getScissorTest=function(){return X},this.setScissorTest=function(b){At.setScissorTest(X=b)},this.setOpaqueSort=function(b){J=b},this.setTransparentSort=function(b){Z=b},this.getClearColor=function(b){return b.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor.apply(dt,arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha.apply(dt,arguments)},this.clear=function(b=!0,D=!0,G=!0){let q=0;if(b){let Y=!1;if(A!==null){let ft=A.texture.format;Y=ft===rc||ft===sc||ft===nc}if(Y){let ft=A.texture.type,gt=ft===ki||ft===Ii||ft===Ga||ft===Qi||ft===ec||ft===ic,wt=dt.getClearColor(),Tt=dt.getClearAlpha(),Ft=wt.r,Lt=wt.g,Dt=wt.b;gt?(m[0]=Ft,m[1]=Lt,m[2]=Dt,m[3]=Tt,B.clearBufferuiv(B.COLOR,0,m)):(g[0]=Ft,g[1]=Lt,g[2]=Dt,g[3]=Tt,B.clearBufferiv(B.COLOR,0,g))}else q|=B.COLOR_BUFFER_BIT}D&&(q|=B.DEPTH_BUFFER_BIT),G&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",L,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),j.dispose(),nt.dispose(),zt.dispose(),jt.dispose(),fe.dispose(),_.dispose(),Pt.dispose(),Et.dispose(),H.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",We),pt.removeEventListener("sessionend",ee),xt&&(xt.dispose(),xt=null),Ae.stop()};function Gt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let b=se.autoReset,D=at.enabled,G=at.autoUpdate,q=at.needsUpdate,Y=at.type;_t(),se.autoReset=b,at.enabled=D,at.autoUpdate=G,at.needsUpdate=q,at.type=Y}function ht(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function st(b){let D=b.target;D.removeEventListener("dispose",st),$(D)}function $(b){rt(b),zt.remove(b)}function rt(b){let D=zt.get(b).programs;D!==void 0&&(D.forEach(function(G){H.releaseProgram(G)}),b.isShaderMaterial&&H.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,G,q,Y,ft){D===null&&(D=te);let gt=Y.isMesh&&Y.matrixWorld.determinant()<0,wt=Nc(b,D,G,q,Y);At.setMaterial(q,gt);let Tt=G.index,Ft=1;if(q.wireframe===!0){if(Tt=T.getWireframeAttribute(G),Tt===void 0)return;Ft=2}let Lt=G.drawRange,Dt=G.attributes.position,oe=Lt.start*Ft,ke=(Lt.start+Lt.count)*Ft;ft!==null&&(oe=Math.max(oe,ft.start*Ft),ke=Math.min(ke,(ft.start+ft.count)*Ft)),Tt!==null?(oe=Math.max(oe,0),ke=Math.min(ke,Tt.count)):Dt!=null&&(oe=Math.max(oe,0),ke=Math.min(ke,Dt.count));let pe=ke-oe;if(pe<0||pe===1/0)return;Pt.setup(Y,q,wt,G,Tt);let ci,re=Wt;if(Tt!==null&&(ci=be.get(Tt),re=tt,re.setIndex(ci)),Y.isMesh)q.wireframe===!0?(At.setLineWidth(q.wireframeLinewidth*Ct()),re.setMode(B.LINES)):re.setMode(B.TRIANGLES);else if(Y.isLine){let Ht=q.linewidth;Ht===void 0&&(Ht=1),At.setLineWidth(Ht*Ct()),Y.isLineSegments?re.setMode(B.LINES):Y.isLineLoop?re.setMode(B.LINE_LOOP):re.setMode(B.LINE_STRIP)}else Y.isPoints?re.setMode(B.POINTS):Y.isSprite&&re.setMode(B.TRIANGLES);if(Y.isInstancedMesh)re.renderInstances(oe,pe,Y.count);else if(G.isInstancedBufferGeometry){let Ht=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,gr=Math.min(G.instanceCount,Ht);re.renderInstances(oe,pe,gr)}else re.render(oe,pe)};function bt(b,D,G){b.transparent===!0&&b.side===Ye&&b.forceSinglePass===!1?(b.side=De,b.needsUpdate=!0,hs(b,D,G),b.side=Fi,b.needsUpdate=!0,hs(b,D,G),b.side=Ye):hs(b,D,G)}this.compile=function(b,D,G=null){G===null&&(G=b),p=nt.get(G),p.init(),y.push(p),G.traverseVisible(function(Y){Y.isLight&&Y.layers.test(D.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),b!==G&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(D.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights(x._useLegacyLights);let q=new Set;return b.traverse(function(Y){let ft=Y.material;if(ft)if(Array.isArray(ft))for(let gt=0;gt<ft.length;gt++){let wt=ft[gt];bt(wt,G,Y),q.add(wt)}else bt(ft,G,Y),q.add(ft)}),y.pop(),p=null,q},this.compileAsync=function(b,D,G=null){let q=this.compile(b,D,G);return new Promise(Y=>{function ft(){if(q.forEach(function(gt){zt.get(gt).currentProgram.isReady()&&q.delete(gt)}),q.size===0){Y(b);return}setTimeout(ft,10)}vt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Xt=null;function le(b){Xt&&Xt(b)}function We(){Ae.stop()}function ee(){Ae.start()}let Ae=new uc;Ae.setAnimationLoop(le),typeof self<"u"&&Ae.setContext(self),this.setAnimationLoop=function(b){Xt=b,pt.setAnimationLoop(b),b===null?Ae.stop():Ae.start()},pt.addEventListener("sessionstart",We),pt.addEventListener("sessionend",ee),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(D),D=pt.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,D,A),p=nt.get(b,y.length),p.init(),y.push(p),Ut.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),et.setFromProjectionMatrix(Ut),ct=this.localClippingEnabled,lt=mt.init(this.clippingPlanes,ct),v=j.get(b,f.length),v.init(),f.push(v),ai(b,D,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(J,Z),this.info.render.frame++,lt===!0&&mt.beginShadows();let G=p.state.shadowsArray;if(at.render(G,b,D),lt===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset(),dt.render(v,b),p.setupLights(x._useLegacyLights),D.isArrayCamera){let q=D.cameras;for(let Y=0,ft=q.length;Y<ft;Y++){let gt=q[Y];fo(v,b,gt,gt.viewport)}}else fo(v,b,D);A!==null&&(Bt.updateMultisampleRenderTarget(A),Bt.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(x,b,D),Pt.resetDefaultState(),O=-1,M=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function ai(b,D,G,q){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||et.intersectsSprite(b)){q&&Mt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ut);let gt=_.update(b),wt=b.material;wt.visible&&v.push(b,gt,wt,G,Mt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||et.intersectsObject(b))){let gt=_.update(b),wt=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Mt.copy(b.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Mt.copy(gt.boundingSphere.center)),Mt.applyMatrix4(b.matrixWorld).applyMatrix4(Ut)),Array.isArray(wt)){let Tt=gt.groups;for(let Ft=0,Lt=Tt.length;Ft<Lt;Ft++){let Dt=Tt[Ft],oe=wt[Dt.materialIndex];oe&&oe.visible&&v.push(b,gt,oe,G,Mt.z,Dt)}}else wt.visible&&v.push(b,gt,wt,G,Mt.z,null)}}let ft=b.children;for(let gt=0,wt=ft.length;gt<wt;gt++)ai(ft[gt],D,G,q)}function fo(b,D,G,q){let Y=b.opaque,ft=b.transmissive,gt=b.transparent;p.setupLightsView(G),lt===!0&&mt.setGlobalState(x.clippingPlanes,G),ft.length>0&&Ic(Y,ft,D,G),q&&At.viewport(E.copy(q)),Y.length>0&&cs(Y,D,G),ft.length>0&&cs(ft,D,G),gt.length>0&&cs(gt,D,G),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Ic(b,D,G,q){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let ft=Rt.isWebGL2;xt===null&&(xt=new Mi(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")?ts:ki,minFilter:Qn,samples:ft?4:0})),x.getDrawingBufferSize(yt),ft?xt.setSize(yt.x,yt.y):xt.setSize(ha(yt.x),ha(yt.y));let gt=x.getRenderTarget();x.setRenderTarget(xt),x.getClearColor(z),C=x.getClearAlpha(),C<1&&x.setClearColor(16777215,.5),x.clear();let wt=x.toneMapping;x.toneMapping=Di,cs(b,G,q),Bt.updateMultisampleRenderTarget(xt),Bt.updateRenderTargetMipmap(xt);let Tt=!1;for(let Ft=0,Lt=D.length;Ft<Lt;Ft++){let Dt=D[Ft],oe=Dt.object,ke=Dt.geometry,pe=Dt.material,ci=Dt.group;if(pe.side===Ye&&oe.layers.test(q.layers)){let re=pe.side;pe.side=De,pe.needsUpdate=!0,po(oe,G,q,ke,pe,ci),pe.side=re,pe.needsUpdate=!0,Tt=!0}}Tt===!0&&(Bt.updateMultisampleRenderTarget(xt),Bt.updateRenderTargetMipmap(xt)),x.setRenderTarget(gt),x.setClearColor(z,C),x.toneMapping=wt}function cs(b,D,G){let q=D.isScene===!0?D.overrideMaterial:null;for(let Y=0,ft=b.length;Y<ft;Y++){let gt=b[Y],wt=gt.object,Tt=gt.geometry,Ft=q===null?gt.material:q,Lt=gt.group;wt.layers.test(G.layers)&&po(wt,D,G,Tt,Ft,Lt)}}function po(b,D,G,q,Y,ft){b.onBeforeRender(x,D,G,q,Y,ft),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(x,D,G,q,b,ft),Y.transparent===!0&&Y.side===Ye&&Y.forceSinglePass===!1?(Y.side=De,Y.needsUpdate=!0,x.renderBufferDirect(G,D,q,Y,b,ft),Y.side=Fi,Y.needsUpdate=!0,x.renderBufferDirect(G,D,q,Y,b,ft),Y.side=Ye):x.renderBufferDirect(G,D,q,Y,b,ft),b.onAfterRender(x,D,G,q,Y,ft)}function hs(b,D,G){D.isScene!==!0&&(D=te);let q=zt.get(b),Y=p.state.lights,ft=p.state.shadowsArray,gt=Y.state.version,wt=H.getParameters(b,Y.state,ft,D,G),Tt=H.getProgramCacheKey(wt),Ft=q.programs;q.environment=b.isMeshStandardMaterial?D.environment:null,q.fog=D.fog,q.envMap=(b.isMeshStandardMaterial?fe:jt).get(b.envMap||q.environment),Ft===void 0&&(b.addEventListener("dispose",st),Ft=new Map,q.programs=Ft);let Lt=Ft.get(Tt);if(Lt!==void 0){if(q.currentProgram===Lt&&q.lightsStateVersion===gt)return go(b,wt),Lt}else wt.uniforms=H.getUniforms(b),b.onBuild(G,wt,x),b.onBeforeCompile(wt,x),Lt=H.acquireProgram(wt,Tt),Ft.set(Tt,Lt),q.uniforms=wt.uniforms;let Dt=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Dt.clippingPlanes=mt.uniform),go(b,wt),q.needsLights=Dc(b),q.lightsStateVersion=gt,q.needsLights&&(Dt.ambientLightColor.value=Y.state.ambient,Dt.lightProbe.value=Y.state.probe,Dt.directionalLights.value=Y.state.directional,Dt.directionalLightShadows.value=Y.state.directionalShadow,Dt.spotLights.value=Y.state.spot,Dt.spotLightShadows.value=Y.state.spotShadow,Dt.rectAreaLights.value=Y.state.rectArea,Dt.ltc_1.value=Y.state.rectAreaLTC1,Dt.ltc_2.value=Y.state.rectAreaLTC2,Dt.pointLights.value=Y.state.point,Dt.pointLightShadows.value=Y.state.pointShadow,Dt.hemisphereLights.value=Y.state.hemi,Dt.directionalShadowMap.value=Y.state.directionalShadowMap,Dt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Dt.spotShadowMap.value=Y.state.spotShadowMap,Dt.spotLightMatrix.value=Y.state.spotLightMatrix,Dt.spotLightMap.value=Y.state.spotLightMap,Dt.pointShadowMap.value=Y.state.pointShadowMap,Dt.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.currentProgram=Lt,q.uniformsList=null,Lt}function mo(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=Pn.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function go(b,D){let G=zt.get(b);G.outputColorSpace=D.outputColorSpace,G.instancing=D.instancing,G.instancingColor=D.instancingColor,G.skinning=D.skinning,G.morphTargets=D.morphTargets,G.morphNormals=D.morphNormals,G.morphColors=D.morphColors,G.morphTargetsCount=D.morphTargetsCount,G.numClippingPlanes=D.numClippingPlanes,G.numIntersection=D.numClipIntersection,G.vertexAlphas=D.vertexAlphas,G.vertexTangents=D.vertexTangents,G.toneMapping=D.toneMapping}function Nc(b,D,G,q,Y){D.isScene!==!0&&(D=te),Bt.resetTextureUnits();let ft=D.fog,gt=q.isMeshStandardMaterial?D.environment:null,wt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ii,Tt=(q.isMeshStandardMaterial?fe:jt).get(q.envMap||gt),Ft=q.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Lt=!!G.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Dt=!!G.morphAttributes.position,oe=!!G.morphAttributes.normal,ke=!!G.morphAttributes.color,pe=Di;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(pe=x.toneMapping);let ci=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,re=ci!==void 0?ci.length:0,Ht=zt.get(q),gr=p.state.lights;if(lt===!0&&(ct===!0||b!==M)){let Oe=b===M&&q.id===O;mt.setState(q,b,Oe)}let ce=!1;q.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==gr.state.version||Ht.outputColorSpace!==wt||Y.isInstancedMesh&&Ht.instancing===!1||!Y.isInstancedMesh&&Ht.instancing===!0||Y.isSkinnedMesh&&Ht.skinning===!1||!Y.isSkinnedMesh&&Ht.skinning===!0||Y.isInstancedMesh&&Ht.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ht.instancingColor===!1&&Y.instanceColor!==null||Ht.envMap!==Tt||q.fog===!0&&Ht.fog!==ft||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==mt.numPlanes||Ht.numIntersection!==mt.numIntersection)||Ht.vertexAlphas!==Ft||Ht.vertexTangents!==Lt||Ht.morphTargets!==Dt||Ht.morphNormals!==oe||Ht.morphColors!==ke||Ht.toneMapping!==pe||Rt.isWebGL2===!0&&Ht.morphTargetsCount!==re)&&(ce=!0):(ce=!0,Ht.__version=q.version);let Wi=Ht.currentProgram;ce===!0&&(Wi=hs(q,D,Y));let vo=!1,Hn=!1,vr=!1,Re=Wi.getUniforms(),Xi=Ht.uniforms;if(At.useProgram(Wi.program)&&(vo=!0,Hn=!0,vr=!0),q.id!==O&&(O=q.id,Hn=!0),vo||M!==b){Re.setValue(B,"projectionMatrix",b.projectionMatrix),Re.setValue(B,"viewMatrix",b.matrixWorldInverse);let Oe=Re.map.cameraPosition;Oe!==void 0&&Oe.setValue(B,Mt.setFromMatrixPosition(b.matrixWorld)),Rt.logarithmicDepthBuffer&&Re.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Re.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Hn=!0,vr=!0)}if(Y.isSkinnedMesh){Re.setOptional(B,Y,"bindMatrix"),Re.setOptional(B,Y,"bindMatrixInverse");let Oe=Y.skeleton;Oe&&(Rt.floatVertexTextures?(Oe.boneTexture===null&&Oe.computeBoneTexture(),Re.setValue(B,"boneTexture",Oe.boneTexture,Bt),Re.setValue(B,"boneTextureSize",Oe.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}let xr=G.morphAttributes;if((xr.position!==void 0||xr.normal!==void 0||xr.color!==void 0&&Rt.isWebGL2===!0)&&St.update(Y,G,Wi),(Hn||Ht.receiveShadow!==Y.receiveShadow)&&(Ht.receiveShadow=Y.receiveShadow,Re.setValue(B,"receiveShadow",Y.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Xi.envMap.value=Tt,Xi.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),Hn&&(Re.setValue(B,"toneMappingExposure",x.toneMappingExposure),Ht.needsLights&&Uc(Xi,vr),ft&&q.fog===!0&&it.refreshFogUniforms(Xi,ft),it.refreshMaterialUniforms(Xi,q,F,W,xt),Pn.upload(B,mo(Ht),Xi,Bt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Pn.upload(B,mo(Ht),Xi,Bt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Re.setValue(B,"center",Y.center),Re.setValue(B,"modelViewMatrix",Y.modelViewMatrix),Re.setValue(B,"normalMatrix",Y.normalMatrix),Re.setValue(B,"modelMatrix",Y.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Oe=q.uniformsGroups;for(let yr=0,kc=Oe.length;yr<kc;yr++)if(Rt.isWebGL2){let xo=Oe[yr];Et.update(xo,Wi),Et.bind(xo,Wi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wi}function Uc(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function Dc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,D,G){zt.get(b.texture).__webglTexture=D,zt.get(b.depthTexture).__webglTexture=G;let q=zt.get(b);q.__hasExternalTextures=!0,q.__hasExternalTextures&&(q.__autoAllocateDepthBuffer=G===void 0,q.__autoAllocateDepthBuffer||vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,D){let G=zt.get(b);G.__webglFramebuffer=D,G.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,G=0){A=b,w=D,R=G;let q=!0,Y=null,ft=!1,gt=!1;if(b){let Tt=zt.get(b);Tt.__useDefaultFramebuffer!==void 0?(At.bindFramebuffer(B.FRAMEBUFFER,null),q=!1):Tt.__webglFramebuffer===void 0?Bt.setupRenderTarget(b):Tt.__hasExternalTextures&&Bt.rebindTextures(b,zt.get(b.texture).__webglTexture,zt.get(b.depthTexture).__webglTexture);let Ft=b.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(gt=!0);let Lt=zt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Lt[D])?Y=Lt[D][G]:Y=Lt[D],ft=!0):Rt.isWebGL2&&b.samples>0&&Bt.useMultisampledRTT(b)===!1?Y=zt.get(b).__webglMultisampledFramebuffer:Array.isArray(Lt)?Y=Lt[G]:Y=Lt,E.copy(b.viewport),P.copy(b.scissor),N=b.scissorTest}else E.copy(K).multiplyScalar(F).floor(),P.copy(I).multiplyScalar(F).floor(),N=X;if(At.bindFramebuffer(B.FRAMEBUFFER,Y)&&Rt.drawBuffers&&q&&At.drawBuffers(b,Y),At.viewport(E),At.scissor(P),At.setScissorTest(N),ft){let Tt=zt.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+D,Tt.__webglTexture,G)}else if(gt){let Tt=zt.get(b.texture),Ft=D||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.__webglTexture,G||0,Ft)}O=-1},this.readRenderTargetPixels=function(b,D,G,q,Y,ft,gt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=zt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&gt!==void 0&&(wt=wt[gt]),wt){At.bindFramebuffer(B.FRAMEBUFFER,wt);try{let Tt=b.texture,Ft=Tt.format,Lt=Tt.type;if(Ft!==ei&&Jt.convert(Ft)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Dt=Lt===ts&&(vt.has("EXT_color_buffer_half_float")||Rt.isWebGL2&&vt.has("EXT_color_buffer_float"));if(Lt!==ki&&Jt.convert(Lt)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Lt===Ni&&(Rt.isWebGL2||vt.has("OES_texture_float")||vt.has("WEBGL_color_buffer_float")))&&!Dt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-q&&G>=0&&G<=b.height-Y&&B.readPixels(D,G,q,Y,Jt.convert(Ft),Jt.convert(Lt),ft)}finally{let Tt=A!==null?zt.get(A).__webglFramebuffer:null;At.bindFramebuffer(B.FRAMEBUFFER,Tt)}}},this.copyFramebufferToTexture=function(b,D,G=0){let q=Math.pow(2,-G),Y=Math.floor(D.image.width*q),ft=Math.floor(D.image.height*q);Bt.setTexture2D(D,0),B.copyTexSubImage2D(B.TEXTURE_2D,G,0,0,b.x,b.y,Y,ft),At.unbindTexture()},this.copyTextureToTexture=function(b,D,G,q=0){let Y=D.image.width,ft=D.image.height,gt=Jt.convert(G.format),wt=Jt.convert(G.type);Bt.setTexture2D(G,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment),D.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,q,b.x,b.y,Y,ft,gt,wt,D.image.data):D.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,q,b.x,b.y,D.mipmaps[0].width,D.mipmaps[0].height,gt,D.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,q,b.x,b.y,gt,wt,D.image),q===0&&G.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),At.unbindTexture()},this.copyTextureToTexture3D=function(b,D,G,q,Y=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ft=b.max.x-b.min.x+1,gt=b.max.y-b.min.y+1,wt=b.max.z-b.min.z+1,Tt=Jt.convert(q.format),Ft=Jt.convert(q.type),Lt;if(q.isData3DTexture)Bt.setTexture3D(q,0),Lt=B.TEXTURE_3D;else if(q.isDataArrayTexture)Bt.setTexture2DArray(q,0),Lt=B.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,q.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,q.unpackAlignment);let Dt=B.getParameter(B.UNPACK_ROW_LENGTH),oe=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ke=B.getParameter(B.UNPACK_SKIP_PIXELS),pe=B.getParameter(B.UNPACK_SKIP_ROWS),ci=B.getParameter(B.UNPACK_SKIP_IMAGES),re=G.isCompressedTexture?G.mipmaps[0]:G.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,re.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,re.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,b.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,b.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,b.min.z),G.isDataTexture||G.isData3DTexture?B.texSubImage3D(Lt,Y,D.x,D.y,D.z,ft,gt,wt,Tt,Ft,re.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(Lt,Y,D.x,D.y,D.z,ft,gt,wt,Tt,re.data)):B.texSubImage3D(Lt,Y,D.x,D.y,D.z,ft,gt,wt,Tt,Ft,re),B.pixelStorei(B.UNPACK_ROW_LENGTH,Dt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,oe),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ke),B.pixelStorei(B.UNPACK_SKIP_ROWS,pe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ci),Y===0&&q.generateMipmaps&&B.generateMipmap(Lt),At.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?Bt.setTextureCube(b,0):b.isData3DTexture?Bt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Bt.setTexture2DArray(b,0):Bt.setTexture2D(b,0),At.unbindTexture()},this.resetState=function(){w=0,R=0,A=null,At.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Wa?"display-p3":"srgb",e.unpackColorSpace=Kt.workingColorSpace===ar?"display-p3":"srgb"}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(t){console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!t}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ye?en:ac}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===en?ye:ii}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Ca=class extends ss{};Ca.prototype.isWebGL1Renderer=!0;var rs=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Pa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=oa,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ce=new V,ir=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),i=Qt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),i=Qt(i,this.array),n=Qt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),i=Qt(i,this.array),n=Qt(n,this.array),r=Qt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new _e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var sn=class extends li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};function ks(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function C0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Fn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},La=class extends Fn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cl,endingEnd:cl}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case hl:r=t,o=2*e-i;break;case ul:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hl:a=t,l=2*i-e;break;case ul:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(i-e)/(n-e),v=g*g,p=v*g,f=-d*p+2*d*v-d*g,y=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,x=(-1-m)*p+(1.5+m)*v+.5*g,S=m*p-m*v;for(let w=0;w!==o;++w)r[w]=f*a[h+w]+y*a[c+w]+x*a[l+w]+S*a[u+w];return r}},Ia=class extends Fn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Na=class extends Fn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ri=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ks(e,this.TimeBufferType),this.values=ks(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ks(t.times,Array),values:ks(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new La(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fs:e=this.InterpolantFactoryMethodDiscrete;break;case zs:e=this.InterpolantFactoryMethodLinear;break;case Lr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return zs;case this.InterpolantFactoryMethodSmooth:return Lr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&C0(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Lr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,m=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[m+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let m=0;m!==i;++m)e[d+m]=e[u+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=zs;var rn=class extends ri{};rn.prototype.ValueTypeName="bool";rn.prototype.ValueBufferType=Array;rn.prototype.DefaultInterpolation=Fs;rn.prototype.InterpolantFactoryMethodLinear=void 0;rn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends ri{};Ua.prototype.ValueTypeName="color";var Da=class extends ri{};Da.prototype.ValueTypeName="number";var ka=class extends Fn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Bi.slerpFlat(r,0,a,c-o,a,c,l);return r}},as=class extends ri{InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}};as.prototype.ValueTypeName="quaternion";as.prototype.DefaultInterpolation=zs;as.prototype.InterpolantFactoryMethodSmooth=void 0;var an=class extends ri{};an.prototype.ValueTypeName="string";an.prototype.ValueBufferType=Array;an.prototype.DefaultInterpolation=Fs;an.prototype.InterpolantFactoryMethodLinear=void 0;an.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends ri{};Oa.prototype.ValueTypeName="vector";var Fa=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},P0=new Fa,za=class{constructor(t){this.manager=t!==void 0?t:P0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";var os=class extends Vi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var qa="\\[\\]\\.:\\/",L0=new RegExp("["+qa+"]","g"),Ya="[^"+qa+"]",I0="[^"+qa.replace("\\.","")+"]",N0=/((?:WC+[\/:])*)/.source.replace("WC",Ya),U0=/(WCOD+)?/.source.replace("WCOD",I0),D0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ya),k0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ya),O0=new RegExp("^"+N0+U0+D0+k0+"$"),F0=["material","materials","bones","map"],Ba=class{constructor(t,e,i){let n=i||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ne=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(L0,"")}static parseTrackName(t){let e=O0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);F0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ne.Composite=Ba;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cm=new Float32Array(1);var nr=class extends Pa{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"158"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="158");function B0(s){let t=Math.min(1,Math.max(0,(s+.6)/1.08));return .285*Math.pow(Math.sin(Math.PI*Math.pow(t,1.35)),.76)}var gc=[0,.175,.43],V0=.205;function Hi(s,t,e){let i=B0(e),n=Math.hypot(s/.98,(t+.015)/1),r=Math.max(0,e-.48,-.6-e),a=n-i+r*1.2,o=s/.96,l=t-gc[1],c=(e-gc[2])/1.06,h=Math.hypot(o,l,c)-V0,u=.13,d=Math.max(u-Math.abs(a-h),0)/u;return Math.min(a,h)-d*d*u*.25}var H0=[{skin:[18,13],beak:[3,4],eye:[4,6],blade:[3,1],cover:[2,1],leg:[3,3],toe:[1,3],feathers:.62},{skin:[24,18],beak:[4,6],eye:[5,8],blade:[3,2],cover:[2,2],leg:[4,4],toe:[2,3],feathers:.8},{skin:[36,28],beak:[6,10],eye:[8,12],blade:[5,4],cover:[3,4],leg:[6,6],toe:[2,5],feathers:1}];function vc(s){let t=H0[s],e=[],i=[],n=[],r=[],a=[],o=(p,f,y,x)=>(e.push(...p),i.push(...f),n.push(...y||[0,0,0,0]),r.push(...x||[0,0,0,0]),e.length/4-1),l=(p,f,y,x)=>{let S=e.length/4,w=y?f:f+1;for(let R=0;R<=p;R++)for(let A=0;A<w;A++)x(R/p,A/f);for(let R=0;R<p;R++)for(let A=0;A<f;A++){let O=S+R*w+A,M=S+R*w+(A+1)%w,E=O+w,P=M+w;a.push(O,E,M,M,E,P)}},c=p=>Math.min(1,Math.max(0,p)),h=(p,f,y)=>{let x=c((y-p)/(f-p));return x*x*(3-2*x)},u=[0,.05,.13];l(...t.skin,!0,(p,f)=>{let y=Math.PI*p,x=2*Math.PI*f,S=[Math.sin(y)*Math.cos(x),Math.sin(y)*Math.sin(x),-Math.cos(y)],w=0,R=1.1;for(let P=1.1;P>0;P-=.02)if(Hi(u[0]+S[0]*P,u[1]+S[1]*P,u[2]+S[2]*P)<0){w=P,R=P+.02;break}for(let P=0;P<12;P++){let N=(w+R)/2;Hi(u[0]+S[0]*N,u[1]+S[1]*N,u[2]+S[2]*N)<0?w=N:R=N}let A=[u[0]+S[0]*w,u[1]+S[1]*w,u[2]+S[2]*w],O=.012,M=[Hi(A[0]+O,A[1],A[2])-Hi(A[0]-O,A[1],A[2]),Hi(A[0],A[1]+O,A[2])-Hi(A[0],A[1]-O,A[2]),Hi(A[0],A[1],A[2]+O)-Hi(A[0],A[1],A[2]-O)],E=Math.hypot(...M)||1;M=M.map(P=>P/E),o([...A,0],[...M,h(.13,.36,A[2]+A[1]*.75)])});for(let p of[1,-1])l(...t.beak,!1,(f,y)=>{let x=Math.PI*y,S=Math.pow(1-f,.8),w=Math.cos(x)*S,R=p*Math.sin(x)*S,A=[Math.cos(x),p*Math.sin(x),.45],O=Math.hypot(...A);o([w,R,f,1],[A[0]/O,A[1]/O,A[2]/O,1],[p,0,0,0])});for(let p of[1,-1])l(...t.eye,!0,(f,y)=>{let x=Math.PI*f,S=2*Math.PI*y,w=[Math.sin(x)*Math.cos(S),Math.cos(x),Math.sin(x)*Math.sin(S)];o([...w,2],[...w,1],[p,0,0,0])});let d=(p,f)=>{let[y,x]=f.length>.3?t.blade:t.cover;l(y,x,!1,(S,w)=>o([1-Math.pow(1-S,1.5),w*2-1,0,p],[f.at,f.open,f.fold,f.length],[f.width,f.layer,f.side,f.order],[f.foldAcross,f.foldAlong,f.bone,f.row]))},m=Math.PI/180,g=(p,f,y)=>p+(f-p)*y,v=(p,f)=>{let y=Math.max(2,Math.round(p*t.feathers)),x=Math.pow((p-1)/(y-1),.85);for(let S=0;S<y;S++)f(S/(y-1),w=>w*(p-1),x)};for(let p of[1,-1]){let f=y=>d(3,{foldAcross:0,foldAlong:0,order:0,side:p,...y,open:y.open*m,fold:y.fold*m});v(9,(y,x,S)=>{f({row:0,bone:2,at:g(.05,1,y),open:g(-80,-7,Math.pow(y,.9)),fold:g(-93,-87,y),length:.42+.23*Math.sin(Math.min(1,y*1.12)*Math.PI*.62),width:.052*S,layer:.004+.0022*(8-x(y)),order:y,foldAcross:g(0,.03,y)})}),v(8,(y,x,S)=>{f({row:1,bone:1,at:1-y,open:g(-82,-98,y),fold:g(-91,-94,y),length:g(.41,.36,y),width:.058*S,layer:.024+.0022*x(y),order:y,foldAcross:g(0,-.075,y),foldAlong:g(0,-.02,y)})}),v(3,(y,x,S)=>{f({row:5,bone:0,at:g(.95,.35,y),open:g(-100,-106,y),fold:g(-93,-97,y),length:g(.36,.28,y),width:.066*S,layer:.046+.004*x(y),order:y,foldAcross:g(-.09,-.13,y),foldAlong:g(.08,.03,y)})}),v(7,(y,x,S)=>{f({row:2,bone:2,at:g(0,.95,y),open:g(-78,-14,y),fold:g(-92,-88,y),length:g(.2,.17,y),width:.044*S,layer:.05+.0015*(6-x(y)),order:y,foldAcross:g(0,.02,y)})}),v(8,(y,x,S)=>{f({row:2,bone:1,at:1-y,open:g(-80,-98,y),fold:g(-91,-94,y),length:g(.2,.21,y),width:.05*S,layer:.062+.0015*x(y),order:y,foldAcross:g(0,-.075,y)})}),v(9,(y,x,S)=>{f({row:3,bone:1,at:1.12-1.2*y,open:g(-76,-98,y),fold:g(-88,-94,y),length:.125,width:.044*S,layer:.074+.0012*x(y),order:y,foldAcross:g(.01,-.09,y),foldAlong:.01})});for(let y of[0,1])v(8,(x,S,w)=>{let R=S(x);f({row:4,bone:y?1:R<2.5?2:1,at:y?1.06-1.15*x:R<2.5?.55-.25*R:1.02-.27*(R-3),open:g(-70,-98,x),fold:g(-84,-94,x),length:.085,width:.042*w,layer:.083+.006*y,order:x,foldAcross:g(.01,-.1,x),foldAlong:.022+y*.03})});v(5,(y,x,S)=>{f({row:6,bone:0,at:g(.7,0,y),open:g(-98,-104,y),fold:g(-94,-98,y),length:.2,width:.062*S,layer:.09+.002*x(y),order:y,foldAcross:g(-.08,-.17,y),foldAlong:g(.12,.05,y)})})}v(10,(p,f,y)=>{let x=p*2-1;d(4,{at:0,open:x,fold:0,length:.52-.05*Math.abs(x),width:.05*y,layer:.012*(1-Math.abs(x)),side:Math.sign(x),order:Math.abs(x),foldAcross:0,foldAlong:0,bone:0,row:7})});for(let p of[1,-1]){l(...t.leg,!0,(f,y)=>o([f,y*2*Math.PI,0,5],[0,0,0,0],[p,0,0,0]));for(let f of[-.5,0,.5,Math.PI])l(...t.toe,!0,(y,x)=>o([y,x*2*Math.PI,f,6],[0,0,0,0],[p,0,0,0]))}return{A:new Float32Array(e),B:new Float32Array(i),C:new Float32Array(n),D:new Float32Array(r),index:new Uint16Array(a)}}var lr=class{constructor(t){this.flock=t,this.margin=140,this.softShadows=!0,this.fine=!0,this.samples=4,this.baths=[],this.ready=!1,this.lost=!1;let e=this.canvas=document.createElement("canvas");e.className="bird-canvas",e.setAttribute("aria-hidden","true"),document.documentElement.appendChild(e);let i=this.renderer=new ss({canvas:e,alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});i.setClearColor(0,0),i.autoClear=!0,i.info.autoReset=!0,i.outputColorSpace=ii,i.debug.onShaderError=(o,l,c,h)=>console.error("Bird UI shader",o.getShaderInfoLog(c),o.getShaderInfoLog(h)),e.addEventListener("webglcontextlost",o=>{o.preventDefault(),this.lost=!0}),e.addEventListener("webglcontextrestored",()=>{this.lost=!1,t.changed=!0}),this.camera=new On,this.scene=new rs;let n=()=>({value:new V});this.uniforms={uView:{value:new ae(0,0,1,1)},uTilt:{value:new $t(It,xe)},uNight:{value:0},uKey:n(),uSky:n(),uBounce:n(),uShade:n(),uStone:n(),uFill:n(),uLine:n(),uPool:n(),uFlat:{value:0}},this.setLight(t.theme,1);let r={transparent:!0,blending:Va,blendSrc:sr,blendDst:Ln,blendSrcAlpha:sr,blendDstAlpha:Ln};this.birdMaterial=new sn({glslVersion:es,vertexShader:bo,fragmentShader:wo,uniforms:this.uniforms,side:Ye,...r});let a={glslVersion:es,side:Ye,depthWrite:!1,...r};this.shadowMaterial=new sn({...a,vertexShader:So,fragmentShader:Eo,uniforms:this.uniforms,depthTest:!1}),this.bitMaterial=new sn({...a,vertexShader:To,fragmentShader:Ao,uniforms:this.uniforms}),this.bathMaterial=()=>new sn({...a,vertexShader:Ro,fragmentShader:Co,depthWrite:!0,depthFunc:Ha,uniforms:{...this.uniforms,uSpot:{value:new ae},uSamples:{value:4},uWater:{value:new ae},uRings:{value:Array.from({length:8},()=>new ae(0,0,9,0))}}})}setLight(t,e,i=0,n=1){let r=this.uniforms,a=t.light,o=0,l=(h,u)=>{let d=u-h;return o=Math.max(o,Math.abs(d)),Math.abs(d)<.002?u:h+d*e};for(let[h,u]of[["uKey",a.key],["uSky",a.sky],["uBounce",a.bounce],["uShade",a.shade],["uStone",a.stone],["uFill",t.flat.fill],["uLine",t.flat.line],["uPool",t.flat.water]]){let d=r[h].value;d.set(l(d.x,u[0]),l(d.y,u[1]),l(d.z,u[2]))}r.uNight.value=l(r.uNight.value,a.night);let c=i-r.uFlat.value;return o=Math.max(o,Math.abs(c)),r.uFlat.value=Math.abs(c)<.01?i:r.uFlat.value+c*n,o>0}async build(){let t=()=>new Promise(e=>setTimeout(e));this.batches=[];for(let e of[0,1,2])await t(),this.batches.push(this.birdBatch(e));this.shadows=this.shadowBatch(),this.bits=this.bitBatch(),await t(),await this.compile(),this.flock.changed=!0}birdBatch(t){let e=vc(t),i=new os;for(let n of"ABCD")i.setAttribute("a"+n,new _e(e[n],4));return i.setIndex(new _e(e.index,1)),this.batch(i,10,this.birdMaterial,3,t===2?300:ds)}square(){let t=new os;return t.setAttribute("aA",new _e(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),t.setIndex([0,1,2,0,2,3]),t}shadowBatch(){return this.batch(this.square(),2,this.shadowMaterial,1,ds)}bitBatch(){return this.batch(this.square(),2,this.bitMaterial,2,on+fs)}batch(t,e,i,n,r){let a=new Float32Array(r*e*4),o=new nr(a,e*4,1);o.setUsage(oc);for(let c=0;c<e;c++)t.setAttribute("i"+c,new ir(o,4,c*4));t.instanceCount=0;let l=new He(t,i);return l.frustumCulled=!1,l.renderOrder=n,this.scene.add(l),{data:a,buffer:o,geometry:t,stride:e*4,count:0,mesh:l,most:r}}addBath(){let t={x:0,y:0,level:3,time:0,lively:0,spring:0,shown:!1,ready:!1,rings:Array.from({length:8},()=>[0,0,9,0]),next:0};return this.baths.push(t),t}buildBath(t){t.building=!0;let e=this.square();e.instanceCount=1;let i=t.mesh=new He(e,this.bathMaterial());i.frustumCulled=!1,i.renderOrder=0;let n=new rs;n.add(i);let r=()=>{this.scene.add(i),t.ready=!0,this.flock.changed=!0};this.renderer.compileAsync?this.renderer.compileAsync(n,this.camera).then(r):r()}async compile(){for(let t of[...this.batches,this.shadows,this.bits])t.geometry.instanceCount=1;this.renderer.compileAsync&&await this.renderer.compileAsync(this.scene,this.camera),this.ready=!0}dispose(){this.lost=!0,this.renderer.dispose(),this.renderer.forceContextLoss(),this.canvas.remove()}measure(){this.canvas.style.display="none";let t=document.documentElement;this.pageHeight=Math.max(t.scrollHeight,window.innerHeight),this.pageWidth=t.clientWidth,this.canvas.style.display="";let e=this.pageWidth,i=Math.min(window.innerHeight+this.margin*2,this.pageHeight),n=window.devicePixelRatio||1;(e!==this.width||i!==this.height||n!==this.dpr)&&(this.width=e,this.height=i,this.dpr=n,this.renderer.setPixelRatio(n),this.renderer.setSize(e,i)),this.top=-1,this.flock.changed=!0}place(){let t=Math.round(Q(window.scrollY-this.margin,0,Math.max(0,this.pageHeight-this.height)));return t===this.top?!1:(this.top=t,this.flock.changed=!0,this.canvas.style.transform=`translate3d(0,${t}px,0)`,!0)}draw(){if(!this.ready||this.lost)return;let t=this.uniforms,e=this.shadows;t.uView.value.set(0,this.top,this.width,this.height);for(let i of this.batches)i.count=0;e.count=0,this.drawBits(),this.drawBaths();for(let i of this.flock.birds){if(i.mode==="gone"||e.count>=e.most)continue;let n=i.scale*(1+Math.max(i.y,0)*9e-4),r=i.z*It-i.y*xe-this.top,a=n*3.2,o=i.z*It-this.top;if(i.x<-a||i.x>this.width+a||Math.max(r,o)<-a||Math.min(r,o)>this.height+a)continue;let l=n*this.dpr,c=this.batches[l>74?2:l>(this.fine?30:46)?1:0];c.count>=c.most&&(c=this.batches[1]);let h=c.data,u=c.count++*c.stride,d=i.standing=i.info.stand*(1+i.stretch)*ut(1,.86,Math.max(i.tuck,i.gray,i.doze)),m=i.pitch,g=i.y+i.hop+d*n,v=Math.cos(i.yaw/2),p=Math.sin(i.yaw/2),f=Math.cos(-m/2),y=Math.sin(-m/2),x=Math.cos(i.roll/2),S=Math.sin(i.roll/2);h[u++]=i.x,h[u++]=g,h[u++]=i.z,h[u++]=n,h[u++]=v*y*x+p*f*S,h[u++]=p*f*x-v*y*S,h[u++]=v*f*S-p*y*x,h[u++]=v*f*x+p*y*S,h[u++]=i.headYaw,h[u++]=-i.headPitch,h[u++]=-i.roll*.75,h[u++]=m*ut(.8,.7,we(.4,.8,m));let w=Math.sin(i.beatPhase),R=1-i.fold,A=Math.max(0,Math.cos(i.beatPhase))*i.beatSize*R,O=i.scale>28?.2:.34;h[u++]=Q(i.fold+A*O,0,1),h[u++]=.12+w*.88*i.beatSize+i.flare*.3,h[u++]=Math.sin(i.beatPhase-1.15)*.62*i.beatSize-.05,h[u++]=i.flare*.85+Math.cos(i.beatPhase)*-.22*i.beatSize,h[u++]=i.tail,h[u++]=i.tailPitch,h[u++]=i.legs,h[u++]=i.puff,h[u++]=i.species,h[u++]=i.seed,h[u++]=i.blink,h[u++]=i.gray;let M=i.info.shape;h[u++]=M[0],h[u++]=M[1],h[u++]=M[2],h[u++]=M[3],h[u++]=i.info.tail,h[u++]=i.info.wing,h[u++]=d+i.hop/n*.2,h[u++]=i.alpha,h[u++]=i.neck,h[u++]=i.mode==="fly"?.25:1,h[u++]=Math.round(i.doze*100)+i.peek*(i.seed%2<1?-.45:.45),h[u++]=i.glide*.5*R,h[u++]=i.crest,h[u++]=i.info.long,h[u++]=i.info.eye,h[u++]=i.info.flat;let E=Math.max(i.y+i.hop-(i.spot?.ground||0),0),P=e.data,N=e.count++*e.stride,z=E/n;P[N++]=i.x+E*.4+n*.08,P[N++]=o+this.top+E*.1+n*.04-(i.spot?.ground||0)*xe,P[N++]=n,P[N++]=this.softShadows?Math.min(z*.075,.95):.12,P[N++]=i.yaw,P[N++]=R,P[N++]=i.alpha*ut(.42,.24,Q(z/5,0,1))*(1-Q(z/26,0,.85))*ut(1,1.25,t.uNight.value),P[N++]=1}for(let i of[...this.batches,e,this.bits])i.geometry.instanceCount=i.count,i.mesh.visible=i.count>0,i.count&&(i.buffer.addUpdateRange?(i.buffer.clearUpdateRanges(),i.buffer.addUpdateRange(0,i.count*i.stride)):i.buffer.updateRange.count=i.count*i.stride,i.buffer.needsUpdate=!0);this.renderer.render(this.scene,this.camera)}drawBits(){let t=this.bits,e=t.data;t.count=0;for(let i of this.flock.bits){if(t.count>=t.most)break;let n=i.seed?i.control.x+i.x:i.x,r=i.seed?i.control.y/It+i.z:i.z,a=i.y+(i.drop||0),o=t.count++*t.stride;e[o++]=n,e[o++]=a,e[o++]=r,e[o++]=i.size,e[o++]=i.angle,e[o++]=i.kind,e[o++]=Q(i.alpha,0,1),e[o++]=i.stretch}for(let i of this.flock.heaps)i.draw(t)}drawBaths(){for(let t of this.baths){if(!t.building){t.shown&&this.buildBath(t);continue}if(!t.ready||(t.mesh.visible=t.shown,!t.shown))continue;let e=t.mesh.material.uniforms;e.uSpot.value.set(t.x,t.y,this.dpr,t.y/It),e.uSamples.value=this.dpr>1.6||this.samples<4?2:4,e.uWater.value.set(t.level,t.time,t.lively,t.spring),t.rings.forEach((i,n)=>e.uRings.value[n].fromArray(i))}}},Ie=(s,t,e,i,n)=>{let r=(l,c)=>{let h=Math.abs(l-s-e/2)-e/2+n,u=Math.abs(c-t-i/2)-i/2+n;return Math.hypot(Math.max(h,0),Math.max(u,0))+Math.min(Math.max(h,u),0)-n},a=[],o=Math.max(6,Math.round(n/2.5));for(let[l,c,h]of[[s+e-n,t+n,-.5],[s+e-n,t+i-n,0],[s+n,t+i-n,.5],[s+n,t+n,1]])for(let u=0;u<=o;u++){let d=(h+u/o*.5)*Math.PI;a.push([l+Math.cos(d)*n,c+Math.sin(d)*n])}return r.loops=[_c(a)],r.rect=[s,t,e,i,n],r},Ge=(s,t,e)=>Ie(s-e,t-e,2*e,2*e,e);function yc(s,t){let e=[];for(let r=0;r<88;r++){let a=r/88*kt,o=Math.sin(a);e.push([s/2+16*o*o*o/33*s,t*.42-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/30.5*t])}let n=(r,a)=>{let o=1e9,l=!1;for(let c=0,h=87;c<88;h=c++){let[u,d]=e[h],[m,g]=e[c],v=m-u,p=g-d,f=Q(((r-u)*v+(a-d)*p)/(v*v+p*p),0,1),y=r-u-v*f,x=a-d-p*f;o=Math.min(o,y*y+x*x),d>a!=g>a&&r<v*(a-d)/p+u&&(l=!l)}return Math.sqrt(o)*(l?-1:1)};return n.loops=[_c(e)],n}function _c(s){let t=[],i=0;for(let r=0;r<s.length;r++){let a=s[r],o=s[(r+1)%s.length],l=Math.hypot(o[0]-a[0],o[1]-a[1]);if(l<1e-6)continue;let c=i;for(;c<l;c+=1.5)t.push([ut(a[0],o[0],c/l),ut(a[1],o[1],c/l)]);i=c-l}let n=t.length;for(let r=0;r<n;r++){let a=t[(r+n-2)%n],o=t[(r+2)%n],l=o[0]-a[0],c=o[1]-a[1],h=Math.hypot(l,c)||1;t[r][2]=c/h,t[r][3]=-l/h}return{points:t,length:n*1.5,at(r,a){let o=(r/1.5%n+n)%n,l=Math.floor(o),c=o-l,h=t[l],u=t[(l+1)%n];return[ut(h[0],u[0],c)+ut(h[2],u[2],c)*a,ut(h[1],u[1],c)+ut(h[3],u[3],c)*a,h[2],h[3]]}}}var $e=46,G0=[64,118,222],Nt=(s,t=1)=>`rgba(${s[0]|0},${s[1]|0},${s[2]|0},${t})`,Bn=(s,t)=>s.map(e=>Q(e*t,0,255)),Za=s=>{let t=s>>>0||1;return(e=0,i=1)=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,e+((n^n>>>14)>>>0)/4294967296*(i-e)}},Gi=(s,t,e)=>{s.beginPath(),t.forEach((i,n)=>n?s.lineTo(i[0],i[1]):s.moveTo(i[0],i[1])),e&&s.closePath()},xc=(s,t)=>s.points.map(e=>[e[0]+e[2]*t,e[1]+e[3]*t]);function Je(s,t,e,i,n,r){s.save(),s.shadowColor=t,s.shadowBlur=e*s.scaling,s.shadowOffsetX=(4e3+i)*s.scaling,s.shadowOffsetY=n*s.scaling,s.translate(-4e3,0),r(),s.restore()}var bi=(s,t,e,i="")=>{if(s.rect){let[h,u,d,m,g]=s.rect;return`<rect class="${e}" x="${h-t}" y="${u-t}" width="${d+2*t}" height="${m+2*t}" rx="${g+t}" ${i}/>`}let n=s.loops[0].points,r=n.map(h=>h[0]),a=n.map(h=>h[1]),o=(Math.min(...r)+Math.max(...r))/2,l=(Math.min(...a)+Math.max(...a))/2,c=1+t/(Math.max(...r)-o);return`<path class="${e}" stroke-linejoin="round" d="M${n.map(h=>(o+(h[0]-o)*c).toFixed(1)+","+(l+(h[1]-l)*c).toFixed(1)).join("L")}Z" ${i}/>`},wi=(s,t={})=>Object.assign(W0(s,t),{clean:bi(s,(t.rim||6)/2,t.floor===!1?"bird-shape is-open":"bird-shape")}),W0=(s,{rim:t=6,floor:e=!0,seed:i=1})=>function*(n,r){let a=Za(i*7919),o=h=>{n.beginPath();for(let u of s.loops)xc(u,u.inner?-h:h).forEach((d,m)=>m?n.lineTo(d[0],d[1]):n.moveTo(d[0],d[1])),n.closePath()},l=(h,u)=>{n.lineWidth=u;for(let d of s.loops)Gi(n,xc(d,d.inner?-h:h),!0),n.stroke()};n.lineCap=n.lineJoin="round",n.strokeStyle=n.fillStyle="#000";let c=e?()=>{o(t-1),n.fill("evenodd")}:()=>l(t/2,t-1);if(r.haze&&!e&&Je(n,Nt(r.haze,.34),22,0,-6,()=>l(t/2,14)),Je(n,Nt(r.shade,r.drop*.62),13,3,6,c),Je(n,Nt(r.shade,r.drop),3,.8,1.6,c),yield,e){let h=1e9,u=-1e9;for(let m of s.loops[0].points)h=Math.min(h,m[1]),u=Math.max(u,m[1]);let d=n.createLinearGradient(0,h,0,u);d.addColorStop(0,Nt(r.floorEdge)),d.addColorStop(.55,Nt(r.floor)),d.addColorStop(1,Nt(r.floor)),n.save(),o(1),n.fillStyle=d,n.fill("evenodd"),n.clip("evenodd"),Je(n,Nt(r.shade,r.inner),5,1.4,2.4,()=>l(2,4)),Je(n,Nt(r.shade,r.inner*.7),1.5,.3,.7,()=>l(2,4)),n.restore(),yield}n.strokeStyle=Nt(r.gap),l(t/2,t-1.6);for(let h of s.loops){let u=h.inner?-1:1,d=Math.round(h.length*t/18);for(let m=0;m<d;m++){m%10===9&&(yield);let g=m/d,v=a(.7,1.3),p=Math.min(a(20,58),h.length*.22),f=a(0,h.length),y=r.twigs[Math.floor(a(0,r.twigs.length))],x=a()<.5,S=x?a(.02,.3):a(.7,.98),w=x?a(.62,.98):a(.02,.38),R=a(-.16,.16),A=Math.max(3,Math.round(p/5)),O=[];for(let M=0;M<=A;M++){let E=M/A,P=Q(ut(S,w,E*E*(3-2*E))+R*Math.sin(E*Math.PI),.03,.97),N=h.at(f+E*p,u*(.5+P*(t-1)));N.push(P*2-1),O.push(N)}n.save(),n.translate(.35,.75),Gi(n,O),n.strokeStyle=Nt(r.gap,.42),n.lineWidth=v+.5,n.stroke(),n.restore();for(let M=0;M<A;M++){let E=O[M],P=O[M+1],N=(E[4]+P[4])/2,z=Math.sqrt(1-N*N*.9),C=Math.max(0,(E[2]*N*-.46+E[3]*N*-.62)*u+z*.64),U=(.5+.66*C)*ut(.8,1.08,g);n.beginPath(),n.moveTo(E[0],E[1]),n.lineTo(P[0],P[1]),n.lineWidth=v*(M===0||M===A-1?.8:1),n.strokeStyle=Nt(Bn(y,U)),n.stroke(),g>.45&&C>.62&&(n.beginPath(),n.moveTo(E[0]-.2,E[1]-.28),n.lineTo(P[0]-.2,P[1]-.28),n.lineWidth=v*.36,n.strokeStyle=r.frost?Nt(r.frost,a()<.55?a(.12,.6):0):Nt([255,250,234],.34),n.stroke())}}if(!h.inner)for(let m=0,g=Math.round(h.length/52);m<g;m++){let v=(m+a(.1,.9))/g*h.length,p=a()<.5?-1:1,f=h.at(v,t*.6),y=h.at(v+p*a(8,13),t+a(.4,1.8)),x=r.twigs[Math.floor(a(0,r.twigs.length))];n.beginPath(),n.moveTo(f[0],f[1]),n.lineTo(y[0],y[1]),n.lineWidth=a(.7,1.05),n.strokeStyle=Nt(Bn(x,.86)),n.stroke()}if(r.snow&&!h.inner)for(let m=0;m<h.length;m+=a(9,20)){if(h.at(m,0)[3]>.1?a()<.8:a()<.12)continue;let v=a(8,24),p=[];for(let f=0;f<=5;f++)p.push(h.at(m+v*f/5,t*(.62+.06*Math.sin(f*2))));Gi(n,p),n.lineWidth=a(1.6,3.1),n.strokeStyle=Nt([206,220,238],.9),n.stroke(),n.save(),n.translate(-.3,-.55),Gi(n,p),n.lineWidth*=.72,n.strokeStyle=Nt(r.frost),n.stroke(),n.restore()}yield}},ls=s=>{let{from:[t,e],to:[i,n]}=s,r=(e+n)/2,a=`M${t},${r}H${i}`;return Object.assign(X0(s),{clean:s.bare?"":`<path class="bird-glow" d="${a}"/><path class="bird-rule" d="${a}"/>`})},X0=({from:s,to:t,thick:e=[3.6,2],bend:i=2,twigs:n=3,seed:r=1,haze:a=!0,buds:o=!0,ties:l})=>function*(c,h){let u=Za(r*104729),d=t[0]-s[0],m=t[1]-s[1],g=Math.hypot(d,m),v=d/g,p=m/g,f=u(0,kt),y=[],x=[],S=P=>{let N=i*(Math.sin(P*g/74+f)*.6+Math.sin(P*g/31+f*2)*.28)*Math.min(1,P*8,(1-P)*8+.4);return[s[0]+d*P-p*N,s[1]+m*P+v*N]},w=[];for(let P=0,N=Math.max(8,Math.round(g/4));P<=N;P++){let z=P/N;w.push([...S(z),ut(e[0],e[1],z)*(1+.07*Math.sin(z*g/9+f))])}y.push(w);for(let P=0;P<n;P++){let N=Q((P+.5+u(-.28,.28))/n,.04,.96),z=S(N),C=P%2?1:-1,U=ut(e[0],e[1],N),W=C*u(.45,.85),F=u(9,17)+U*1.5,J=[];for(let I=0;I<=5;I++){let X=I/5,et=W*(1-.35*X),lt=v*Math.cos(et)-p*Math.sin(et),ct=p*Math.cos(et)+v*Math.sin(et);J.push([z[0]+lt*F*X,z[1]+ct*F*X,ut(U*.5,.65,X)])}y.unshift(J);let Z=J[5],K=J[4];if(o&&x.push([Z[0],Z[1],Math.atan2(Z[1]-K[1],Z[0]-K[0]),u(1.5,2),u()<.6]),o&&u()<.6){let I=J[3];x.push([I[0],I[1],Math.atan2(p,v)+W*1.9,1.25,!1])}}let R=w[w.length-1],A=w[w.length-3];o&&x.push([R[0],R[1],Math.atan2(R[1]-A[1],R[0]-A[0]),e[1]*.95+.4,!0]);let O=(P,N,z)=>{let C=[],U=[];P.forEach((W,F)=>{let J=P[Math.max(F-1,0)],Z=P[Math.min(F+1,P.length-1)],K=Z[0]-J[0],I=Z[1]-J[1],X=Math.hypot(K,I)||1,et=W[2]*N,lt=W[0]-.24*W[2]*z,ct=W[1]-.46*W[2]*z;C.push([lt+I/X*et,ct-K/X*et]),U.push([lt-I/X*et,ct+K/X*et])}),Gi(c,[...C,...U.reverse()],!0)},M=()=>{for(let P of y)O(P,1,0),c.fill()};c.lineCap=c.lineJoin="round",c.fillStyle=c.strokeStyle="#000",h.haze&&a&&(Je(c,Nt(h.haze,.34),26,0,-8,()=>{c.lineWidth=13,Gi(c,w),c.stroke()}),yield),Je(c,Nt(h.shade,h.drop*.55),10,3,7,M),Je(c,Nt(h.shade,h.drop*.9),2.5,.8,2,M),yield;let E=(P,N)=>N<.5?P[0].map((z,C)=>ut(z,P[1][C],N*2)):P[1].map((z,C)=>ut(z,P[2][C],N*2-1));for(let P of y)for(let N=0;N<6;N++)O(P,1-N/6*.9,N/6),c.fillStyle=Nt(E(h.bark,N/5)),c.fill();yield,c.save(),c.beginPath(),O(w,1,0),c.clip();for(let P=0,N=g/4;P<N;P++){let z=u(0,.98),C=u(-.8,.9),U=S(z),W=S(Math.min(1,z+u(5,15)/g)),F=ut(e[0],e[1],z);c.beginPath(),c.moveTo(U[0]-p*C*F,U[1]+v*C*F),c.lineTo(W[0]-p*C*F,W[1]+v*C*F),c.lineWidth=u(.35,.7),c.strokeStyle=u()<.6?Nt(h.mark,u(.12,.34)):Nt(h.bark[2],u(.2,.5)),c.stroke()}for(let P=u(4,14);P<g;P+=u(7,26)){let N=S(P/g),z=ut(e[0],e[1],P/g),C=u(-.7,.1),U=C+u(.5,1.1);c.beginPath(),c.moveTo(N[0]-p*C*z,N[1]+v*C*z),c.quadraticCurveTo(N[0]+v*.9-p*(C+U)/2*z,N[1]+p*.9+v*(C+U)/2*z,N[0]-p*U*z,N[1]+v*U*z),c.lineWidth=u(.5,1.1),c.strokeStyle=Nt(h.mark,u(.3,.62)),c.stroke()}if(c.restore(),yield,h.snow)for(let P=0;P<w.length-3;P++){if(u()<.3)continue;let N=w.slice(P,P+3).map(z=>[z[0],z[1]-z[2]*.72]);Gi(c,N),c.lineWidth=w[P][2]*u(.55,.85),c.strokeStyle=Nt([206,220,238],.95),c.stroke(),c.save(),c.translate(0,-.6),Gi(c,N),c.lineWidth*=.7,c.strokeStyle=Nt(h.frost),c.stroke(),c.restore()}else if(h.frost)for(let P of y)for(let N=0;N<P.length-1;N++){if(u()<.35)continue;let z=P[N],C=P[N+1];c.beginPath(),c.moveTo(z[0]-.3*z[2],z[1]-z[2]*.78),c.lineTo(C[0]-.3*C[2],C[1]-C[2]*.78),c.lineWidth=u(.5,1.05),c.strokeStyle=Nt(h.frost,u(.18,.62)),c.stroke()}for(let[P,N,z,C,U]of x)for(let W=0;W<4;W++){let F=1-W/4*.8;c.save(),c.translate(P-.25*C*W/4,N-.4*C*W/4),c.rotate(z),c.beginPath(),c.moveTo(-C*.7*F,0),c.bezierCurveTo(-C*.5*F,-C*1.25*F,C*1.1*F,-C*.95*F,C*2.1*F,0),c.bezierCurveTo(C*1.1*F,C*.95*F,-C*.5*F,C*1.25*F,-C*.7*F,0),c.fillStyle=Nt(E(U?h.tip:h.bud,W/3)),c.fill(),c.restore()}for(let P of l||[]){let N=S(P),z=ut(e[0],e[1],P);for(let C=0;C<4;C++){let U=N[0]+(C-1.5)*1.35;c.beginPath(),c.moveTo(U+.7,N[1]-z-.5),c.quadraticCurveTo(U-.7,N[1],U-.3,N[1]+z+2.6),c.lineWidth=1.5,c.strokeStyle=Nt(h.mark,.55),c.stroke(),c.lineWidth=.95,c.strokeStyle=Nt(Bn(h.twine,.88+.08*C)),c.stroke()}}},$a=s=>{let{x:t,y:e,rx:i=21,ry:n=11,deep:r=15}=s,a=e+n+r*.62,o=[[-11,1],[-4,2.5],[4,2.5],[11,1],[-7.5,-2.5],[0,-1.5],[7.5,-2.5],[-3,-5],[4,-5]];return Object.assign(q0(s),{clean:`<path class="bird-shape" d="M${t-i},${e}C${t-i*.98},${e+r*.75} ${t-i*.62},${a} ${t},${a}S${t+i*.98},${e+r*.75} ${t+i},${e}"/><ellipse class="bird-shape" cx="${t}" cy="${e}" rx="${i}" ry="${n}"/>`+o.map(([l,c])=>`<ellipse class="bird-grain" cx="${t+l}" cy="${e+c}" rx="2.6" ry="1.9"/>`).join("")})},q0=({x:s,y:t,rx:e=21,ry:i=11,deep:n=15,seed:r=1,kinds:a})=>function*(o,l){let c=Za(r*6151),h=(v,p,f=0)=>[s+Math.cos(v)*e*p,t+Math.sin(v)*i*p+f],u=()=>l.twigs[Math.floor(c(0,l.twigs.length))],d=()=>{o.beginPath(),o.ellipse(s,t,e,i,0,Math.PI,kt),o.bezierCurveTo(s+e*.98,t+n*.75,s+e*.62,t+i+n*.62,s,t+i+n*.62),o.bezierCurveTo(s-e*.62,t+i+n*.62,s-e*.98,t+n*.75,s-e,t)},m=(v,p,f,y)=>{o.beginPath(),v.forEach((x,S)=>S?o.lineTo(x[0],x[1]):o.moveTo(x[0],x[1])),o.lineWidth=p+.6,o.strokeStyle=Nt(l.gap,.5),o.save(),o.translate(.3,.7),o.stroke(),o.restore(),o.lineWidth=p,o.strokeStyle=Nt(Bn(f,y)),o.stroke()};o.lineCap=o.lineJoin="round",o.fillStyle=o.strokeStyle="#000",l.haze&&Je(o,Nt(l.haze,.34),20,0,0,()=>{d(),o.fill()}),Je(o,Nt(l.shade,l.drop*.8),9,4,6,()=>{d(),o.fill()}),Je(o,Nt(l.shade,l.drop),3,1,2,()=>{d(),o.fill()}),yield,d(),o.fillStyle=Nt(l.gap),o.fill(),o.save(),o.clip();for(let v=0;v<6;v++)for(let p=0;p<9;p++){let f=(v+c(-.2,.3))/5.4,y=Math.PI*(p/9+c(-.05,.02)),x=y+c(.5,.85),S=[],w=ut(1,.6,f*f);for(let R=0;R<=6;R++){let A=ut(y,x,R/6);S.push([s+Math.cos(A)*e*w*1.02,t+Math.sin(A)*i*ut(1.05,.95,f)+f*n*.62+(p+v)%2*.5])}m(S,c(.9,1.5),u(),(.62+.42*Math.max(0,-Math.cos((y+x)/2)*.5+.45))*ut(1.05,.68,f))}o.restore(),yield,o.save(),o.beginPath(),o.ellipse(s,t,e-2,i-1.6,0,0,kt),o.fillStyle=Nt(l.gap.map((v,p)=>ut(v,l.floor[p],.22))),o.fill(),o.clip(),Je(o,Nt(l.shade,.6),5,2,3,()=>{o.lineWidth=5,o.beginPath(),o.ellipse(s,t,e,i,0,0,kt),o.stroke()});let g=[];for(let v=0;v<84;v++){let p=c(0,kt),f=Math.sqrt(c())*.88;g.push([s+Math.cos(p)*e*f,t+Math.sin(p)*i*f+1.4-(1-f)*5.5,v])}g.sort((v,p)=>v[1]-p[1]);for(let[v,p,f]of g)Z0(o,v,p,Ei[a[f%a.length]]*.98,c(0,kt),a[f%a.length],l);o.restore(),yield;for(let v=0;v<34;v++){let p=c(0,kt),f=p+c(.5,1.1),y=c(.95,1.06),x=[];for(let w=0;w<=7;w++)x.push(h(ut(p,f,w/7),y+.03*Math.sin(w)));let S=(p+f)/2;m(x,c(.8,1.4),u(),.74+.36*Q(-Math.cos(S)*.45-Math.sin(S)*.55+.4,0,1)),l.frost&&c()<(l.snow?.75:.45)&&(o.beginPath(),x.forEach((w,R)=>R?o.lineTo(w[0]-.2,w[1]-.7):o.moveTo(w[0]-.2,w[1]-.7)),o.lineWidth=l.snow?1.1:.6,o.strokeStyle=Nt(l.frost,l.snow?.85:.4),o.stroke())}},Y0={millet:[236,186,88],sunflower:[48,44,47],corn:[248,190,54],peanut:[214,168,110],nyjer:[66,55,46],safflower:[247,240,222]};function Z0(s,t,e,i,n,r,a){let o=Y0[r],l=a.haze?.74:1,[c,h]={millet:[.62,.52],sunflower:[1,.5],corn:[.86,.66],peanut:[1.15,.5],nyjer:[.95,.3],safflower:[.86,.46]}[r];s.fillStyle=Nt(a.shade,.45),s.beginPath(),s.ellipse(t+.5,e+.8,i*c,i*h,n,0,kt),s.fill(),s.fillStyle=Nt(Bn(o,.8*l)),s.beginPath(),s.ellipse(t,e,i*c,i*h,n,0,kt),s.fill(),s.fillStyle=Nt(Bn(o,1.18*l)),s.beginPath(),s.ellipse(t-i*.14,e-i*.18,i*c*.58,i*h*.5,n,0,kt),s.fill(),r==="sunflower"&&(s.strokeStyle=Nt([232,226,212],.8*l),s.lineWidth=i*.16,s.beginPath(),s.moveTo(t-Math.cos(n)*i*.7,e-Math.sin(n)*i*.7),s.lineTo(t+Math.cos(n)*i*.7,e+Math.sin(n)*i*.7),s.stroke())}function*Mc(s,t,e,i,n){let r=Q(Math.ceil(window.devicePixelRatio||1),2,3);s.width=Math.round((e+$e*2)*r),s.height=Math.round((i+$e*2)*r),Object.assign(s.style,{left:-$e+"px",top:-$e+"px",width:s.width/r+"px",height:s.height/r+"px"});let a=s.getContext("2d");a.scaling=r,a.scale(r,r),a.translate($e,$e),yield;for(let o of t)a.save(),yield*o(a,Fe[n].wood),a.restore()}function*bc(s,t,e,i,n){let r=Math.min(window.devicePixelRatio||1,3),a=Math.round((e+$e*2)*r),o=Math.round((i+$e*2)*r),l=new ImageData(a,o),c=l.data;for(let h=0,u=0;h<o;h++,h%12||(yield))for(let d=0;d<a;d++,u+=4){let m=t((d+.5)/r-$e,(h+.5)/r-$e)-n-5;[c[u],c[u+1],c[u+2]]=G0,c[u+3]=255*Q((1.25-Math.abs(m))*r+.5,0,1)}s.width=a,s.height=o,Object.assign(s.style,{left:-$e+"px",top:-$e+"px",width:a/r+"px",height:o/r+"px"}),s.getContext("2d").putImageData(l,0,0)}var Yt=(s,t,e,i)=>{let n=document.createElement(s);return t&&(n.className=t),i&&(n.innerHTML=i),e&&e.appendChild(n),n},ge=(s,t,e,i,n)=>Object.assign(s.style,{left:t+"px",top:e+"px",width:i+"px",height:n+"px"}),Ne=(s,t,e)=>s.dispatchEvent(e===void 0?new Event(t,{bubbles:!0}):new CustomEvent(t,{bubbles:!0,detail:e})),$0=s=>{let t=7;for(let e of String(s))t=Math.imul(t,31)+e.charCodeAt(0)|0;return(t>>>0)%9973},Si=s=>{let t=Math.sin(s*91.7+13.3)*43758.5453;return(t-Math.floor(t))*2-1},wc=/^(class|style|role|type|tabindex|aria-.+)$/,J0=s=>[s,...s.querySelectorAll("*")].map(t=>({node:t,attributes:[...t.attributes].filter(e=>wc.test(e.name)).map(e=>[e.name,e.value]),children:[...t.childNodes]}));function K0(s){for(let{node:t,attributes:e,children:i}of s){for(let{name:n}of[...t.attributes])wc.test(n)&&!e.some(r=>r[0]===n)&&t.removeAttribute(n);for(let[n,r]of e)t.setAttribute(n,r);(t.childNodes.length!==i.length||i.some((n,r)=>n!==t.childNodes[r]))&&t.replaceChildren(...i)}}var co=(s,t)=>Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(s,t),ve=class{constructor(t,e,i,n){this.kit=t,this.el=e,this.birds=[],this.width=i,this.height=n,this.x=this.y=0,this.visible=!0,this.state=void 0,this.lastKind="";let r=document.activeElement===e;this.before=J0(e),this.host=Yt("span","bird-ui"),e.parentNode.insertBefore(this.host,e),this.host.appendChild(e),e.classList.add("bird-native"),r&&e.focus(),this.size()}size(){Object.assign(this.host.style,{width:this.width+"px",height:this.height+"px"})}on(t,e,i,n){this.life??=new AbortController,t.addEventListener(e,i,{...n,signal:this.life.signal})}retire(){let t=document.activeElement===this.el;for(let e of this.birds)e.home=null,e.mode="gone";this.birds=[],this.life?.abort(),this.kit.jobs=this.kit.jobs.filter(e=>e.owner!==this),this.face?.remove(),this.host.contains(this.el)?this.host.replaceWith(this.el):this.host.remove(),K0(this.before),t&&this.el.focus()}get unit(){return this.kit.flock.theme.room*this.kit.thrift}gap(t){return this.unit*t*(this.kit.flock.theme.turn[0]>.4?1.22:1)}get number(){return this.serial??=this.kit.serial=(this.kit.serial||0)+1}spot(t,e,i,n){let[r,a]=this.kit.flock.theme.turn,o=Si($0(t)+this.number*17),l=Math.sign(o)*ut(r,a,Math.abs(o));return{key:t,x:e,y:i,h:0,yaw:l,gray:0,doze:this.off?1:0,...n}}sow(t,e=3.3){let i=this.kit.flock;this.feeds=t.length>0,i.clearSeeds(this),this.meal={start:null,length:e,total:t.length,eaten:0},this.feeds&&i.addSeeds(this,t)}invite(t=()=>!0,e=0){let i=this.kit.flock;for(let n of this.birds)n.mode==="perch"&&!(n.spot.doze||n.spot.gray||n.spot.tuck)&&t(n)&&i.beginMeal(n,e+k(0,.25))}pinch(t,e,i,n){return Array.from({length:n},()=>{let r=k(0,kt),a=i*Math.sqrt(k())*k(.6,1);return[t+Math.cos(r)*a,e+Math.sin(r)*a*.8]})}dress(t,e,i=this.host,n=this.width,r=this.height,a=""){let o=(this.lines??={})[t]??=(()=>{let c=Yt("span","bird-lines");return i.insertBefore(c,i.firstChild),c})();o.innerHTML=`<svg width="${n}" height="${r}" aria-hidden="true">${e.map(c=>c.clean||"").join("")}${a}</svg>`;let l=(this.layers??={})[t]??={on:0,slots:[0,1].map(()=>{let c=document.createElement("canvas");return c.className="bird-tray",i.insertBefore(c,i.firstChild),{canvas:c,theme:""}})};Object.assign(l,{items:e,width:n,height:r});for(let c of l.slots)c.theme="";this.paint(t)}paint(t){let e=this.layers[t],i=this.kit.themeName,n=l=>{e.on=l,e.slots.forEach((c,h)=>c.canvas.classList.toggle("is-on",h===l))},r=e.slots.findIndex(l=>l.theme===i);if(r>=0)return this.kit.drop(this,t),n(r);let a=1-e.on,o=e.slots[a];o.theme="",this.kit.job(this,t,function*(){yield*Mc(o.canvas,e.items,e.width,e.height,i),o.theme=i,n(a)},this.visible&&this.kit.styleName==="nest"?0:2)}mark(t,e,i="nest"){let n=this.lines[i].querySelectorAll(".bird-mark")[t];return n.classList.toggle("is-on",!!e),n}repaint(){for(let t in this.layers)this.paint(t)}focusRing(t,e=6,i=this.host,n=this.width,r=this.height){this.ringCanvas||(this.ringCanvas=document.createElement("canvas"),this.ringCanvas.className="bird-ring",i.insertBefore(this.ringCanvas,i.firstChild)),this.kit.job(this,"ring",()=>bc(this.ringCanvas,t,n,r,e),1)}addNest(t,e=6,i=bi(t,e/2,"bird-mark")){this.dress("nest",[wi(t,{rim:e,seed:this.number})],this.host,this.width,this.height,i),this.focusRing(t,e)}pack(t,e,i,n,r,a,o,l){let c=this.unit,h=this.gap(.8),u=c*.55,d=[],m=(n+a)/2,g=(r+o)/2,v=Math.ceil((o-r)/u/2);for(let p=-v;p<=v;p++){let f=Math.ceil((a-n)/h/2)+1;for(let y=-f;y<=f;y++){let x=m+(y+(p&1?.5:0))*h,S=g+p*u;if(e(x,S)>-i)continue;let w=y*31+p*17+200;d.push(this.spot(t+y+","+p,x+Si(w)*c*.05,S+c*.3+Si(w+7)*c*.03,l))}}return d}huddle(t,e,i,n){let r=this.unit,a=n-r*.36,o=Math.max(1,Math.round(a/(r*.56))),l=[this.spot(t+0,e,i+r*.32)],c=1;for(let h=1;h<=o;h++){let u=a*h/o,d=Math.max(3,Math.round(kt*u/this.gap(.64)));for(let m=0;m<d;m++){let g=(m+h%2*.5)/d*kt-Math.PI/2;l.push(this.spot(t+c++,e+Math.cos(g)*u,i+Math.sin(g)*u+r*.32))}}return l}settle(t,e){this.spots=t,this.kit.flock.settle(this,t,e)}measure(){let t=this.host.getBoundingClientRect();this.nx=t.left+window.scrollX,this.ny=t.top+window.scrollY,this.shown=t.width>0&&t.height>0,this.hostWidth=t.width}move(){let t=this.nx-this.x,e=this.ny-this.y;if(this.x=this.nx,this.y=this.ny,this.fit&&this.kit.refit){let r=this.fit();r!==this.width&&(this.width=r,this.size(),this.reshape(),this.relayout=!0)}if(t||e)for(let r of this.birds)r.mode!=="fly"&&(r.x+=t,r.z+=e/It,r.beside&&(r.beside=[r.beside[0]+t,r.beside[1],r.beside[2]+e/It]));let i=this.kit.flock.view,n=260;this.visible=this.shown&&this.y+this.height>i.top-n&&this.y<i.top+i.height+n}get disabled(){return!!this.el.disabled}update(t){let e=this.disabled;e!==this.off&&(this.off=e,this.host.classList.toggle("bird-off",e),this.relayout=!0);let i=this.read();if(i===this.state&&!this.relayout)return;let n=this.state;this.changed=n!==void 0&&i!==n&&!this.flockOptions,this.state=i,this.relayout=!1,this.show(i,n,n===void 0)}changeFlock(t){this.sow([]),this.flockOptions=t,this.relayout=!0}options(t){let e={...t,...this.flockOptions};return this.flockOptions=null,e}},Ja=class extends ve{constructor(t,e){let i=e.dataset.size==="small";super(t,e,i?108:146,i?54:72),e.setAttribute("role","switch");let n=this.height,r=Ie(0,0,this.width,n,n/2);this.addNest(r,i?5:6,bi(r,i?2.5:3,"bird-mark")+`<circle class="bird-thumb" cx="${n/2}" cy="${n/2}" r="${n/2-4}"/>`),this.moss=Yt("span","bird-moss",this.host),this.host.insertBefore(this.moss,e),this.pad=Yt("span","bird-pad",this.host),this.host.insertBefore(this.pad,e),ge(this.pad,0,0,n,n)}read(){return this.el.checked}show(t){let e=this.height,i=e/2-5,n=t?this.width-e/2:e/2;this.moss.style.opacity=t?1:0,this.lines.nest.querySelector(".bird-thumb").style.transform=this.pad.style.transform=`translateX(${t?this.width-e:0}px)`,this.mark(0,t),this.changed&&this.sow(this.pinch(n,e/2+4,i*.95,Math.round(i*1.15))),this.settle(this.huddle(t?"r":"l",n,e/2,i),this.options())}},Ka=class extends ve{constructor(t,e){let i=e.dataset.size==="small",n=i?84:92;super(t,e,n,n),this.addNest(Ie(0,0,n,n,n*.28),i?5:6)}read(){return this.el.checked}show(t){let e=this.width,i=this.kit.flock.theme.room,n=[],r=[[.17,.5],[.4,.77],[.84,.22]].map(l=>[l[0]*e,l[1]*e]),a=[],o=0;if(t)for(let l=0;l<2;l++){let[c,h]=[r[l],r[l+1]],u=Math.hypot(h[0]-c[0],h[1]-c[1]),d=Math.max(1,Math.round(u/(i*(i>28?.56:.46)))),m=this.kit.flock.theme.turn[0]>.4?{yaw:l?1.32:-1.32,pitch:l?.8:.72}:{};for(let g=l;g<=d;g++)n.push(this.spot("c"+o++,ut(c[0],h[0],g/d),ut(c[1],h[1],g/d)+i*.3,m));for(let g=0,v=1;g<u;g+=.86*Ei[this.kit.flock.theme.seed[0]],v=-v){let p=(c[1]-h[1])/u,f=(h[0]-c[0])/u,y=v*k(1.2,3);a.push([ut(c[0],h[0],g/u)+p*y,ut(c[1],h[1],g/u)+f*y+2])}}this.mark(0,t),(this.changed||!t)&&this.sow(a),this.settle(n,this.options(t?{}:{kind:Math.random()<.5&&this.lastKind!=="scatter"?"scatter":void 0}))}},ja=class s extends ve{constructor(t,e){super(t,e,44,44),this.addNest(Ge(22,22,17.5),5)}read(){return this.el.checked}show(t,e){let i=this.options();if(this.mark(0,t),t||this.sow([]),t){let n=this.kit.controls.find(o=>o!==this&&o instanceof s&&o.el.name===this.el.name&&o.el.form===this.el.form&&o.birds.length),r=n&&n.birds[0],a=this.spot("one",22,22+this.unit*.38,{yaw:ut(...this.kit.flock.theme.turn,.45),species:this.kit.flock.theme.one});this.changed&&this.sow(this.pinch(22,27,10,6),2.8),r&&!this.kit.flock.reduced&&this.kit.flock.fits(r,a)&&(n.birds.length=0,this.birds.push(r),r.home=this,r.spot={key:"moving"},i.quick=.45),this.settle([a],i)}else!this.kit.controls.some(n=>n!==this&&n instanceof s&&n.el.name===this.el.name&&n.el.form===this.el.form&&n.el.checked)||this.kit.flock.reduced?this.settle([],i):this.kit.flock.time&&(this.spots=[])}},Qa=class extends ve{constructor(t,e){super(t,e,Math.round(Math.max(220,e.parentNode.clientWidth)),68),this.fluid=!0,this.size(),this.reading=Yt("output","bird-text",this.host),this.reading.setAttribute("aria-hidden","true"),Object.assign(this.reading.style,{top:"-58px",left:0,width:"80px",marginLeft:"-40px",textAlign:"center",fontWeight:500,fontSize:"1.25em"}),this.knob=Yt("span","bird-knob",this.host),this.host.insertBefore(this.knob,e),ge(this.knob,-30,4,60,60),this.basket(),this.focusRing(Ie(4,4,52,46,20),0,this.knob,60,60),this.tray(),this.drag()}basket(){let t=this.kit.flock.theme.seed;this.cupTheme=this.kit.themeName,this.dress("knob",[Object.assign(function*(e,i){yield*$a({x:30,y:21,seed:5,kinds:Object.values(Fe).find(n=>n.wood===i)?.seed||t})(e,i)},{clean:$a({x:30,y:21,kinds:t}).clean})],this.knob,60,60)}size(){this.host.style.width=this.fluid?"calc(100% - 24px)":this.width+"px",this.host.style.height=this.height+"px"}tray(){this.dress("branch",[ls({from:[4,this.height/2+2],to:[this.width-6,this.height/2+2],thick:[4.2,2.3],bend:2.2,twigs:Math.round(this.width/90),seed:this.number})],this.host,this.width,this.height,'<path class="bird-fill"/>'),this.filled=this.lines.branch.querySelector(".bird-fill")}drag(){let t=this.el,e=n=>{let r=this.host.getBoundingClientRect(),a=this.height/2,o=+t.min||0,l=t.max===""?100:+t.max,c=Q((n.clientX-r.left-a)/(r.width-2*a),0,1),h=t.value;co(t,o+c*(l-o)),t.value!==h&&Ne(t,"input")};this.on(t,"pointerdown",n=>{t.disabled||n.button||(n.preventDefault(),t.focus({focusVisible:!1}),t.setPointerCapture(n.pointerId),this.dragging=t.value,e(n))}),this.on(t,"pointermove",n=>{this.dragging!==void 0&&t.hasPointerCapture(n.pointerId)&&e(n)});let i=()=>{this.dragging!==void 0&&(this.dragging!==t.value&&Ne(t,"change"),this.dragging=void 0)};this.on(t,"pointerup",i),this.on(t,"pointercancel",i),t.style.touchAction="pan-y"}read(){let t=Math.round(this.hostWidth);return t&&t!==this.width&&(this.width=t,this.tray(),this.relayout=!0),this.el.value}show(t,e,i){let n=this.el,r=+n.min||0,a=n.max===""?100:+n.max,o=(t-r)/(a-r||1),l=this.height/2,c=this.goal;this.reading.textContent=t,this.goal=l+o*(this.width-2*l),(i||this.at===void 0)&&(this.at=this.goal),this.line(i?{}:{quick:1}),this.changed&&this.spill(c)}line(t){let e=this.height/2,i=8,n=this.goal-27-i,r=this.goal<=e+.5,a=r?0:Math.max(0,Math.floor(n/this.gap(.56)));this.row=Array.from({length:a},(o,l)=>this.spot("f"+l,0,e+3,{reach:44})),this.guest=r?null:this.spot("cup",0,23,{glue:!0,yaw:-ut(...this.kit.flock.theme.turn,.7),h:3,snack:!0}),this.slide(0),this.settle(this.guest?[...this.row,this.guest]:this.row,this.options(t))}spill(t){let e=this.kit.flock,i=this.height/2,n=Math.max(t,this.goal-150)-24,r=this.goal-24;for(let o of e.bits)o.control===this&&o.seed&&o.x>r&&(o.gone=!0);if(r<=n||e.reduced)return;this.spilled=(this.spilled||0)+r-n;let a=[];for(;this.spilled>8;this.spilled-=8)a.push([k(n,r),i+3+k(-1,1)]);a.length&&(this.feeds=!0,this.meal={start:null,length:.7,total:a.length+e.bits.filter(o=>o.control===this&&o.seed&&!o.gone).length,eaten:0},e.addSeeds(this,a),this.invite(o=>!o.meal&&o.spot!==this.guest&&this.at-o.spot.x<130))}slide(t){this.at=this.kit.flock.reduced?this.goal:Zt(this.at,this.goal,32,t),Math.abs(this.at-this.goal)<.05?this.at=this.goal:this.kit.lively=!0;let e=this.row.length,i=this.at-27-8;this.row.forEach((n,r)=>{n.x=this.at-27-(r+.5)/e*i+Si(r)*1.5}),this.guest&&(this.guest.x=this.at+15),this.filled.setAttribute("d",this.at>this.height/2+1?`M4,${this.height/2+2}H${(this.at-20).toFixed(1)}`:""),this.reading.style.transform=this.knob.style.transform=`translateX(${this.at.toFixed(2)}px)`}update(t){super.update(t),this.at!==this.goal&&this.slide(t)}},to=class extends ve{constructor(t,e){let i=[...e.querySelectorAll("input[type=radio]")];super(t,e,414,84),e.classList.remove("bird-native"),this.radios=i,this.width=this.fit(),this.size();let n=this.part;Object.assign(e.style,{position:"absolute",inset:0,margin:0,padding:0,border:0}),e.getAttribute("role")||e.setAttribute("role","radiogroup"),this.parts=i.map((r,a)=>{let o=r.closest("label")||Yt("label","",e),l=o.textContent.trim();return o.textContent="",o.className="bird-segment-part",Object.assign(o.style,{left:6+a*n+"px",width:n+"px"}),r.classList.add("bird-native"),o.appendChild(r),Yt("span","bird-word",o).appendChild(Object.assign(document.createElement("span"),{textContent:l})),o}),this.addNest(Ie(0,0,this.width,84,42),6,this.pill),this.pad=Yt("span","bird-pad",this.host),this.host.insertBefore(this.pad,e),ge(this.pad,6,0,n,84)}fit(){let t=this.radios.length;return this.part=Math.floor(Q((this.host.parentNode.clientWidth-36||400)/t,76,+this.el.dataset.part||134)),this.part*t+12}get pill(){return bi(Ie(8,3,this.part-4,78,39),0,"bird-mark")}reshape(){let t=this.part;this.addNest(Ie(0,0,this.width,84,42),6,this.pill),ge(this.pad,6,0,t,84),this.parts.forEach((e,i)=>Object.assign(e.style,{left:6+i*t+"px",width:t+"px"}))}read(){return this.radios.findIndex(t=>t.checked)}get disabled(){return this.radios.every(t=>t.disabled)}show(t){if(this.parts.forEach((h,u)=>h.classList.toggle("is-on",u===t)),this.pad.style.opacity=t<0?0:1,this.mark(0,t>=0).style.transform=this.pad.style.transform=`translateX(${Math.max(t,0)*this.part}px)`,t<0)return this.settle([],this.options());let e=this.unit,i=6+(t+.5)*this.part,n=[],r=this.part/2-14,a=27,o=54+this.kit.flock.theme.room*1.02,l=this.gap(e>28?.72:.62),c=Math.max(2,Math.round(2*r/l));for(let[h,u]of[["a",a],["b",o]])for(let d=0;d<=c;d++){let m=d/c*2-1,g=9*m*m*(h==="a"?1:-1);n.push(this.spot(t+h+d,i+m*r,u+g))}if(e<29)for(let h of[-1,1])n.push(this.spot(t+"s"+h,i+h*(r+e*.36),(a+o)/2+1));this.changed&&this.sow(Array.from({length:46},(h,u)=>{let d=(u+k(-.4,.4))/46*kt;return[i+Math.cos(d)*(r+k(-4,4)),43+Math.sin(d)*k(22,30)]})),this.settle(n,this.options())}},eo=class extends ve{constructor(t,e){super(t,e,320,64),this.width=this.fit(),this.size(),e.classList.add("bird-native-field"),this.reshape(),this.reveal=Yt("button","bird-reveal",this.host,"Show"),Object.assign(this.reveal,{type:"button"}),this.reveal.setAttribute("aria-label","Show password"),this.reveal.setAttribute("aria-pressed","false"),this.reveal.addEventListener("click",()=>{let n=this.open=!this.open,r=e.selectionStart,a=e.selectionEnd;e.type=n?"text":"password",this.reveal.textContent=n?"Hide":"Show",this.reveal.setAttribute("aria-pressed",n),this.host.classList.toggle("is-open",n),e.setSelectionRange(r,a),this.relayout=!0}),this.caret=Yt("span","bird-caret",this.host),this.selection=Yt("span","bird-selection",this.host),this.host.insertBefore(this.selection,e),this.ids=[],this.nextId=0,this.text="";let i=n=>{let r=this.host.getBoundingClientRect();return Q(Math.round((n.clientX-r.left-this.left)/this.pitch),0,e.value.length)};this.on(e,"pointerdown",n=>{if(n.button||e.disabled||this.open)return;n.preventDefault(),e.focus(),this.anchor=n.shiftKey?e.selectionStart:i(n);let r=i(n);e.setSelectionRange(Math.min(r,this.anchor),Math.max(r,this.anchor)),e.setPointerCapture(n.pointerId)}),this.on(e,"pointermove",n=>{if(this.anchor==null||!e.hasPointerCapture(n.pointerId))return;let r=i(n);e.setSelectionRange(Math.min(r,this.anchor),Math.max(r,this.anchor),r<this.anchor?"backward":"forward")}),this.on(e,"pointerup",()=>{this.anchor=null}),this.on(e,"dblclick",()=>e.select())}fit(){return Math.round(Q(this.host.parentNode.clientWidth-24||320,200,320))}reshape(){this.dress("branch",[ls({from:[0,50],to:[this.width-4,49],thick:[3.8,2.1],bend:1.7,twigs:4,seed:this.number})]),this.focusRing(Ie(0,0,this.width,64,20),0)}get left(){return 14}get pitch(){let t=this.kit.flock.theme.room*.92;return Math.min(t,(this.width-96)/Math.max(this.el.value.length,1))}read(){let t=this.el,e=t.selectionStart||0,i=t.selectionEnd||0,n=this.pitch,r=this.left+(t.selectionDirection==="backward"?e:i)*n;this.caretAt!==r&&(this.caretAt=r,Object.assign(this.caret.style,{left:r-1+"px",top:"18px"}));let a=document.activeElement===t&&i>e?`${e},${i},${n}`:"";return a!==this.range&&(this.range=a,Object.assign(this.selection.style,{opacity:a?.22:0,left:this.left+e*n+"px",top:"12px",width:(i-e)*n+"px"})),t.value}show(t,e){let i=this.text,n=0,r=0;for(;n<i.length&&n<t.length&&i[n]===t[n];)n++;for(;r<i.length-n&&r<t.length-n&&i[i.length-1-r]===t[t.length-1-r];)r++;let a=[];for(let c=n;c<t.length-r;c++)a.push(this.nextId++);this.ids.splice(n,i.length-n-r,...a),this.text=t;let o=this.pitch,l=this.ids.map((c,h)=>this.spot("p"+c,this.left+(h+.5)*o,50,{tuck:1}));this.off!==this.reveal.disabled&&(this.reveal.disabled=this.off),this.settle(this.open?[]:l,this.options(e===void 0||this.open?{}:{quick:.7}))}},io=class extends ve{constructor(t,e){super(t,e,300,164),e.classList.add("bird-native-number"),ge(e,116,56,68,52),this.host.style.color="var(--bird-ink)",this.dress("nest",[wi(Ge(150,82,58),{rim:6.5,floor:!1,seed:this.number}),wi(Ge(24,82,20),{rim:4.5,seed:this.number+50}),wi(Ge(276,82,20),{rim:4.5,seed:this.number+51})]),this.focusRing(Ge(150,82,58),8);let i=(n,r,a,o)=>{let l=Yt("button","bird-step",this.host,`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${a}"/></svg>`);return l.type="button",l.tabIndex=-1,l.setAttribute("aria-label",n),ge(l,r,60,44,44),l.addEventListener("click",()=>{let c=e.value;c===""&&co(e,e.min||0),o>0?e.stepUp():e.stepDown(),e.value!==c&&(Ne(e,"input"),Ne(e,"change"))}),l};this.less=i("One fewer",2,"M2.5 8h11",-1),this.more=i("One more",254,"M2.5 8h11M8 2.5v11",1)}get max(){return this.el.max===""?12:+this.el.max}read(){return this.el.value}show(t,e){let i=Math.min(this.max,24),n=this.el.min===""?0:+this.el.min,r=Q(Math.floor(+t||0),0,i),a=[];this.less.disabled=this.off||(+t||0)<=n,this.more.disabled=this.off||(+t||0)>=this.max;for(let o=0;o<r;o++){let l=-Math.PI/2+o/i*kt;a.push(this.spot("s"+o,150+Math.cos(l)*60,82+Math.sin(l)*61))}if(this.changed){let o=Q(Math.floor(+e||0),0,i);this.sow(a.slice(o).flatMap(l=>[[l.x+5,l.y+1],[l.x-4,l.y+2],[l.x+1,l.y+4]]),2.4)}this.settle(a,this.options(e===void 0?{}:{quick:.35}))}},no=class extends ve{constructor(t,e){super(t,e,310,48),this.host.classList.add("is-many"),this.width=this.fit(),this.size(),this.reshape();let i=a=>{let o=this.host.getBoundingClientRect();return Q(Math.ceil((a.clientX-o.left)/this.pitch),1,5)},n=a=>{+e.value!==a&&(co(e,a),Ne(e,"input"))};this.on(e,"pointerdown",a=>{if(e.disabled||a.button)return;a.preventDefault(),e.focus({focusVisible:!1}),e.setPointerCapture(a.pointerId),this.from=e.value;let o=i(a);n(+e.value===o?o-1:o)}),this.on(e,"pointermove",a=>{this.from!==void 0&&e.hasPointerCapture(a.pointerId)&&Math.abs(a.movementX)>0&&n(i(a))});let r=()=>{this.from!==void 0&&(this.from!==e.value&&Ne(e,"change"),this.from=void 0)};this.on(e,"pointerup",r),this.on(e,"pointercancel",r)}fit(){return this.pitch=Math.floor(Q((this.host.parentNode.clientWidth-24||360)/5,48,56)),this.pitch*5}reshape(){let t=this.pitch;this.dress("nest",[0,1,2,3,4].map(e=>wi(Ge((e+.5)*t,24,17.5),{rim:5,seed:this.number+e*13})),this.host,this.width,this.height,[0,1,2,3,4].map(e=>bi(Ge((e+.5)*t,24,17.5),2.5,"bird-mark")).join("")),this.focusRing(Ie(0,-2,this.width,52,26),0)}read(){return+this.el.value}show(t,e){for(let a=0;a<5;a++)this.mark(a,a<t);let i=this.kit.flock.theme,n=i.five.map((a,o)=>this.spot("r"+o,(o+.5)*this.pitch,24+this.unit*.34,{species:a,yaw:[.5,.25,.1,-.25,-.5][o]+Math.sign([1,1,1,-1,-1][o])*i.turn[0]*.7,gray:o<t?0:1,look:o<t&&!this.off})),r=this.spots;if(this.changed&&this.sow(n.slice(e,t).flatMap(a=>this.pinch(a.x+3*Math.sign(a.yaw),32,9,5)),2.8),this.settle(n,this.options()),r&&e!==void 0)for(let a of this.birds){let o=+a.spot.key.slice(1),l=o<t&&o>=e,c=o>=t&&o<e;a.mode==="perch"&&l&&this.kit.flock.beginMeal(a,.35+.06*Math.abs(o-e)),c&&(a.move="",a.meal=0)}}},so=class extends ve{constructor(t,e){super(t,e,196,112),this.shape=yc(116,112),this.addNest(this.shape),this.base=+e.dataset.count||0,this.count=Yt("span","bird-text",this.host),Object.assign(this.count.style,{left:"142px",top:"50%",transform:"translateY(-50%)",fontSize:"1.45em",fontWeight:500})}read(){return this.el.checked}show(t){this.count.textContent=(this.base+(t?1:0)).toLocaleString("en-US"),this.mark(0,t),this.changed&&this.sow(t?Array.from({length:130},()=>[k(6,110),k(6,106)]).filter(e=>this.shape(...e)<-9).slice(0,64):[]),this.settle(t?[...this.pack("k",this.shape,this.unit*.17,0,0,116,112).filter(e=>e.y<98),this.spot("tip",58,103)]:[],this.options())}},ro=class extends ve{constructor(t,e){super(t,e,200,186),this.cx=100,this.cy=92,this.bath=null,this.focusRing(Ie(8,8,184,172,40),0),this.text=Yt("span","bird-text",this.host),Object.assign(this.text.style,{left:0,right:0,bottom:0,textAlign:"center",fontSize:"1.3em",fontWeight:500,lineHeight:1.2}),this.done=!1,this.jet=0,this.stir=0,this.level=3}read(){let t=this.el;return Q(Math.round(t.tagName==="PROGRESS"?(t.max?t.value/t.max:0)*100:+t.value||0),0,100)}show(t,e){if(this.text.textContent=t+"%",this.el.tagName!=="PROGRESS"&&this.el.setAttribute("aria-label",`${this.el.dataset.label||"Loading"}, ${t} percent`),e===void 0&&(this.level=this.levelAt(t)),t!==e&&(this.stir=1.2),t<100)this.done=!1;else if(!this.done&&e!==void 0){this.done=!0,this.burstAt=.95,this.jet=1.7,Ne(this.el,"complete");for(let a of this.birds)a.mode==="perch"&&(this.kit.flock.start(a,"shake",.75),a.moveTime=-k(0,.15))}if(this.done&&this.burstAt<=0)return this.settle([],this.options({kind:"scatter"}));let i=this.kit.flock.theme.room>28,n=[[6,-122,73],[18,-48,73],[30,172,73],[40,-100,24],[50,-8,73],...i?[]:[[58,150,30],[64,-84,73]],[70,24,36],...i?[]:[[78,-150,50],[86,62,34]]],r=[];n.forEach(([a,o,l],c)=>{if(t<a)return;let h=o*Math.PI/180,u=Math.cos(h)*l,d=Math.sin(h)*l,m=l>60,g=m?us.height-.6:wr(l);r.push(this.spot("b"+c,this.cx+u,this.cy+d*It,{h:g,ground:g,bottom:g,wet:m?"sip":"bathe",yaw:Math.atan2(-u,-d)+Si(c)*.35}))}),this.settle(r,this.options({quick:.2}))}levelAt(t){return t>0?wr(us.inner*ut(.16,1,Math.pow(t/100,.72)))+.4:2.6}ring(t,e,i){let n=this.bath.rings[this.bath.next++%8];n[0]=t,n[1]=e,n[2]=0,n[3]=i}update(t){super.update(t);let e=this.kit.flock,i=e.reduced;if(this.done&&this.burstAt>0&&(this.burstAt-=t,this.burstAt<=0&&(this.relayout=!0)),!this.kit.stage)return;let n=this.bath??=this.kit.stage.addBath(),r=this.levelAt(this.state),a=this.level;if(n.x=this.x+this.cx,n.y=this.y+this.cy,n.shown=this.visible,!this.visible)return;this.level=i?r:Zt(this.level,r,r<this.level?2.2:5,t),Math.abs(this.level-r)<.02&&(this.level=r),n.level=this.level,this.stir-=t;let o=!i&&(this.stir>0||this.jet>0)?1:0;n.lively=Zt(n.lively,o,o?4:1.1,t),n.lively<.01&&!o&&(n.lively=0),n.spring=n.lively*(this.state>0?1:0);let l=n.x,c=n.y/It,h=!1;for(let u of n.rings)u[2]<3&&(u[2]+=t,h=!0);if(i){e.changed||=a!==this.level;return}for(let u of this.spots||[])u.wet==="bathe"&&(u.h=u.ground=Math.max(u.bottom,this.level-5.5));for(let u of this.birds)if(u.mode==="perch"&&u.spot){let d=u.spot.wet==="bathe",m=u.x-l,g=u.z-c,v=u.move==="bathe"&&u.moveTime>.25&&u.moveTime<u.moveLength-.2||u.move==="shake"&&u.moveTime>0;if(u.wasFlying&&(u.wasFlying=!1,d&&(this.ring(m,g,.9),e.splash(u.x,this.level,u.z,7,75))),u.dabble=(u.dabble||0)-t,u.dabble>0)continue;if(v)u.dabble=.09,e.splash(u.x+k(-6,6),u.y+(d?8:14),u.z+k(-5,5),3,105),d&&Math.random()<.4&&this.ring(m,g,.7);else if(u.move==="sip"&&u.moveTime>u.moveLength*.18&&u.moveTime<u.moveLength*.3){u.dabble=.5;let p=1-13/Math.hypot(m,g);this.ring(m*p,g*p,.5)}}else u.mode==="fly"&&(u.wasFlying=!0);if(this.jet>0){this.jet-=t;let u=Math.min(1,this.jet*1.6);for(let d=this.jet>0?Math.floor(t*420+Math.random()):0;d>0;d--){let m=k(0,kt),g=k(2,26)*(Math.random()<.35?2:1);e.bits.length<on&&e.bits.push({x:l+k(-1.5,1.5),y:this.level+1,z:c,vx:Math.cos(m)*g,vz:Math.sin(m)*g,vy:k(290,400)*u,size:k(1.5,3.4),kind:hi.drop,angle:0,alpha:1,stretch:1,age:0,floor:this.level,onLand:v=>{Math.random()<.1&&this.bath&&this.ring(v.x-l,v.z-c,.45)}})}}(n.lively>0||h||a!==this.level)&&(n.time+=t,this.kit.lively=e.changed=!0)}},ao=class extends ve{constructor(t,e){super(t,e,380,92),this.width=this.fit(),this.size(),e.type="button",this.title=e.dataset.label||"music",this.duration=0,this.level=[],this.speed=[],this.icon=Yt("span","bird-play",this.host),ge(this.icon,8,24,44,44),this.clock=Yt("span","bird-text bird-clock",this.host,"<span>0:00</span><small>0:00</small>"),this.lines=Yt("span","",this.host,'<svg class="bird-wire" aria-hidden="true"><path/><path class="is-played" pathLength="100"/><circle r="4.2"/></svg>'),[this.wire,this.played,this.bead]=this.lines.querySelectorAll("path,circle"),this.host.insertBefore(this.lines,e),this.seek=Yt("input","bird-native bird-seek",this.host),Object.assign(this.seek,{type:"range",min:0,max:1,step:1,value:0}),this.seek.setAttribute("aria-label","Position in "+this.title),this.reshape(),this.on(e,"click",()=>this.playing?this.pause():this.play());let i=this.seek,n=r=>{let a=i.getBoundingClientRect();this.jump(Q((r.clientX-a.left-8)/(a.width-16),0,1)*this.duration)};i.addEventListener("pointerdown",r=>{r.button||!this.duration||(r.preventDefault(),i.focus({focusVisible:!1}),i.setPointerCapture(r.pointerId),this.dragging=!0,n(r))}),i.addEventListener("pointermove",r=>{this.dragging&&n(r)});for(let r of["pointerup","pointercancel"])i.addEventListener(r,()=>{this.dragging=!1});i.addEventListener("input",r=>{r.stopPropagation(),this.jump(+i.value)}),i.addEventListener("change",r=>r.stopPropagation()),i.addEventListener("keydown",r=>{let a={ArrowLeft:-5,ArrowDown:-5,ArrowRight:5,ArrowUp:5,PageUp:15,PageDown:-15}[r.key];a&&(r.preventDefault(),this.jump(this.now+a))})}fit(){return Math.round(Q(this.host.parentNode.clientWidth-24||344,240,344))}retire(){this.audio?.pause(),this.sound?.close(),super.retire()}reshape(){let t=this.width-56;this.dress("nest",[wi(Ge(30,46,23),{rim:5,seed:this.number}),ls({from:[t,78],to:[t+3,32],thick:[2.5,1.5],bend:1.2,twigs:2,seed:this.number,haze:!1,bare:!0})],this.host,this.width,this.height,bi(Ge(30,46,23),2.5,"bird-mark")),this.focusRing(Ge(30,46,23),5),ge(this.seek,66,14,this.width-128,70),this.relayout=!0}read(){return this.playing?1:0}get now(){return this.goal??(this.audio?this.audio.currentTime:0)}async load(){return this.loading?this.loading:this.loading=(async()=>{let t=this.el.dataset.src;if(!t)return;let e=this.audio=new Audio;if(e.preload="metadata",t.startsWith("data:"))try{t=URL.createObjectURL(await(await fetch(t)).blob())}catch{}else new URL(t,location.href).origin!==location.origin&&(e.crossOrigin="anonymous");let i=()=>{isFinite(e.duration)&&e.duration>0&&(this.duration=e.duration,this.seek.max=Math.round(e.duration),this.shownTime="")};e.addEventListener("loadedmetadata",i),e.addEventListener("durationchange",i),e.addEventListener("seeked",()=>{this.goal=void 0}),e.addEventListener("ended",()=>{this.playing=!1,Ne(this.el,"ended",{time:this.duration}),e.currentTime=0}),e.addEventListener("error",()=>console.warn("Bird UI: the song in data-src could not be loaded.")),e.src=t})()}async play(){let t=window.AudioContext||window.webkitAudioContext;if(!this.sound&&t&&(this.sound=new t),this.sound?.resume(),this.playing=!0,Ne(this.el,"play",{time:this.now}),await this.load(),!this.audio||!this.playing){this.playing=!!this.audio&&this.playing;return}if(this.sound&&!this.ears&&!(location.protocol==="file:"&&!/^(blob|data):/.test(this.audio.src))){let e=this.ears=this.sound.createAnalyser();e.fftSize=2048,e.smoothingTimeConstant=.6,e.minDecibels=-82,e.maxDecibels=-18,this.sound.createMediaElementSource(this.audio).connect(e),e.connect(this.sound.destination),this.heard=new Uint8Array(e.frequencyBinCount)}try{await this.audio.play()}catch(e){e.name!=="AbortError"&&(this.playing=!1,Ne(this.el,"pause",{time:this.now}))}}pause(){this.playing=!1,this.audio?.pause(),Ne(this.el,"pause",{time:this.now})}jump(t){if(!this.duration||!this.audio)return;let e=Q(t,0,this.duration-.05);this.goal=e,this.audio.currentTime=e,this.seek.value=Math.round(e),Ne(this.el,"seek",{time:e})}show(t){this.icon.innerHTML=t?'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"><path d="M6.2 5v10M13.8 5v10"/></svg>':'<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M5 3.6v12.8a1 1 0 0 0 1.5.86l10.6-6.4a1 1 0 0 0 0-1.72L6.5 2.74A1 1 0 0 0 5 3.6z"/></svg>',this.mark(0,t),this.el.setAttribute("aria-pressed",!!t),this.el.setAttribute("aria-label",(t?"Pause ":"Play ")+this.title);let e=this.unit>28?10:0,i=76+e,n=this.width-72-e*.4,r=Math.max(4,Math.round((n-i)/this.gap(.62)));this.x0=i,this.x1=n,this.settle(Array.from({length:r+1},(a,o)=>this.spot("w"+o,ut(i,n,o/r),60,{glue:!0,h:this.level[o]||0})),this.options())}listen(t){if(!this.ears)return this.strength=Array.from({length:t},(r,a)=>this.playing?.35+.35*Math.sin(this.kit.flock.time*(2+a*.13)+a*1.7):0);this.ears.getByteFrequencyData(this.heard);let e=this.sound.sampleRate/this.ears.fftSize,i=55,n=9e3;return Array.from({length:t},(r,a)=>{let o=i*Math.pow(n/i,a/t)/e,l=Math.max(o+1,i*Math.pow(n/i,(a+1)/t)/e),c=0,h=0;for(let m=Math.floor(o);m<l;m++,h++)c+=this.heard[m];let u=c/h/255,d=(this.range??=[])[a]??={low:u*.6,high:Math.max(u,.3)};return d.high=Math.max(u,d.high-6e-4,.16),d.low=Math.min(u,d.low+5e-4),Q((u-d.low)/Math.max(d.high-d.low,.12),0,1)*ut(.45,1,Math.min(1,u*2.2))})}update(t){super.update(t),this.visible&&!this.loading&&this.load();let e=this.spots;if(!e)return;let i=this.kit.flock.reduced,n=this.now,r=y=>Math.floor(y/60)+":"+String(Math.floor(y%60)).padStart(2,"0"),a=r(n)+"|"+r(this.duration);if(a!==this.shownTime){this.shownTime=a;let[y,x]=a.split("|");this.clock.firstChild.textContent=y,this.clock.lastChild.textContent=x,this.dragging||(this.seek.value=Math.round(n)),this.seek.setAttribute("aria-valuetext",`${y} of ${x}`)}let o=e.length,l=this.playing&&this.visible?this.listen(o):null,c=this.shownStyle!==this.kit.styleName;this.shownStyle=this.kit.styleName;for(let y=0;y<o;y++){let x=y/(o-1),S=this.kit.styleName==="clean"?8.9:-3.5*Math.sin(x*Math.PI),w=l?(l[Math.max(y-1,0)]+2*l[y]+l[Math.min(y+1,o-1)])/4:0,R=S+(l?w*30-4:0),A=this.level[y]??R,O=S;if(!i){let M=R>A?15:9,E=A-R,P=((this.speed[y]||=0)+M*E)*t,N=Math.exp(-M*t);O=R+(E+P)*N,this.speed[y]=(this.speed[y]-M*P)*N,Math.abs(O-R)<.05&&!l&&(O=R,this.speed[y]=0)}O!==A&&(c=!0),this.level[y]=O,e[y].h=O,e[y].ground=Math.max(S,0)}let h=this.duration?n/this.duration:0;if((c||l)&&(this.kit.lively=!0),!c&&h===this.shownShare&&this.drawnWidth===this.width)return;this.shownShare=h,this.drawnWidth=this.width;let u=[[this.x0-19,54],...e.map(y=>[y.x,y.y-y.h*xe+1]),[this.x1+18,54]],d=`M${u[0]}`;for(let y=0;y<u.length-1;y++){let x=u[Math.max(y-1,0)],S=u[y],w=u[y+1],R=u[Math.min(y+2,u.length-1)];d+=`C${(S[0]+(w[0]-x[0])/6).toFixed(1)},${(S[1]+(w[1]-x[1])/6).toFixed(1)} ${(w[0]-(R[0]-S[0])/6).toFixed(1)},${(w[1]-(R[1]-S[1])/6).toFixed(1)} ${w[0].toFixed(1)},${w[1].toFixed(1)}`}let m=ut(u[0][0],u[u.length-1][0],h),g=0;for(;g<u.length-2&&u[g+1][0]<m;)g++;let v=u[g],p=u[g+1],f=Q((m-v[0])/(p[0]-v[0]),0,1);this.wire.setAttribute("d",d),this.played.setAttribute("d",d),this.played.setAttribute("stroke-dasharray",`${(h*100).toFixed(2)} 200`),this.bead.setAttribute("cx",m.toFixed(1)),this.bead.setAttribute("cy",ut(v[1],p[1],f*f*(3-2*f)).toFixed(1))}},cr=class extends ve{makeFace(t,e,i,n,r){this.cast=Yt("span","bird-cast",this.host),this.host.insertBefore(this.cast,this.el),ge(this.cast,e,i,n,r),this.face=Yt("span","bird-face "+t,this.host),this.words=Yt("span","bird-face-words",this.face),this.face.setAttribute("aria-hidden","true"),this.host.insertBefore(this.face,this.el),this.fx=e,this.fy=i,this.fw=n,this.fh=r,ge(this.face,e,i,n,r),this.pose={x:0,h:0,tilt:0,alpha:1},this.phase="home",this.clock=0}lifted(t){t!==this.up&&(this.up=t,t?this.kit.sky.appendChild(this.face):(this.host.insertBefore(this.face,this.el),ge(this.face,this.fx,this.fy,this.fw,this.fh)))}hold(t,e){let i=this.pose,n=i.tilt,r=this.fw/2,a=this.fh/2;for(let o of this.spots||[]){let l=t[o.key];if(!l)continue;let c=l[0]-r,h=l[1]-a;o.x=this.fx+r+i.x+c*Math.cos(n)-h*Math.sin(n),o.y=this.fy+a+h*Math.cos(n),o.h=i.h-c*Math.sin(n)/xe,o.fly=e,e&&(o.yaw=this.heading||0,this.kit.lively=!0)}}drawFace(){let t=this.pose,e=`translate(${t.x.toFixed(2)}px,${(-t.h*xe).toFixed(2)}px) rotate(${t.tilt.toFixed(4)}rad) scale(${(1+t.h*4e-4).toFixed(4)})`,i=e+t.alpha;this.up&&(this.face.style.left=this.x+this.fx-window.scrollX+"px",this.face.style.top=this.y+this.fy-window.scrollY+"px"),i!==this.drawn&&(this.drawn=i,this.face.style.transform=t.h||t.x||t.tilt?e:"none",this.face.style.opacity=t.alpha,this.cast.style.transform=`translate(${(t.x+t.h*.4).toFixed(1)}px,${(t.h*.1*It).toFixed(1)}px)`,this.cast.style.opacity=Q(t.h/14,0,1)*Q(1-t.h/520,0,1)*t.alpha)}get outOfSight(){return(Math.max(0,this.y-window.scrollY)+this.height+90)/xe}},oo=class extends cr{constructor(t,e){let i=e.textContent.trim(),n=+e.dataset.width||256;super(t,e,n,76),e.type="button";let r=Ie(0,0,n,60,30);this.trace=Yt("span","bird-trace",this.host),ge(this.trace,0,8,n,60),this.makeFace("bird-hold-face",0,8,n,60),this.dress("face",[wi(r,{rim:6,seed:this.number})],this.face,n,60,bi(r,3,"bird-mark is-on is-danger")),this.charge=this.lines.face.querySelector(".bird-mark"),this.focusRing(Ie(0,8,n,60,30)),this.words.textContent=i,this.held=!1,this.progress=0,this.el.setAttribute("aria-description","Press and hold until the birds have filled the button");let a=()=>{!e.disabled&&this.phase==="home"&&(this.held=!0)},o=()=>{this.held=!1};this.on(e,"pointerdown",l=>{if(!l.button){try{e.setPointerCapture(l.pointerId)}catch{}a()}});for(let l of["pointerup","pointercancel","blur","lostpointercapture"])this.on(e,l,o);this.on(e,"keydown",l=>{(l.key===" "||l.key==="Enter")&&!l.repeat&&a(),(l.key===" "||l.key==="Enter")&&l.preventDefault()}),this.on(e,"keyup",o),this.on(e,"contextmenu",l=>l.preventDefault())}read(){return this.phase==="home"?Math.round(this.progress*40):this.phase==="gone"?0:40}show(t,e){let i=Math.floor((this.fw-52)/this.gap(.6)),n=[];this.grips={};for(let r=0;r<=i;r++)for(let a of[0,1]){let o=(r+a*.5)/(i+.5);if(o*39+1>t)continue;let l="b"+a+r,c=[26+o*(this.fw-52),a?this.fh+4:-2];this.grips[l]=c,n.push(this.spot(l,0,0,{glue:!0}))}this.spots=n,this.hold(this.grips,this.pose.h>3),this.settle(n,this.options(this.phase==="home"?{quick:1}:{}))}update(t){super.update(t);let e=this.pose,i=this.kit.flock.reduced;this.clock+=t;let n=a=>{this.phase=a,this.clock=0,this.trace.style.opacity=a==="home"||a==="grab"?0:1};if(this.phase==="home")this.progress=Q(this.progress+(this.held?t/1.4:-t/.4),0,1),this.progress>=1&&(this.held=!1,n("grab"),Ne(this.el,"confirm",{value:this.el.value}),this.el.setAttribute("aria-busy","true"));else if(this.phase==="grab")this.clock>(i?.1:.42)&&(n("leave"),this.way=Math.random()<.5?-1:1,this.top=this.outOfSight,this.heading=this.way*1.2,i||this.lifted(!0));else if(this.phase==="leave"){let a=Q(.95+this.top/1800,1,1.6),o=Q(this.clock/a,0,1);i?e.alpha=1-o:(e.h=this.top*Math.pow(o,2.1),e.x=this.way*190*Math.pow(o,2),e.tilt=this.way*.1*Math.sin(o*5)*(1-o*.4)),o>=1&&(n("away"),this.progress=0)}else if(this.phase==="away")this.clock>1.1&&(n("back"),this.way=-this.way,this.heading=-this.way*.9,this.top=this.outOfSight);else if(this.phase==="back"){let a=Q(.95+this.top/1900,1,1.6),o=Q(this.clock/a,0,1),l=Math.pow(1-o,2.2);i?e.alpha=o:(e.h=this.top*l,e.x=this.way*170*Math.pow(1-o,2.4),e.tilt=this.way*.07*Math.sin((1-o)*6)*(1-o)),o>=1&&(e.h=e.x=e.tilt=0,e.alpha=1,this.lifted(!1),n("home"),this.el.removeAttribute("aria-busy"))}let r=this.phase==="home"?this.progress:this.phase==="back"?0:1;if(r!==this.charged&&(this.charged=r,this.charge.style.clipPath=`inset(-3px ${((1-r)*100).toFixed(1)}% -3px -3px)`,this.charge.style.opacity=r?1:0),this.spots){let a=this.phase==="home"||this.phase==="grab";this.hold(this.grips,e.h>3),a&&(this.kit.lively=this.kit.lively||this.held)}this.drawFace()}},lo=class extends cr{constructor(t,e){super(t,e,380,128),this.width=this.fit(),this.size(),e.type="button",e.classList.add("bird-native-card"),this.notes=[...e.querySelectorAll("[data-note]")],this.notes.length||(this.notes=[e.cloneNode(!0)]),this.index=0,this.makeFace("bird-card-face",10,30,this.width-20,92),this.reshape(),this.write(),this.on(e,"pointerdown",n=>{n.button||e.disabled||this.phase!=="home"||(this.grab={x:n.clientX,id:n.pointerId,speed:0,last:n.clientX,at:n.timeStamp},e.setPointerCapture(n.pointerId))}),this.on(e,"pointermove",n=>{let r=this.grab;if(!r||r.id!==n.pointerId)return;let a=Math.max(n.timeStamp-r.at,1);r.speed=ut(r.speed,(n.clientX-r.last)/a,.4),r.last=n.clientX,r.at=n.timeStamp,this.pull=n.clientX-r.x,Math.abs(this.pull)>5&&(this.swiped=!0)});let i=n=>{let r=this.grab;r&&(this.grab=null,n.type==="pointerup"&&(Math.abs(this.pull)>90||Math.abs(r.speed)>.55&&Math.abs(this.pull)>18)?this.dismiss(Math.sign(this.pull)):n.type!=="pointerup"&&(this.swiped=!1),this.pull=0)};this.on(e,"pointerup",i),this.on(e,"pointercancel",i),this.on(e,"click",()=>{if(this.swiped){this.swiped=!1;return}this.dismiss(Math.random()<.5?-1:1)}),this.on(e,"keydown",n=>{let r={ArrowLeft:-1,ArrowRight:1,Delete:1,Backspace:-1}[n.key];r&&(n.preventDefault(),this.dismiss(r))}),this.pull=0}fit(){return Math.round(Q(this.host.parentNode.clientWidth-24||344,240,344))}reshape(){this.fw=this.width-20,ge(this.face,this.fx,this.fy,this.fw,this.fh),ge(this.cast,this.fx,this.fy,this.fw,this.fh),this.dress("face",[ls({from:[-13,-3],to:[this.fw+13,-4],thick:[3.7,2.2],bend:1.6,twigs:4,seed:this.number,bare:!0,ties:[.16,.84]})],this.face,this.fw,this.fh),this.focusRing(Ie(0,4,this.width,122,22),0)}write(){let t=this.notes[this.index%this.notes.length];this.words.innerHTML=t.innerHTML,this.el.setAttribute("aria-label","Dismiss notification. "+t.textContent.replace(/\s+/g," ").trim())}dismiss(t){this.phase!=="home"||this.el.disabled||(this.phase="leave",this.clock=0,this.way=t,this.startX=this.pose.x,this.startH=this.pose.h,this.heading=t*1.35,Ne(this.el,"dismiss",{direction:t<0?"left":"right",index:this.index%this.notes.length}))}read(){return 1}show(){let t=Math.max(4,Math.round((this.fw-20)/this.gap(1.5))),e=[];this.grips={};for(let i=0;i<t;i++){let n=10+(i+.5+Si(i)*.22)/t*(this.fw-20);this.grips["n"+i]=[n,-3],e.push(this.spot("n"+i,0,0,{glue:!0}))}this.rest=e.map(i=>i.yaw),this.spots=e,this.hold(this.grips,this.pose.h>3),this.settle(e,this.options())}update(t){super.update(t);let e=this.pose,i=this.kit.flock.reduced;this.clock+=t;let n=(this.way>0?window.innerWidth-(this.x-window.scrollX):this.x-window.scrollX+this.width)+80;if(this.phase==="home")i||(e.x=this.grab?this.pull:Zt(e.x,0,16,t),e.h=this.grab?Zt(e.h,Math.min(Math.abs(this.pull)*.32,34),18,t):Zt(e.h,0,16,t),e.tilt=Zt(e.tilt,this.grab?Q(this.pull*6e-4,-.07,.07):0,16,t),Math.abs(e.x)+e.h<.15&&(e.x=e.h=e.tilt=0),e.h>3&&(this.heading=e.x>0?1.2:-1.2)),this.lifted(e.h>0);else if(this.phase==="leave"){this.lifted(!0);let r=Q(.65+n/1700,.8,1.6),a=Q(this.clock/r,0,1);i?e.alpha=1-a:(e.x=this.startX+this.way*n*(.18*a+.82*Math.pow(a,2.2)),e.h=this.startH+130*we(0,.8,a)+60*a*a,e.tilt=this.way*(.07*(1-a)+.05*Math.sin(a*6))),a>=1&&(this.phase="away",this.clock=0)}else if(this.phase==="away")this.clock>.45&&(this.index++,this.write(),Ne(this.el,"arrive",{index:this.index%this.notes.length}),this.phase="back",this.clock=0,this.way=-this.way,this.heading=-this.way*1.25);else if(this.phase==="back"){let r=Q(.75+n/1600,.9,1.7),a=Q(this.clock/r,0,1);i?(e.x=e.h=e.tilt=0,e.alpha=a):(e.x=this.way*n*Math.pow(1-a,2.3),e.h=170*Math.pow(1-a,1.5)*(1-.3*Math.sin(a*Math.PI)),e.tilt=this.way*.05*Math.sin((1-a)*7)*(1-a)),a>=1&&(e.x=e.h=e.tilt=0,e.alpha=1,this.phase="home")}this.spots&&(this.hold(this.grips,e.h>3),e.h<=3&&this.spots.forEach((r,a)=>{r.yaw=this.rest[a]})),this.drawFace()}},hr=class extends ve{constructor(t,e){let i=[...e.querySelectorAll("input[type=radio]")];super(t,e,640,110),this.host.classList.add("is-many"),e.classList.remove("bird-native"),this.radios=i,Object.assign(e.style,{position:"absolute",inset:0,margin:0,padding:0,border:0}),e.getAttribute("role")||e.setAttribute("role","radiogroup"),this.width=this.fit(),this.size(),this.moss=Yt("span","bird-moss is-round",this.host),this.host.insertBefore(this.moss,e),this.parts=i.map(n=>{let r=n.closest("label"),a=r.textContent.trim();return r.textContent="",r.className="bird-flock-part",n.classList.add("bird-native"),r.appendChild(n),Yt("span","bird-flock-name",r).textContent=a,Wn(n.value)===t.themeName&&(n.checked=!0),r}),this.reshape(),this.on(e,"change",n=>{n.target.name&&i.includes(n.target)&&t.theme(n.target.value)})}fit(){let t=this.radios.length,e=this.host.parentNode.clientWidth-24||640;return this.across=Q(Math.floor(e/96),2,t),this.across<t&&(this.across=Math.ceil(t/Math.ceil(t/this.across))),this.part=Math.floor(Q(e/this.across,84,122)),this.height=Math.ceil(t/this.across)*124-16,this.part*this.across}corner(t){return[(t%this.across+.5)*this.part,34+Math.floor(t/this.across)*124]}reshape(){this.size(),this.dress("nest",this.radios.map((t,e)=>wi(Ge(...this.corner(e),28),{rim:5.5,seed:this.number*3+e})),this.host,this.width,this.height,this.radios.map((t,e)=>bi(Ge(...this.corner(e),28),2.75,"bird-mark")).join("")),this.parts.forEach((t,e)=>{let[i,n]=this.corner(e);ge(t,i-this.part/2,n-34,this.part,108)})}read(){return this.radios.findIndex(t=>t.checked)}get disabled(){return this.radios.every(t=>t.disabled)}show(t,e){this.parts.forEach((a,o)=>{a.classList.toggle("is-on",o===t),this.mark(o,o===t)});let i=!1,n=[],r={1:[[0,0]],2:[[-9,-7],[9,5]],3:[[-11,-7],[11,-6],[0,6]],4:[[0,-13],[-13,-2],[13,-1],[0,9]]};if(this.radios.forEach((a,o)=>{let l=Fe[Wn(a.value)],[c,h]=this.corner(o);l.sample.forEach((u,d)=>{let[m,g]=r[l.sample.length][d],v=Si(o*7+d);n.push(this.spot(o+"."+d,c+m,h+g+l.room*.36,{species:u,yaw:(d%2?-1:1)*ut(...l.turn,.35+.35*Math.abs(v))}))})}),t>=0){let[a,o]=this.corner(t);ge(this.moss,a-28,o-28,56,56),this.moss.style.opacity=1,e!==void 0&&e!==t&&(this.sow(this.pinch(a,o+6,19,16)),i=!0)}this.settle(n,this.flockOptions?(this.flockOptions=null,{}):{}),i&&this.invite(a=>a.spot.key.startsWith(t+"."))}},ur=class extends ve{constructor(t,e){let i=[...e.querySelectorAll("input[type=radio]")].slice(0,2);super(t,e,236,54),this.radios=i,e.classList.remove("bird-native"),Object.assign(e.style,{position:"absolute",inset:0,margin:0,padding:0,border:0}),e.getAttribute("role")||e.setAttribute("role","radiogroup"),this.addNest(Ie(64,0,108,54,27),5,'<circle class="bird-thumb is-chosen" cx="91" cy="27" r="23"/>'),this.pad=Yt("span","bird-pad",this.host),this.host.insertBefore(this.pad,e),ge(this.pad,64,0,54,54),this.parts=i.map((n,r)=>{let a=n.closest("label"),o=a.textContent.trim();return a.textContent="",a.className="bird-style-part"+(r?" is-second":""),ge(a,r*118,0,118,54),n.classList.add("bird-native"),a.appendChild(n),Yt("span","bird-flock-name",a).textContent=o,Gn(n.value)===t.styleName&&(n.checked=!0),a}),this.on(e,"change",n=>{i.includes(n.target)&&t.style(n.target.value)})}read(){return this.radios.findIndex(t=>t.checked)}get disabled(){return this.radios.every(t=>t.disabled)}show(t){this.parts.forEach((n,r)=>n.classList.toggle("is-on",r===t));let e=t>0?54:0,i=91+e;this.lines.nest.querySelector(".bird-thumb").style.transform=this.pad.style.transform=`translateX(${e}px)`,this.changed&&this.sow(this.pinch(i,31,19,22)),this.settle(this.huddle(t>0?"r":"l",i,27,22),this.options())}},Vn={toggle:Ja,check:Ka,radio:ja,slider:Qa,segment:to,password:eo,stepper:io,rating:no,like:so,loading:ro,music:ao,hold:oo,card:lo,flocks:hr,styles:ur},j0={checkbox:"check",radio:"radio",range:"slider",password:"password",number:"stepper",progress:"loading",button:"hold",submit:"hold"},Sc={version:"2.0",controls:[],jobs:[],flock:null,stage:null,themeName:"songbirds",themes:Object.keys(Fe),styleName:"nest",styles:_o,quality:3,thrift:1,lively:!1,start(s={}){let{theme:t="songbirds",style:e="nest",shy:i=!0,root:n=document}=s;if(this.flock)s.theme!==void 0&&this.theme(t),s.style!==void 0&&this.style(e),s.shy!==void 0&&this.shy(i);else{this.sheet=document.head.appendChild(Object.assign(document.createElement("style"),{textContent:yo}));let r=this.flock=new ln,{signal:a}=this.life=new AbortController;r.shy=!!i,r.watch(a),this.sky=Yt("div","bird-sky",document.body),this.sky.setAttribute("aria-hidden","true"),this.calm=matchMedia("(prefers-reduced-motion: reduce)"),this.system=matchMedia("(prefers-color-scheme: dark)"),this.system.addEventListener("change",()=>{this.wanted==="auto"&&this.theme("auto")},{signal:a});let o=()=>{this.lastTouch=this.flock.time};addEventListener("pointermove",c=>{let h=this.flock.pointer;h.cx=c.clientX,h.cy=c.clientY,h.moved=this.flock.time,o()},{passive:!0,signal:a}),addEventListener("keydown",o,{signal:a}),document.addEventListener("pointerleave",()=>{this.flock.pointer.moved=-9},{signal:a}),this.wanted=t,this.styleName=document.documentElement.dataset.birdStyle=Gn(e),this.dressPage(this.resolve(t));let l=()=>{this.dirty=this.refit=!0};addEventListener("resize",l,{signal:a}),this.observer=new ResizeObserver(l),this.observer.observe(document.body),this.dirty=!0,this.last=this.lastDraw=this.lastStep=performance.now(),this.lastTouch=0,this.count=0,this.starting=!0,this.next=requestAnimationFrame(c=>this.frame(c)),setTimeout(()=>{if(this.flock===r){this.starting=!1;try{this.stage=new lr(this.flock)}catch{console.warn("Bird UI: no WebGL here, the controls work without birds."),document.documentElement.classList.add("bird-none");return}this.dirty=!0,this.stage.build()}})}return this.refresh(n),this},stop(){if(!this.flock)return this;this.life.abort(),this.observer.disconnect(),cancelAnimationFrame(this.next),clearTimeout(this.swapping);for(let t of[...this.controls])t.retire();this.stage?.dispose(),this.sky.remove(),this.sheet.remove();let s=document.documentElement;for(let t of[...s.style])t.startsWith("--bird-")&&s.style.removeProperty(t);for(let t of["birdTheme","birdStyle","birdSwap"])delete s.dataset[t];return s.classList.remove("bird-none"),Object.assign(this,{controls:[],jobs:[],flock:null,stage:null,drawn:!1,quality:3,thrift:1,lively:!1,judged:0}),this},shy(s){return s===void 0?!!this.flock?.shy:(this.flock&&(this.flock.shy=!!s),this)},refresh(s=document){let t=[...s.querySelectorAll("[data-birds]")];s.matches?.("[data-birds]")&&t.push(s);for(let e of t){if(this.controls.some(n=>n.el===e))continue;let i=e.dataset.birds||j0[e.type||e.tagName.toLowerCase()]||"check";Vn[i]&&this.controls.push(new Vn[i](this,e))}return this.dirty=!0,this},resolve(s){return s==="auto"?this.system.matches?"crows":"songbirds":Wn(s)},dressPage(s){let t=document.documentElement;this.themeName=s,this.flock.theme=Fe[s],this.flock.bag=[],t.dataset.birdTheme=s;let e=Fe[s],i={asleep:"",glow:"",...e.css,stroke:e.clean.stroke,fill:e.clean.fill,on:e.clean.on,"danger-on":e.clean["danger-on"],...this.styleName==="clean"?e.clean:{}};for(let n in i)t.style.setProperty("--bird-"+n,i[n])},style(s){if(s===void 0)return this.styleName;if(s=Gn(s),s===this.styleName)return this;this.styleName=s;let t=document.documentElement;t.dataset.birdStyle=s,t.dataset.birdSwap="",clearTimeout(this.swapping),this.swapping=setTimeout(()=>{delete t.dataset.birdSwap},420),this.dressPage(this.themeName),this.flock.changed=!0;for(let e of this.controls)if(s==="nest"&&e.repaint(),e instanceof ur)for(let i of e.radios)i.checked=Gn(i.value)===s;return t.dispatchEvent(new CustomEvent("birdstyle",{detail:{style:s}})),this},theme(s){if(s===void 0)return this.themeName;if(this.wanted=s,s=this.resolve(s),s===this.themeName)return this;this.dressPage(s);let t=this.flock,e=Math.random()<.5?-1:1,i=t.chooseKind(""),n=k(0,kt),r=(e>0?0:Math.PI)+k(-.45,.45);for(let a of this.controls){if(a instanceof hr){a.repaint();for(let o of a.radios)o.checked=Wn(o.value)===s;continue}a.changeFlock({kind:i,angle:n,exitAngle:r,enterSide:-e,grand:!0}),a.repaint()}return document.documentElement.dispatchEvent(new CustomEvent("birdtheme",{detail:{theme:s}})),this},job(s,t,e,i){this.drop(s,t),this.jobs.push({owner:s,name:t,run:e,order:i}),this.jobs.sort((n,r)=>n.order-r.order)},drop(s,t){this.jobs=this.jobs.filter(e=>e.owner!==s||e.name!==t)},judge(s){if(!(s>120||document.hidden||this.jobs.length||this.flock.time<2.5)){if(!this.lively&&!this.flock.inAir){this.screenPace=Math.min(Math.max(this.screenPace?ut(this.screenPace,s,.05):16.7,6),34);return}this.flock.inAir<8||(this.slow=ut(this.slow??16,s,.06),this.judged=(this.judged||0)+1,this.judged>45&&this.quality>1&&this.slow>21.5&&this.slow>(this.screenPace||16.7)*1.3&&this.setQuality(this.quality-1))}},setQuality(s){this.quality=s,this.thrift=[1,1.32,1.15,1][s],this.stage.softShadows=s>2,this.stage.fine=s>2,this.stage.samples=s>1?4:2,this.flock.breath=s>1,this.slow=16,this.judged=0},frame(s){this.next=requestAnimationFrame(l=>this.frame(l));let t=s-this.last,e=Q(t/1e3,0,.05),i=this.flock,n=this.stage;this.last=s,this.count++;for(let l=performance.now()+(this.drawn?i.inAir?4:6:9);this.jobs.length&&performance.now()<l;){let c=this.jobs[0];c.work??=c.run(),c.work.next().done&&(this.jobs=this.jobs.filter(h=>h!==c))}let r=!1;if(n&&(this.dirty&&n.measure(),r=n.place()),this.dirty||this.count%10===0){this.controls=this.controls.filter(l=>l.host.isConnected?!0:(l.retire(),!1));for(let l of this.controls)l.measure()}this.dirty=!1,i.reduced=this.calm.matches,Object.assign(i.view,{left:window.scrollX,top:window.scrollY,width:window.innerWidth,height:window.innerHeight});let a=i.pointer;a.cx!==void 0&&(a.x=a.cx+window.scrollX,a.y=a.cy+window.scrollY);for(let l of this.controls)l.move();if(this.refit=!1,this.starting||n&&!n.ready)return;this.judge(t),this.owed=Math.min((this.owed||0)+e,.05);let o=this.lively||i.busy||r;this.lively=!1;for(let l of this.controls)if(l.shown)l.update(e);else if(l.birds.length){for(let c of l.birds)c.home=null,c.mode="gone";l.birds=[],l.state=void 0}(o||this.lively||i.changed||s-this.lastStep>30)&&(i.pace=i.time-this.lastTouch>25?2.5:1,i.step(this.owed),this.owed=0,this.lastStep=s,n&&n.setLight(i.theme,1-Math.exp(-e*4.5),this.styleName==="clean"?1:0,1-Math.exp(-e*12))&&(i.changed=this.lively=!0),n&&i.changed&&(i.changed=!1,n.draw(),this.draws=(this.draws||0)+1)),!this.drawn&&!this.jobs.some(l=>l.order===0)&&(this.drawn=!0,document.documentElement.dispatchEvent(new CustomEvent("birds-ready")))}};var Ec=1,Q0=26,dr={radius:34,share:.34,patience:1.6,bold:3.5,aloft:.55,reach:34},ho={radius:26,share:1,hop:!0,bold:4},Tc={radio:ho,rating:ho,stepper:ho,flocks:{...dr,radius:26,share:.12},loading:{...dr,aloft:1},hold:null,card:null,title:{radius:128,share:1,patience:5,bold:.35,aloft:.86,reach:120}},Ac=s=>s in Tc?Tc[s]:dr;function tm(s,t,e,i,n,r){let a=n-e,o=r-i,l=Q(((s-e)*a+(t-i)*o)/(a*a+o*o||1),0,1);return Math.hypot(s-e-a*l,t-i-o*l)}var em={watch(s){let t=this.pointer,e=(i,n,r)=>i.addEventListener(n,r,{passive:!0,signal:s});Object.assign(t,{mouse:!1,pressed:!1,stirred:-9,quietUntil:0,dirX:0,dirY:0}),e(window,"pointermove",i=>{t.mouse=i.pointerType==="mouse";let n=i.clientX-(t.lastX??i.clientX),r=i.clientY-(t.lastY??i.clientY),a=Math.hypot(n,r);t.lastX=i.clientX,t.lastY=i.clientY,a&&(t.stirred=this.time,t.dirX=ut(t.dirX,n/a,.3),t.dirY=ut(t.dirY,r/a,.3))}),e(window,"pointerdown",()=>t.pressed=!0);for(let i of["pointerup","pointercancel","blur"])e(window,i,()=>{t.pressed=!1,t.quietUntil=this.time+1.4});e(document,"pointerleave",()=>t.mouse=!1)},soothe(s){s.beside=s.aloft=s.scare=null},watchPointer(s){let t=this.pointer,e=this.time,i=e-t.stirred,[n,r]=t.seen??[t.x,t.y];t.seen=[t.x,t.y],i>Ec?t.tame??=[t.lastX??-1e4,t.lastY??-1e4]:t.tame&&Math.hypot(t.lastX-t.tame[0],t.lastY-t.tame[1])>Q0&&(t.tame=null);let a=this.shy&&!this.reduced&&t.mouse&&!t.tame&&i<Ec,o=a&&!t.pressed&&i<.12;if(!o&&!this.birds.some(h=>h.scare))return;let l=new Map,c=new Map;for(let h of this.birds){let u=h.home;if(!u||!h.spot)continue;if(h.scare){c.set(u,(c.get(u)||0)+1),this.dare(h,a&&u.visible,s);continue}if(!o||!u.visible||h.mode!=="perch"||!u.manner||u.el.dataset.shy==="false")continue;let[d,m]=this.onScreen(h),g=tm(d,m,n,r,t.x,t.y),v=u.manner;if(g>v.radius*1.3)continue;if(h.spot.doze||h.spot.gray||h.spot.tuck){h.spot.doze&&!h.move&&e>(u.peekAt||0)&&(u.peekAt=e+k(2.5,5),this.start(h,"peek",k(1.4,2.2)));continue}if(h.spot.glue&&!(u.pause&&!u.playing)||e<(h.boldUntil||0))continue;let p=ut(.75,1.25,h.seed*7.13%1)*(h.meal>0?.45:1);g<v.radius*p&&(l.has(u)?l.get(u).push([g,h]):l.set(u,[[g,h]]))}for(let[h,u]of l){let d=h.manner,m=d.share<1?Math.floor(h.birds.length*d.share)-(c.get(h)||0):u.length;if(!(m<1)){u.sort((g,v)=>g[0]-v[0]);for(let[g,v]of u.slice(0,m))this.startle(v,d,g)}}},onScreen(s){return[s.x,s.z*It-s.y*xe-s.scale*.45]},startle(s,t,e){let i=this.pointer,n=e/t.radius*.05+k(0,.05),r=s.home;if(s.meal=0,s.stepX=s.stepZ=0,t.hop){let d=this.planFlight("dive",r,{});d.strength=k(9,15),s.boldUntil=this.time+t.bold+k(0,1),this.send(s,d,{});return}let[a,o]=this.onScreen(s),l=a-i.x+i.dirX*8,c=o-i.y+i.dirY*8,h=Math.hypot(l,c)||1;l/=h,c/=h,s.scare={since:0,calm:k(.12,.75)};let u=Object.assign(this.planFlight("scatter",r,{}),{cx:i.x,cz:i.y/It,strength:t.reach*k(.5,1)});if(Math.random()<t.aloft){let d=t.reach*k(.4,1.1);s.aloft={x:s.x+l*d,y:Q(t.reach*k(.9,1.9),42,190),z:s.z+c*d/It,radius:Q(t.reach*k(.3,.7),14,70),turn:(Math.random()<.5?-1:1)*k(2.2,3.6),angle:k(0,kt)}}else s.beside=this.placeBeside(s,l,c,t);this.send(s,u,{quick:.8,delay:()=>n})},placeBeside(s,t,e,i){let n=s.home,[r,a]=[this.pointer.x,this.pointer.y],o=null,l=-1;for(let c=0;c<6;c++){let h=Math.atan2(e,t)+k(-.7,.7),u=i.radius*1.35+k(8,14+i.reach*.6),d=r+Math.cos(h)*u,m=Q(a+Math.sin(h)*u+s.scale*.45,n.y-6,n.y+n.height+4),g=Math.hypot(d-r,m-a)*.6;for(let v of n.birds)v!==s&&(g=Math.min(g,Math.hypot((v.beside?.[0]??v.x)-d,(v.beside?.[2]??v.z)*It-m)));g>l&&([o,l]=[[d,0,m/It],g])}return o},dare(s,t,e){let i=this.pointer,n=s.home.manner||dr,r=s.scare,a=this.spotWorld(s.home,s.spot);r.since+=e;let o=Math.hypot(a[0]-i.x,a[2]*It-a[1]*xe-s.scale*.45-i.y)<n.radius*1.3;if(t&&o&&r.since<n.patience||(r.calm-=e)>0||r.since<.35)return;let l=r.since;this.soothe(s),s.boldUntil=this.time+n.bold*k(.8,1.2);let c=this.planFlight(this.chooseKind(""),s.home,{reach:n.reach*.6});this.send(s,c,{quick:l>.6?.2:.6})},circle(s,t){let e=s.aloft,[i,n]=this.wind(s.x,s.z);e.angle+=e.turn*t;let r=[e.x+Math.cos(e.angle)*e.radius,e.y+Math.sin(e.angle*.7+s.seed)*14,e.z+Math.sin(e.angle)*e.radius],a=[-Math.sin(e.angle)*e.radius*e.turn,0,Math.cos(e.angle)*e.radius*e.turn],o=(r[0]-s.x)*26+(a[0]-s.vx)*7+(s.pushX||0)*1500+i*260,l=(r[1]-s.y)*26-s.vy*7+(s.pushY||0)*1500,c=(r[2]-s.z)*26+(a[2]-s.vz)*7+(s.pushZ||0)*1500+n*260,h=Math.hypot(o,l,c),u=3400;return h>u&&([o,l,c]=[o,l,c].map(d=>d*u/h)),s.vx+=o*t,s.vy+=l*t,s.vz+=c*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.y<8&&(s.y=8,s.vy=Math.max(s.vy,0)),s.flightTime=1.6,s.timeLeft=Math.max(.6,1.6-(s.scare?.since||0)),[o,c]}};Object.assign(ln.prototype,em);var fr={A:[84,"M0,100L42,0L84,100","M16,66H68"],B:[66,"M0,0V100","M0,0H38a23.5,23.5 0 0 1 0,47H0","M38,47a26.5,26.5 0 0 1 0,53H0"],C:[84,"M82,22A48,50 0 1 0 82,78"],D:[78,"M0,0V100","M0,0H30a48,50 0 0 1 0,100H0"],E:[60,"M60,0H0V100H60","M0,49H52"],F:[58,"M58,0H0V100","M0,49H50"],G:[90,"M84,20A48,50 0 1 0 88,60H54"],H:[76,"M0,0V100","M76,0V100","M0,49H76"],I:[0,"M0,0V100"],J:[50,"M50,0V70a25,30 0 0 1 -50,0"],K:[72,"M0,0V100","M70,0L0,62","M26,40L72,100"],L:[56,"M0,0V100H56"],M:[96,"M0,100V0L48,70L96,0V100"],N:[78,"M0,100V0L78,100V0"],O:[96,"M48,0a48,50 0 1 1 0,100a48,50 0 1 1 0,-100"],P:[64,"M0,100V0H36a28,28 0 0 1 0,56H0"],Q:[96,"M48,0a48,50 0 1 1 0,100a48,50 0 1 1 0,-100","M60,68L94,104"],R:[68,"M0,100V0H38a27,27 0 0 1 0,54H0","M34,54L68,100"],S:[66,"M62,16C52,-6 4,-6 4,25C4,58 64,42 64,74C64,106 8,106 0,80"],T:[76,"M0,0H76","M38,0V100"],U:[74,"M0,0V63a37,37 0 0 0 74,0V0"],V:[84,"M0,0L42,100L84,0"],W:[116,"M0,0L30,100L58,20L86,100L116,0"],X:[78,"M0,0L78,100","M78,0L0,100"],Y:[78,"M0,0L39,52L78,0","M39,52V100"],Z:[72,"M0,0H72L0,100H72"],0:[72,"M36,0a36,50 0 1 1 0,100a36,50 0 1 1 0,-100"],1:[28,"M0,20L28,0V100"],2:[66,"M2,26C4,-8 64,-10 64,28C64,52 20,74 0,100H66"],3:[66,"M2,12C20,-8 60,-2 60,24C60,44 40,48 26,48","M26,48C44,48 66,54 66,74C66,104 16,108 0,84"],4:[74,"M54,100V0L0,70H74"],5:[64,"M58,0H10L5,44C24,30 64,36 64,68C64,104 14,108 0,84"],6:[68,"M56,2C20,20 0,48 2,70a33,31 0 1 0 2,-12"],7:[66,"M0,0H66L22,100"],8:[66,"M33,47a26,23.5 0 1 1 .1,0","M33,47a32,26.5 0 1 0 .1,0"],9:[68,"M12,98C48,80 68,52 66,30a33,31 0 1 0 -2,12"]},pr=36,Rc=62,Cc=44,uo=new Map;function im(s){if(!uo.has(s)){let t=document.createElementNS("http://www.w3.org/2000/svg","path");t.setAttribute("d",s);let e=t.getTotalLength(),i=Math.max(8,Math.ceil(e/2));uo.set(s,Array.from({length:i+1},(n,r)=>t.getPointAtLength(e*r/i)))}return uo.get(s)}function Pc(s,t,e,i){let n=im(s).map(c=>[c.x*t,c.y*e]),r=[0];for(let c=1;c<n.length;c++)r.push(r[c-1]+Math.hypot(n[c][0]-n[c-1][0],n[c][1]-n[c-1][1]));let a=r[r.length-1],o=Math.max(1,Math.round(a/i)),l=[];for(let c=0,h=1;c<=o;c++){let u=a*c/o;for(;h<n.length-1&&r[h]<u;)h++;let d=n[h-1],m=n[h],g=r[h]-r[h-1]||1,v=Q((u-r[h-1])/g,0,1);l.push({x:ut(d[0],m[0],v),y:ut(d[1],m[1],v),acrossX:-(m[1]-d[1])/g,acrossY:(m[0]-d[0])/g})}return l}var mr=class extends ve{constructor(t,e){super(t,e,600,300),this.host.classList.add("bird-title"),this.text=e.textContent.trim().toUpperCase(),this.grains=[],this.larders=new Map,this.phase="waiting",this.clock=0,this.invited=0,this.width=this.fit(),this.size(),this.reshape(),t.flock.heaps.push(this),this.on(e,"throwseed",()=>this.throwSeed())}retire(){let t=this.kit.flock.heaps;t.splice(t.indexOf(this),1),super.retire()}get shrink(){return Q(this.kx*66/(this.kit.flock.theme.room*5.5),.42,1)}get unit(){return super.unit*this.shrink}settle(t,e){super.settle(t,e);for(let i of this.birds)i.scale=i.info.pixels*i.sizeFactor*this.shrink}fit(){let t=Math.max(240,this.host.parentNode.clientWidth),e=this.text.split(/\s+/),i=t<760?e:[e.join(" ")],n=i.map(o=>this.measureLine(o)),r=t<760?58:60,a=(+this.el.dataset.height||300)/100;return this.kx=Math.min((t-r)/Math.max(...n),a),this.ky=Math.min(this.kx*(t<760?1.45:1),a),this.rows=i.map((o,l)=>({line:o,width:n[l]*this.kx})),this.height=Math.round(i.length*100*this.ky+(i.length-1)*Cc+60),t}measureLine(t){let e=0,i=!1;for(let n of t)n===" "?e+=Rc-pr:fr[n]&&(e+=fr[n][0]+(i?pr:0),i=!0);return e}eachStroke(t){let e=0;return this.rows.forEach(({line:i,width:n},r)=>{let a=(this.width-n)/2,o=36+r*(100*this.ky+Cc);for(let l of i){if(l===" "&&(a+=(Rc-pr)*this.kx),!fr[l])continue;let[c,...h]=fr[l];h.forEach((u,d)=>t(u,a,o,e,d)),a+=(c+pr)*this.kx,e++}}),e}reshape(t=!1){this.size();let e=this.places?this.invited/Math.max(this.places.length,1):0,i=this.unit,n=this.gap(this.kit.flock.theme.room>28?.42:.47),r=Math.min(i*.38,this.kx*7),a=n*.8,o=[];this.letters=this.eachStroke((c,h,u,d,m)=>Pc(c,this.kx,this.ky,n).forEach((g,v)=>{let p=v%2?r:-r,f=h+g.x+g.acrossX*p,y=u+g.y+g.acrossY*p+i*.42;o.some(x=>Math.hypot(x.x-f,x.y-y)<a)||o.push(this.spot(`${d}.${m}.${v}`,f,y,{reach:60}))}));let l="";this.eachStroke((c,h,u)=>l+=`<path d="${c}" transform="translate(${h},${u})scale(${this.kx},${this.ky})"/>`),this.light??=this.host.insertBefore(Yt("span","bird-title-light"),this.el),this.light.innerHTML=`<svg width="${this.width}" height="${this.height}" aria-hidden="true" stroke-width="${Q(this.kx*14,14,44)}">${l}</svg>`,o.forEach((c,h)=>c.turn=c.x+Si(h*3+1)*this.width*.16),this.places=o.sort((c,h)=>c.turn-h.turn),this.laidFor=this.kit.themeName+this.kit.thrift,this.larders.clear(),this.phase!=="waiting"&&!t&&(this.clearGround(),this.phase="spelled"),this.invited=this.phase==="spelled"?this.places.length:Math.round(e*this.places.length)}clearGround(){this.grains=[],this.larders.clear(),this.feeds=!1,this.meal={start:null,length:1,total:0,eaten:0},this.kit.flock.changed=!0}throwSeed(){let t=this.kit.flock,e=t.theme.seed;if(t.reduced||this.phase==="thrown")return;this.clearGround();let i=Q(this.kx*13,15,40),n=[],r=5.7,a=[];for(this.eachStroke((u,d,m)=>a.push([u,d,m]));;){n.length=0;let u=Math.max(2,Math.round(i/r));for(let[d,m,g]of a)for(let v of Pc(d,this.kx,this.ky,r))for(let p=0;p<u;p++){let f=((p+.5)/u-.5)*i+k(-.3,.3)*r,y=k(-.4,.4)*r;n.push([m+v.x+v.acrossX*f+v.acrossY*y,g+v.y+v.acrossY*f-v.acrossX*y])}if(n.length<fs-200)break;r*=1.08}let o=Math.max(3,Math.round(this.width/190)),l=t.view,c=l.top+l.height-this.y+90,h=Array.from({length:o},(u,d)=>({x:(d+.5)/o*this.width+(d%2?1:-1)*k(180,420),at:.05+d*.15+k(0,.06),flight:k(.62,.8)}));this.landed=0,this.touch=[];for(let[u,d]of n){Math.random()<.035&&(u+=k(-34,34),d+=k(-26,26));let m=Q(Math.floor(u/this.width*o+k(-.55,.55)),0,o-1),g=h[m],v=e[Math.floor(Math.random()*e.length)],p=g.flight*k(.86,1.12),f=k(.35,.85),y=Math.atan2(d-c,u-g.x)+k(-.5,.5),x=k(8,58);this.grains.push({x:u,z:d/It,y:0,toX:u,toZ:d/It,fromX:g.x+k(-26,26),fromZ:(c+k(-20,20))/It,touchX:u-Math.cos(y)*x,touchZ:(d-Math.sin(y)*x)/It,start:g.at+k(0,.09),flight:p,roll:f,arc:k(150,260),hop:k(2,13),spin:k(-14,14),turn:k(0,kt),angle:0,size:Ei[v]*k(1.15,1.45),kind:hi[v],alpha:0,gone:!1}),this.touch[m]=g.at+p,this.landed=Math.max(this.landed,g.at+.09+p+f)}this.moving=!0,this.feeds=!0,this.meal={start:null,length:8.5,total:this.grains.length,eaten:0},this.clock=0,this.phase="thrown";for(let u of this.birds){let d=Q(Math.floor(u.spot.x/this.width*o),0,o-1);u.leaveAt=(this.touch[d]??.5)-k(.05,.4)}}riseFrom(t){let e=this.kit.flock,i=e.pointer,n=Math.random()<.5?-1:1;t.meal=0,t.scare={since:0,calm:this.landed-this.clock-.35+k(0,1.1)},t.boldUntil=0,t.aloft={x:t.x+n*k(20,110),y:k(80,200),z:t.z+k(-90,60),radius:k(30,80),turn:n*k(1.8,3),angle:k(0,kt)},e.send(t,Object.assign(e.planFlight("scatter",this,{}),{cx:t.x-n*20,cz:t.z+30,strength:80}),{quick:.9})}read(){return this.invited}show(t,e){this.laidFor!==this.kit.themeName+this.kit.thrift&&this.reshape(!0);let i=this.kit.flock.reduced?this.places:this.places.slice(0,this.invited);this.state=this.invited,this.settle(i,this.options(e===void 0?{}:{grand:!0,enterSide:this.side}))}changeFlock(t){this.clearGround(),this.phase!=="waiting"&&(this.phase="spelled",this.invited=this.places.length),this.flockOptions=t,this.relayout=!0}update(t){let e=this.kit.flock;if(this.phase==="waiting"&&(this.side=Math.random()<.5?-1:1,e.reduced?(this.phase="spelled",this.invited=this.places.length):this.visible&&this.throwSeed()),this.laidFor!==this.kit.themeName+this.kit.thrift&&(this.relayout=!0),this.phase==="thrown"){this.clock+=t,this.kit.lively=!0;for(let n of this.birds)n.leaveAt!==void 0&&this.clock>n.leaveAt&&(n.leaveAt=void 0,n.mode==="perch"&&this.riseFrom(n));let i=Math.floor(Q((this.clock-this.landed+.25)/1.5,0,1)*12)/12;this.invited=Math.max(this.invited,Math.ceil(i*this.places.length)),i===1&&(this.phase="spelled")}super.update(t),this.grains.length&&this.moveGrains(t)}moveGrains(t){let e=this.meal,i=e.start!=null&&this.kit.flock.time>e.start+e.length+.8,n=!1,r=!1;if(this.moving)for(let a of this.grains){if(a.still)continue;let o=this.clock-a.start;if(n=!0,!(o<0))if(a.alpha=1,o<a.flight){let l=o/a.flight;a.x=ut(a.fromX,a.touchX,l),a.z=ut(a.fromZ,a.touchZ,l),a.y=120*(1-l)+4*a.arc*l*(1-l),a.angle=a.turn+(1-l)*9+a.spin*.8}else{let l=Math.min((o-a.flight)/a.roll,1),c=(1-l)**3,h=l/.4;a.x=ut(a.toX,a.touchX,c),a.z=ut(a.toZ,a.touchZ,c),a.y=h<1?a.hop*4*h*(1-h):0,a.angle=a.turn+c*a.spin*.8,l===1&&(a.still=!0)}}this.moving=n;for(let a of this.grains)i&&!a.gone&&Math.random()<t*2.5&&(a.gone=!0),a.gone&&(r=!0,a.alpha-=t/.12);r&&(this.grains=this.grains.filter(a=>a.alpha>0||!a.gone)),(n||r)&&(this.kit.flock.changed=this.kit.lively=!0)}seedFor(t){let e=this.larders.get(t.spot.key);if(!e){let i=t.scale*1.5,n=t.spot.y/It;e=this.grains.filter(r=>Math.hypot(r.toX-t.spot.x,(r.toZ-n)*.8)<i),this.larders.set(t.spot.key,e)}for(let i=0;i<6&&e.length;i++){let n=Math.floor(Math.random()*e.length);if(!e[n].gone)return e[n];e.splice(n,1)}return e.find(i=>!i.gone)||null}draw(t){if(!this.visible)return;let e=t.data,i=this.y/It;for(let n of this.grains){if(n.alpha<=0)continue;if(t.count>=t.most)return;let r=t.count++*t.stride;e[r++]=this.x+n.x,e[r++]=n.y,e[r++]=i+n.z,e[r++]=n.size,e[r++]=n.angle,e[r++]=n.kind,e[r++]=we(0,1,n.alpha),e[r++]=1}}};Vn.title=mr;for(let s in Vn)Vn[s].prototype.manner=Ac(s);var Lc=Sc;globalThis.BirdUI=Lc;})();
