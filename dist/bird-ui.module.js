/*! Bird UI 0.1.0 | (c) Loktar | MIT License */

// src/kit.css
var kit_default = ".bird-canvas {\n  position: absolute;\n  left: 0;\n  top: 0;\n  z-index: 40;\n  pointer-events: none;\n  display: block;\n}\n.bird-sky {\n  position: fixed;\n  inset: 0;\n  z-index: 39;\n  overflow: hidden;\n  pointer-events: none;\n}\n/* A smaller control keeps its text as large as the text around it. */\n.bird-ui,\n.bird-sky {\n  zoom: var(--bird-size, 1);\n  font: inherit;\n  font-size: calc(1em / var(--bird-size, 1));\n}\n.bird-ui {\n  position: relative;\n  margin: 12px;\n  display: inline-block;\n  vertical-align: middle;\n  box-sizing: border-box;\n  color: var(--bird-ink);\n  -webkit-tap-highlight-color: transparent;\n  user-select: none;\n  -webkit-user-select: none;\n  text-align: left;\n}\n.bird-tray,\n.bird-ring {\n  position: absolute;\n  max-width: none;\n  pointer-events: none;\n  transition:\n    opacity 0.7s ease,\n    filter 0.18s ease,\n    transform 0.16s cubic-bezier(0.23, 1, 0.32, 1);\n}\n.bird-tray {\n  opacity: 0;\n}\n.bird-tray.is-on {\n  opacity: 1;\n}\n.bird-ring {\n  left: 0;\n  top: 0;\n  opacity: 0;\n  transition-duration: 0.12s;\n}\n.bird-ring svg {\n  display: block;\n  width: 1px;\n  height: 1px;\n  overflow: visible;\n}\n.bird-ring * {\n  fill: none;\n  stroke: #4076de;\n  stroke-width: 2.5;\n}\n.bird-ui:has(.bird-native:focus-visible) .bird-ring {\n  opacity: 1;\n}\n.bird-ui:not(.bird-off):hover .bird-tray {\n  filter: brightness(1.035);\n}\n.bird-ui:not(.bird-off):has(.bird-native:active) .bird-tray {\n  transform: scale(0.985);\n  filter: brightness(0.975);\n}\n.bird-ui.bird-off .bird-tray {\n  filter: saturate(0.45) opacity(var(--bird-asleep, 0.55));\n}\n.bird-ui.bird-off .bird-moss,\n.bird-ui.bird-off .bird-pad {\n  display: none;\n}\n.bird-pad,\n.bird-knob,\n.bird-moss,\n.bird-trace {\n  position: absolute;\n  left: 0;\n  top: 0;\n  border-radius: 99px;\n  pointer-events: none;\n}\n.bird-pad {\n  background: radial-gradient(closest-side, var(--bird-pad) 45%, transparent 96%);\n  transition:\n    transform 0.16s cubic-bezier(0.23, 1, 0.32, 1),\n    opacity 0.16s;\n}\n.bird-moss {\n  inset: 1px;\n  background: var(--bird-moss);\n  opacity: 0;\n  filter: blur(1.5px);\n  transition: opacity 0.25s;\n}\n.bird-trace {\n  border: 1px dashed var(--bird-soft);\n  opacity: 0;\n  transition: opacity 0.4s;\n}\n.bird-trace {\n  scale: 0.985;\n}\n.bird-ui.bird-off .bird-text {\n  opacity: 0.5;\n}\n.bird-native {\n  position: absolute;\n  /* A small control reaches a little further than it looks, so a finger can hit it. */\n  left: min(0px, (100% - var(--bird-least-touch, 0px)) / 2);\n  top: min(0px, (100% - var(--bird-least-touch, 0px)) / 2);\n  width: max(100%, var(--bird-least-touch, 0px));\n  height: max(100%, var(--bird-least-touch, 0px));\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: none;\n  opacity: 0;\n  cursor: pointer;\n  touch-action: manipulation;\n  appearance: none;\n  -webkit-appearance: none;\n}\n.bird-native:disabled {\n  cursor: not-allowed;\n}\n.bird-text {\n  position: absolute;\n  pointer-events: none;\n  font-variant-numeric: tabular-nums;\n}\n.bird-above {\n  z-index: 41;\n}\n.bird-word {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  pointer-events: none;\n  z-index: 41;\n  font-weight: 500;\n  color: var(--bird-floor-soft);\n  transition: color 0.25s;\n}\n.bird-word > span {\n  position: relative;\n  padding: 0 8px;\n  line-height: 1.3;\n}\n.bird-word > span::before {\n  content: '';\n  position: absolute;\n  inset: -1px;\n  border-radius: 14px;\n  background: rgb(var(--bird-floor));\n  opacity: 0;\n  filter: blur(3px);\n  z-index: -1;\n  transition: opacity 0.25s;\n}\n.bird-segment-part {\n  position: absolute;\n  top: 0;\n  height: 100%;\n  display: block;\n  cursor: pointer;\n}\n.bird-segment-part.is-on .bird-word {\n  color: var(--bird-floor-ink);\n}\n.bird-segment-part.is-on .bird-word > span::before {\n  opacity: 0.86;\n}\n.bird-face {\n  position: absolute;\n  box-sizing: border-box;\n  pointer-events: none;\n  will-change: transform;\n}\n.bird-cast {\n  position: absolute;\n  border-radius: 28px;\n  background: var(--bird-drop);\n  filter: blur(11px);\n  opacity: 0;\n  pointer-events: none;\n}\n.bird-face-words {\n  position: absolute;\n  inset: 0;\n  box-sizing: border-box;\n  transition: opacity 0.3s;\n}\n.bird-hold-face .bird-face-words {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 500;\n  color: var(--bird-danger);\n}\n:root .bird-ui.bird-off .bird-face .bird-face-words {\n  color: var(--bird-floor-soft);\n  opacity: 0.8;\n}\n.bird-card-face .bird-face-words {\n  border-radius: 4px 4px 14px 14px;\n  padding: 6px 22px 0;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  gap: 3px;\n  color: var(--bird-face-ink);\n  line-height: 1.35;\n  background: var(--bird-face);\n  border: 1px solid var(--bird-edge);\n  box-shadow: 0 10px 22px -8px var(--bird-drop);\n  transition: background 0.5s;\n}\n.bird-card-face .bird-tray {\n  z-index: 1;\n}\n.bird-card-face b {\n  font-weight: 600;\n  display: flex;\n  justify-content: space-between;\n  gap: 16px;\n}\n.bird-card-face small,\n.bird-card-face time {\n  font-weight: 400;\n  font-size: max(0.875em, var(--bird-least-text, 0px));\n  color: var(--bird-face-soft);\n}\n.bird-native-card {\n  touch-action: pan-y;\n  cursor: grab;\n}\n.bird-native-card:active {\n  cursor: grabbing;\n}\n.bird-native-field {\n  opacity: 1;\n  cursor: text;\n  color: transparent !important;\n  caret-color: transparent;\n  outline: 0;\n  font: inherit;\n  padding: 0 14px 20px;\n  width: calc(100% - 66px);\n  user-select: text;\n  -webkit-user-select: text;\n}\n.bird-native-field::placeholder {\n  color: var(--bird-soft);\n  opacity: 1;\n}\n.bird-native-field::selection {\n  background: transparent;\n  color: transparent;\n}\n.bird-native-field:-webkit-autofill {\n  -webkit-text-fill-color: transparent;\n  transition: background-color 99999s;\n}\n.bird-caret {\n  position: absolute;\n  width: 2px;\n  height: 26px;\n  border-radius: 2px;\n  background: var(--bird-ink);\n  opacity: 0;\n  pointer-events: none;\n  z-index: 41;\n}\n.bird-native-field:focus ~ .bird-caret {\n  animation: bird-caret 1.1s steps(1) infinite;\n}\n@keyframes bird-caret {\n  0% {\n    opacity: 1;\n  }\n  55% {\n    opacity: 0;\n  }\n}\n.bird-selection {\n  position: absolute;\n  height: 38px;\n  border-radius: 9px;\n  background: var(--bird-focus);\n  opacity: 0;\n  pointer-events: none;\n}\n.is-open .bird-native-field {\n  color: var(--bird-ink) !important;\n  caret-color: auto;\n}\n.is-open .bird-native-field::selection {\n  background: var(--bird-focus);\n  color: var(--bird-page);\n}\n.is-open .bird-caret,\n.is-open .bird-selection {\n  display: none;\n}\n.is-open .bird-native-field:-webkit-autofill {\n  -webkit-text-fill-color: var(--bird-ink);\n}\n.bird-reveal {\n  position: absolute;\n  right: 0;\n  top: 4px;\n  height: 36px;\n  padding: 0 12px;\n  border: 0;\n  border-radius: 18px;\n  background: none;\n  font: inherit;\n  font-weight: 500;\n  color: var(--bird-accent);\n  cursor: pointer;\n  z-index: 42;\n  transition:\n    background 0.15s,\n    transform 0.16s cubic-bezier(0.23, 1, 0.32, 1);\n}\n.bird-reveal:active {\n  transform: scale(0.96);\n}\n.bird-reveal:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.bird-reveal:focus-visible {\n  outline: 3px solid var(--bird-focus);\n  outline-offset: 0;\n}\n@media (hover: hover) {\n  .bird-reveal:hover:not(:disabled) {\n    background: var(--bird-hair);\n  }\n}\n.bird-native-number {\n  min-height: var(--bird-least-touch, 0px);\n  opacity: 1;\n  inset: auto;\n  color: var(--bird-ink);\n  text-align: center;\n  font: inherit;\n  font-size: 2.1em;\n  font-weight: 500;\n  outline: 0;\n  cursor: text;\n  -moz-appearance: textfield;\n  user-select: text;\n  -webkit-user-select: text;\n  font-variant-numeric: tabular-nums;\n}\n.bird-native-number::-webkit-inner-spin-button,\n.bird-native-number::-webkit-outer-spin-button {\n  appearance: none;\n  -webkit-appearance: none;\n  margin: 0;\n}\n.bird-step {\n  position: absolute;\n  border: 0;\n  padding: 0;\n  background: none;\n  color: var(--bird-floor-ink);\n  border-radius: 50%;\n  cursor: pointer;\n  display: grid;\n  place-items: center;\n  touch-action: manipulation;\n  transition: opacity 0.2s;\n}\n.bird-step::after,\n.bird-reveal::after {\n  content: '';\n  position: absolute;\n  inset: min(0px, (100% - var(--bird-least-touch, 0px)) / 2) min(0px, (100% - var(--bird-least-touch, 0px)) / 2);\n}\n.bird-step svg {\n  transition: transform 0.14s cubic-bezier(0.23, 1, 0.32, 1);\n}\n.bird-step:active svg {\n  transform: scale(0.8);\n}\n.bird-step:disabled {\n  opacity: 0.32;\n  cursor: default;\n}\n.bird-step:focus-visible {\n  outline: 3px solid var(--bird-focus);\n  outline-offset: 8px;\n}\n.bird-wire {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  overflow: visible;\n  pointer-events: none;\n}\n.bird-wire path {\n  fill: none;\n  stroke: var(--bird-line);\n  stroke-width: 1.5;\n  stroke-linecap: round;\n}\n.bird-wire .is-played {\n  stroke: var(--bird-accent);\n  stroke-width: 2.6;\n}\n.bird-wire circle {\n  fill: var(--bird-accent);\n}\n.bird-seek {\n  inset: auto;\n  opacity: 0;\n  touch-action: pan-y;\n}\n.bird-ui:has(.bird-seek:focus-visible) .bird-ring {\n  opacity: 0;\n}\n.bird-seek:focus-visible {\n  opacity: 1;\n  outline: 3px solid var(--bird-focus);\n  outline-offset: 2px;\n  border-radius: 16px;\n}\n.bird-seek::-webkit-slider-thumb,\n.bird-seek::-webkit-slider-runnable-track {\n  opacity: 0;\n}\n.bird-seek::-moz-range-thumb,\n.bird-seek::-moz-range-track {\n  opacity: 0;\n}\n.bird-clock {\n  right: 0;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 46px;\n  text-align: right;\n  font-weight: 500;\n  line-height: 1.3;\n}\n.bird-clock small {\n  display: block;\n  font-size: max(0.82em, var(--bird-least-text, 0px));\n  font-weight: 400;\n  color: var(--bird-soft);\n}\n.bird-moss.is-round {\n  inset: auto;\n  transition:\n    left 0.2s,\n    top 0.2s,\n    opacity 0.2s;\n}\n.bird-flock-part {\n  position: absolute;\n  display: block;\n  cursor: pointer;\n  text-align: center;\n}\n.bird-flock-name {\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 8px;\n  pointer-events: none;\n  color: var(--bird-soft);\n  font-size: max(0.94em, var(--bird-least-text, 0px));\n  transition: color 0.3s;\n}\n.bird-flock-name::after {\n  content: '';\n  position: absolute;\n  left: 50%;\n  bottom: -6px;\n  width: 22px;\n  height: 2.5px;\n  margin-left: -11px;\n  border-radius: 2px;\n  background: var(--bird-accent);\n  opacity: 0;\n  transform: scaleX(0.2);\n  transition:\n    opacity 0.2s,\n    transform 0.25s cubic-bezier(0.23, 1, 0.32, 1);\n}\n.is-on .bird-flock-name {\n  color: var(--bird-ink);\n  font-weight: 500;\n}\n.is-on .bird-flock-name::after {\n  opacity: 1;\n  transform: none;\n}\n.bird-flock-part:has(:focus-visible)::before {\n  content: '';\n  position: absolute;\n  left: 50%;\n  top: -6px;\n  width: 80px;\n  height: 80px;\n  margin-left: -40px;\n  border-radius: 50%;\n  border: 2.5px solid var(--bird-focus);\n  box-sizing: border-box;\n}\n.bird-play {\n  position: absolute;\n  display: grid;\n  place-items: center;\n  pointer-events: none;\n  color: var(--bird-floor-ink);\n}\n.bird-hidden {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n  white-space: nowrap;\n}\n@media (prefers-reduced-motion: reduce) {\n  .bird-tray,\n  .bird-pad,\n  .bird-face,\n  .bird-ring {\n    transition-duration: 0.01s;\n  }\n  .bird-native-field:focus ~ .bird-caret {\n    animation: none;\n    opacity: 1;\n  }\n}\n.bird-segment-part:has(:focus-visible) .bird-word > span {\n  outline: 2px solid var(--bird-focus);\n  outline-offset: 1px;\n  border-radius: 10px;\n}\n.bird-none .bird-ui:not(:has(.bird-pad)):has(.bird-native:checked)::after {\n  content: '\\2713';\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  font-size: 1.8em;\n  pointer-events: none;\n}\n.bird-none .bird-pad {\n  background: var(--bird-soft);\n}\n\n.bird-lines {\n  position: absolute;\n  pointer-events: none;\n  opacity: 0;\n  transition:\n    opacity 0.28s ease,\n    transform 0.16s cubic-bezier(0.23, 1, 0.32, 1),\n    filter 0.15s;\n}\n.bird-lines > span {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 100%;\n  height: 100%;\n}\n.bird-piece {\n  position: absolute;\n  max-width: none;\n  opacity: 0;\n  transition: opacity 0.7s ease;\n}\n.bird-piece.is-on {\n  opacity: 1;\n}\n[data-bird-style='clean'] .bird-lines {\n  opacity: 1;\n}\n[data-bird-style='clean'] .bird-tray {\n  opacity: 0;\n}\n[data-bird-swap] .bird-tray {\n  transition-duration: 0.28s;\n}\n.bird-lines .bird-mark {\n  opacity: 0;\n  transition:\n    opacity 0.2s,\n    transform 0.24s cubic-bezier(0.23, 1, 0.32, 1);\n}\n.bird-lines .bird-mark.is-on {\n  opacity: 1;\n}\n.bird-hold-face .bird-lines .bird-mark {\n  transition: none;\n}\n.bird-thumb {\n  transition: transform 0.24s cubic-bezier(0.23, 1, 0.32, 1);\n}\n.bird-lines .bird-press,\n.bird-lines .bird-matte {\n  opacity: 0;\n  transition: opacity 0.09s;\n}\n.is-pressed > .bird-press,\n.bird-ui:has(.bird-native:not(.bird-seek):active) > .bird-lines > .bird-press {\n  opacity: 1;\n}\n.bird-ui:has(.bird-step.is-less:active) > .bird-lines > .bird-press.is-less,\n.bird-ui:has(.bird-step.is-more:active) > .bird-lines > .bird-press.is-more,\n.bird-ui:not(.bird-off):has(.bird-step.is-less:disabled) > .bird-lines > .bird-matte.is-less,\n.bird-ui:not(.bird-off):has(.bird-step.is-more:disabled) > .bird-lines > .bird-matte.is-more {\n  opacity: 1;\n}\n[data-bird-style='clean'] .bird-step:active svg,\n[data-bird-style='clean'] .bird-ui:has(.bird-native:not(.bird-seek):active) > .bird-play svg {\n  transform: translateY(1px) scale(0.92);\n}\n.bird-lines .bird-halo {\n  opacity: 0;\n  transition: opacity 0.15s;\n}\n.bird-halo svg {\n  display: block;\n  overflow: visible;\n}\n.bird-halo * {\n  fill: none;\n  stroke: var(--bird-accent);\n  stroke-width: 1.5;\n}\n@media (hover: hover) {\n  .bird-ui:not(.bird-off, .is-many):hover .bird-halo {\n    opacity: 0.7;\n  }\n}\n.bird-ui:not(.bird-off, .is-many):has(.bird-native:active) .bird-lines {\n  filter: brightness(0.96);\n}\n[data-bird-style='clean'] .bird-pad,\n[data-bird-style='clean'] .bird-moss,\n[data-bird-style='clean'] .bird-word > span::before {\n  opacity: 0 !important;\n}\n.bird-wire .is-shade,\n.bird-wire .is-shine {\n  display: none;\n}\n[data-bird-style='clean'] .bird-wire path {\n  display: inline;\n  stroke-width: 5;\n}\n[data-bird-style='clean'] .bird-wire path:not([class]) {\n  stroke: var(--bird-rail);\n  paint-order: stroke;\n}\n[data-bird-style='clean'] .bird-wire .is-shade {\n  stroke: var(--bird-clay);\n  stroke-width: 6.6;\n  filter: drop-shadow(2px 4px 2.5px var(--bird-drop));\n}\n[data-bird-style='clean'] .bird-wire .is-played {\n  stroke: var(--bird-rail-on);\n}\n[data-bird-style='clean'] .bird-wire .is-shine {\n  stroke: rgba(255, 255, 255, 0.55);\n  stroke-width: 1.2;\n  transform: translate(-0.4px, -1.2px);\n}\n[data-bird-style='clean'] .bird-wire circle {\n  r: 6px;\n  stroke: var(--bird-clay);\n  stroke-width: 1;\n}\n[data-bird-style='clean'] .bird-card-face .bird-face-words {\n  top: -4px;\n  background: none;\n  border-color: transparent;\n  box-shadow: none;\n}\n.bird-style-part {\n  position: absolute;\n  display: block;\n  cursor: pointer;\n}\n.bird-style-part .bird-flock-name {\n  left: 0;\n  right: auto;\n  top: 50%;\n  bottom: auto;\n  width: 54px;\n  text-align: right;\n  transform: translateY(-50%);\n}\n.bird-style-part.is-second .bird-flock-name {\n  left: auto;\n  right: 0;\n  text-align: left;\n}\n.bird-style-part:has(:focus-visible) .bird-flock-name {\n  outline: 2.5px solid var(--bird-focus);\n  outline-offset: 4px;\n  border-radius: 8px;\n}\n@media (prefers-reduced-motion: reduce) {\n  .bird-lines,\n  .bird-piece,\n  .bird-lines .bird-mark,\n  .bird-thumb {\n    transition-duration: 0.01s;\n  }\n}\n.bird-title {\n  display: block;\n  margin: 0 auto;\n}\n.bird-title .bird-native {\n  cursor: default;\n  pointer-events: none;\n}\n.bird-none .bird-title .bird-native {\n  opacity: 1;\n  font-size: clamp(60px, 12vw, 200px);\n  text-align: center;\n}\n.bird-title-light {\n  position: absolute;\n  inset: 0;\n  opacity: 0;\n  filter: blur(7px);\n  transition: opacity 0.6s;\n}\n.bird-title-light path {\n  fill: none;\n  stroke: rgb(var(--bird-floor));\n  stroke-linecap: round;\n  stroke-linejoin: round;\n  vector-effect: non-scaling-stroke;\n}\n[data-bird-theme='crows'] .bird-title-light {\n  opacity: 0.62;\n}\n";

// src/themes.js
var clamp = (v, lo, hi) => v < lo ? lo : v > hi ? hi : v;
var mix = (a, b, t) => a + (b - a) * t;
var SPECIES = [
  { name: "goldfinch", cm: 12, shape: [0.97, 1, 0.14, 0.075], tail: 0.85, wing: 0.95, stand: 0.4, pitch: 0.74, beat: 8.6 },
  { name: "robin", cm: 24, shape: [0.97, 0.92, 0.21, 0.056], tail: 1.05, wing: 1, stand: 0.44, pitch: 0.76, beat: 7 },
  { name: "chickadee", cm: 13, shape: [1.02, 1.12, 0.105, 0.05], tail: 1.05, wing: 0.9, stand: 0.39, pitch: 0.7, beat: 9.2 },
  { name: "bluebird", cm: 18, shape: [0.98, 1, 0.145, 0.05], tail: 0.9, wing: 1, stand: 0.41, pitch: 0.8, beat: 7.6 },
  { name: "wren", cm: 12.5, shape: [0.97, 1, 0.2, 0.036], tail: 0.7, wing: 0.78, stand: 0.39, pitch: 0.5, beat: 9.8, tailUp: 0.85 },
  { name: "house finch", cm: 14, shape: [0.95, 0.98, 0.13, 0.082], tail: 1, wing: 0.95, stand: 0.4, pitch: 0.74, beat: 8 },
  {
    name: "crow",
    cm: 47,
    shape: [0.8, 0.86, 0.33, 0.098],
    tail: 1.16,
    wing: 1.24,
    stand: 0.52,
    pitch: 0.4,
    beat: 4.6,
    long: 1.1,
    flat: 1,
    eye: 0.044
  },
  {
    name: "blue jay",
    cm: 28,
    shape: [0.88, 0.96, 0.2, 0.066],
    tail: 1.34,
    wing: 1.02,
    stand: 0.46,
    pitch: 0.6,
    beat: 6.2,
    long: 1.04,
    crest: 0.95
  },
  { name: "cardinal", cm: 22, shape: [0.94, 0.98, 0.13, 0.105], tail: 1.28, wing: 0.92, stand: 0.42, pitch: 0.74, beat: 7.2, crest: 1 },
  {
    name: "cardinal, female",
    cm: 22,
    shape: [0.94, 0.98, 0.13, 0.105],
    tail: 1.28,
    wing: 0.92,
    stand: 0.42,
    pitch: 0.74,
    beat: 7.2,
    crest: 0.9
  },
  { name: "junco", cm: 15.5, shape: [0.98, 1.02, 0.12, 0.06], tail: 1.05, wing: 0.92, stand: 0.38, pitch: 0.56, beat: 8.4 },
  { name: "snow bunting", cm: 17, shape: [0.99, 0.96, 0.12, 0.066], tail: 0.9, wing: 1.12, stand: 0.36, pitch: 0.46, beat: 7.8 },
  { name: "goldfinch, female", cm: 12, shape: [0.97, 1, 0.14, 0.075], tail: 0.85, wing: 0.95, stand: 0.4, pitch: 0.74, beat: 8.6 }
];
for (const s of SPECIES) {
  Object.assign(s, { long: 1, crest: 0, flat: 0, eye: 0.034, tailUp: 0.06, ...s });
  const front = 0.2 + 0.28 * s.long + 0.165 + s.shape[2], back = 0.64 * s.long - 0.2 + 0.52 * s.tail;
  s.pixels = 38 * Math.pow(s.cm / 14, 0.47) / (front + back);
}
var daylight = {
  key: [1.4, 1.337, 1.232],
  sky: [0.38, 0.43, 0.5],
  bounce: [0.3, 0.27, 0.24],
  shade: [0.2, 0.15, 0.1],
  night: 0,
  stone: [0.6, 0.55, 0.47]
};
var THEMES = {
  songbirds: {
    label: "Songbirds",
    birds: [0, 1, 2, 3, 4, 5, 0, 3],
    one: 1,
    five: [0, 3, 1, 2, 5],
    sample: [3, 0, 1, 2],
    room: 23.5,
    turn: [0, 0.95],
    seed: ["millet", "millet", "sunflower"],
    css: {
      page: "#f7f3ec",
      ink: "#3d3630",
      soft: "#74695f",
      accent: "#2c58a8",
      hair: "rgba(74,58,40,.14)",
      floor: "241,234,221",
      "floor-ink": "#3d3630",
      "floor-soft": "#72675d",
      face: "#fffdf8",
      "face-ink": "#3d3630",
      "face-soft": "#74695f",
      edge: "rgba(92,68,38,.16)",
      drop: "rgba(92,68,38,.13)",
      line: "#7d6248",
      focus: "#2c58a8",
      pad: "rgba(255,253,246,.75)",
      moss: "rgba(176,190,116,.46)",
      danger: "#a2382c"
    },
    light: daylight,
    wood: {
      twigs: [
        [216, 194, 152],
        [201, 174, 128],
        [232, 216, 180],
        [184, 152, 106],
        [222, 203, 166],
        [166, 132, 90],
        [240, 228, 200]
      ],
      gap: [122, 94, 62],
      floor: [241, 234, 221],
      floorEdge: [233, 223, 205],
      shade: [92, 68, 38],
      drop: 0.26,
      inner: 0.3,
      bark: [
        [128, 104, 80],
        [188, 166, 138],
        [232, 219, 198]
      ],
      mark: [84, 62, 44],
      bud: [
        [116, 68, 44],
        [170, 108, 70],
        [214, 160, 112]
      ],
      tip: [
        [96, 112, 58],
        [140, 156, 86],
        [188, 200, 132]
      ],
      twine: [196, 170, 124]
    }
  },
  goldfinches: {
    label: "Goldfinches",
    birds: [0, 0, 0, 12],
    one: 0,
    five: [0, 12, 0, 12, 0],
    sample: [0, 12, 0, 0],
    room: 22,
    turn: [0, 1],
    seed: ["nyjer", "nyjer", "millet"],
    css: {
      page: "#eef0dc",
      ink: "#2f3620",
      soft: "#5e6842",
      accent: "#5c6b12",
      hair: "rgba(66,76,30,.17)",
      floor: "230,234,206",
      "floor-ink": "#2f3620",
      "floor-soft": "#5a643f",
      face: "#fbfcf0",
      "face-ink": "#2f3620",
      "face-soft": "#5e6842",
      edge: "rgba(70,82,32,.18)",
      drop: "rgba(70,82,32,.15)",
      line: "#6b7040",
      focus: "#3f5f9e",
      pad: "rgba(252,255,232,.8)",
      moss: "rgba(150,176,84,.50)",
      danger: "#9c3a22"
    },
    light: { ...daylight, key: [1.43, 1.35, 1.17], bounce: [0.29, 0.29, 0.21], shade: [0.14, 0.16, 0.06], stone: [0.56, 0.56, 0.44] },
    wood: {
      twigs: [
        [176, 176, 108],
        [150, 154, 88],
        [204, 198, 136],
        [128, 130, 72],
        [190, 180, 116],
        [112, 108, 62],
        [220, 216, 164]
      ],
      gap: [82, 84, 44],
      floor: [230, 234, 206],
      floorEdge: [217, 222, 188],
      shade: [70, 78, 32],
      drop: 0.27,
      inner: 0.3,
      bark: [
        [96, 98, 58],
        [150, 150, 96],
        [206, 204, 154]
      ],
      mark: [70, 70, 38],
      bud: [
        [122, 92, 32],
        [188, 150, 52],
        [236, 208, 108]
      ],
      tip: [
        [82, 104, 44],
        [124, 150, 68],
        [178, 200, 116]
      ],
      twine: [176, 168, 104]
    }
  },
  bluejays: {
    label: "Blue jays",
    birds: [7],
    one: 7,
    five: [7, 7, 7, 7, 7],
    sample: [7, 7],
    room: 30,
    turn: [0.45, 1.45],
    seed: ["peanut", "peanut", "corn", "sunflower"],
    css: {
      page: "#dde8f3",
      ink: "#1c2f4a",
      soft: "#475c79",
      accent: "#1f55a4",
      hair: "rgba(28,54,94,.17)",
      floor: "240,244,248",
      "floor-ink": "#1c2f4a",
      "floor-soft": "#4c607c",
      face: "#fbfdff",
      "face-ink": "#1c2f4a",
      "face-soft": "#4c607c",
      edge: "rgba(36,62,102,.18)",
      drop: "rgba(36,62,102,.16)",
      line: "#566a86",
      focus: "#1f55a4",
      pad: "rgba(255,255,255,.8)",
      moss: "rgba(120,166,220,.42)",
      danger: "#a32e36"
    },
    light: {
      ...daylight,
      key: [1.37, 1.35, 1.29],
      sky: [0.38, 0.45, 0.56],
      bounce: [0.29, 0.31, 0.35],
      shade: [0.07, 0.12, 0.22],
      stone: [0.52, 0.55, 0.58]
    },
    wood: {
      twigs: [
        [176, 172, 168],
        [150, 144, 140],
        [206, 203, 198],
        [124, 116, 112],
        [190, 184, 176],
        [104, 96, 94],
        [224, 222, 218]
      ],
      gap: [74, 72, 80],
      floor: [240, 244, 248],
      floorEdge: [225, 232, 241],
      shade: [34, 58, 98],
      drop: 0.27,
      inner: 0.3,
      bark: [
        [96, 90, 90],
        [158, 153, 150],
        [216, 214, 210]
      ],
      mark: [64, 60, 64],
      bud: [
        [92, 66, 60],
        [146, 108, 92],
        [200, 164, 140]
      ],
      tip: [
        [74, 100, 84],
        [118, 146, 118],
        [174, 196, 164]
      ],
      twine: [176, 172, 160]
    }
  },
  cardinals: {
    label: "Cardinals",
    birds: [8, 8, 9],
    one: 8,
    five: [8, 9, 8, 9, 8],
    sample: [8, 9],
    room: 27,
    turn: [0.25, 1.25],
    seed: ["sunflower", "safflower", "sunflower"],
    css: {
      page: "#1f3730",
      ink: "#f3efe2",
      soft: "#b3c4b8",
      accent: "#ffb09c",
      hair: "rgba(214,232,216,.20)",
      floor: "222,220,203",
      "floor-ink": "#26352d",
      "floor-soft": "#4f6055",
      face: "#ece9da",
      "face-ink": "#26352d",
      "face-soft": "#4f6055",
      edge: "rgba(12,28,22,.25)",
      drop: "rgba(4,14,10,.32)",
      line: "#c0a582",
      focus: "#a9d2ff",
      pad: "rgba(255,253,240,.7)",
      moss: "rgba(116,152,112,.50)",
      asleep: ".82",
      danger: "#a01f22"
    },
    light: {
      key: [1.4, 1.3, 1.16],
      sky: [0.38, 0.43, 0.45],
      bounce: [0.26, 0.28, 0.24],
      shade: [0.01, 0.05, 0.035],
      night: 0,
      stone: [0.5, 0.52, 0.46]
    },
    wood: {
      twigs: [
        [176, 142, 106],
        [150, 116, 82],
        [198, 168, 130],
        [126, 94, 66],
        [186, 152, 116],
        [106, 78, 56],
        [212, 186, 150]
      ],
      gap: [44, 38, 28],
      floor: [222, 220, 203],
      floorEdge: [204, 203, 183],
      shade: [6, 20, 15],
      drop: 0.5,
      inner: 0.34,
      bark: [
        [84, 62, 46],
        [146, 114, 86],
        [206, 176, 142]
      ],
      mark: [48, 34, 26],
      bud: [
        [120, 30, 30],
        [186, 52, 46],
        [232, 116, 96]
      ],
      tip: [
        [62, 96, 62],
        [100, 142, 92],
        [158, 194, 142]
      ],
      twine: [206, 186, 146]
    }
  },
  snowbirds: {
    label: "Snowbirds",
    birds: [10, 10, 11],
    one: 10,
    five: [10, 11, 10, 11, 10],
    sample: [10, 11, 10],
    room: 25,
    turn: [0.15, 1.15],
    seed: ["millet", "sunflower", "millet"],
    css: {
      page: "#f3f6f9",
      ink: "#28323f",
      soft: "#566373",
      accent: "#2f6496",
      hair: "rgba(50,70,96,.16)",
      floor: "199,212,226",
      "floor-ink": "#28323f",
      "floor-soft": "#43505f",
      face: "#ffffff",
      "face-ink": "#28323f",
      "face-soft": "#566373",
      edge: "rgba(60,82,110,.18)",
      drop: "rgba(60,82,110,.17)",
      line: "#6b6a72",
      focus: "#2f5fa8",
      pad: "rgba(232,240,250,.62)",
      moss: "rgba(120,154,192,.42)",
      danger: "#a3303a"
    },
    light: {
      key: [1.34, 1.33, 1.32],
      sky: [0.42, 0.47, 0.55],
      bounce: [0.35, 0.37, 0.42],
      shade: [0.09, 0.14, 0.24],
      night: 0,
      stone: [0.54, 0.56, 0.6]
    },
    wood: {
      twigs: [
        [128, 112, 100],
        [106, 92, 84],
        [150, 134, 120],
        [88, 76, 72],
        [138, 122, 110],
        [74, 66, 64],
        [166, 152, 140]
      ],
      gap: [54, 50, 56],
      floor: [199, 212, 226],
      floorEdge: [182, 197, 214],
      shade: [44, 64, 96],
      drop: 0.27,
      inner: 0.34,
      bark: [
        [70, 60, 58],
        [116, 102, 94],
        [168, 154, 144]
      ],
      mark: [44, 38, 40],
      bud: [
        [84, 56, 52],
        [130, 90, 80],
        [184, 148, 134]
      ],
      tip: [
        [84, 56, 52],
        [130, 90, 80],
        [184, 148, 134]
      ],
      twine: [186, 182, 176],
      frost: [255, 255, 255],
      snow: true
    }
  },
  crows: {
    label: "Crows",
    birds: [6],
    one: 6,
    five: [6, 6, 6, 6, 6],
    sample: [6],
    room: 36,
    ring: 25,
    turn: [0.7, 1.62],
    seed: ["corn"],
    css: {
      page: "#1b1e26",
      ink: "#e6e9f1",
      soft: "#a3abbd",
      accent: "#a4beff",
      hair: "rgba(190,204,236,.16)",
      floor: "90,99,125",
      "floor-ink": "#ffffff",
      "floor-soft": "#eef1f8",
      face: "#2a2f3b",
      "face-ink": "#e6e9f1",
      "face-soft": "#a9b1c2",
      edge: "rgba(206,222,250,.15)",
      drop: "rgba(0,0,0,.34)",
      line: "#8b91a5",
      focus: "#a4beff",
      pad: "rgba(170,188,230,.30)",
      moss: "rgba(126,170,186,.34)",
      asleep: ".7",
      danger: "#ffe0d9"
    },
    light: {
      key: [0.775, 0.925, 1.25],
      sky: [0.23, 0.28, 0.42],
      bounce: [0.1, 0.11, 0.15],
      shade: [0, 0, 0.02],
      night: 1,
      stone: [0.3, 0.32, 0.37]
    },
    wood: {
      twigs: [
        [88, 86, 94],
        [74, 73, 82],
        [104, 103, 112],
        [64, 62, 71],
        [96, 97, 108],
        [58, 57, 66],
        [116, 118, 130]
      ],
      gap: [22, 23, 29],
      floor: [90, 99, 125],
      floorEdge: [79, 88, 113],
      shade: [4, 5, 10],
      drop: 0.55,
      inner: 0.42,
      bark: [
        [52, 51, 59],
        [92, 92, 103],
        [142, 147, 164]
      ],
      mark: [30, 30, 37],
      bud: [
        [58, 50, 58],
        [96, 84, 94],
        [150, 144, 160]
      ],
      tip: [
        [58, 50, 58],
        [96, 84, 94],
        [150, 144, 160]
      ],
      twine: [124, 128, 144],
      frost: [206, 222, 250],
      haze: [112, 130, 176]
    }
  }
};
var CLEAN = {
  songbirds: {
    glaze: "#fcf7ed",
    fill: "#f5ecdc",
    pool: "#efd9b6",
    clay: "#a5794c",
    on: "#aec6ec",
    "on-pool": "#6b90d0",
    tile: "#fbf6ea",
    face: "#fbf6ea",
    "danger-on": "#eeb5a6",
    "danger-pool": "#c56a55",
    gloss: 0.8,
    airy: 0.66,
    speck: [112, 76, 44],
    "floor-soft": "#665b50",
    "floor-ink": "#33291f",
    "face-soft": "#6d6258",
    danger: "#8f2c20"
  },
  goldfinches: {
    glaze: "#f3eac8",
    fill: "#f3e8c2",
    pool: "#dbbd68",
    clay: "#8c6d22",
    on: "#b3c584",
    "on-pool": "#839a4e",
    tile: "#fbf5dc",
    face: "#fbf5dc",
    "danger-on": "#eeb394",
    "danger-pool": "#c56f45",
    gloss: 0.9,
    airy: 0.8,
    "floor-soft": "#5c5a30",
    "floor-ink": "#2b2f16",
    "face-soft": "#5f6038",
    danger: "#8a2f17"
  },
  bluejays: {
    glaze: "#ecf4fc",
    fill: "#e6f0fa",
    pool: "#a9c8e6",
    clay: "#3f679f",
    on: "#aacdf2",
    "on-pool": "#73a3de",
    level: "#6fa3e4",
    tile: "#f8fbff",
    face: "#f8fbff",
    "danger-on": "#efb4b8",
    "danger-pool": "#c9626c",
    gloss: 1.1,
    "floor-soft": "#425773",
    "floor-ink": "#14253d",
    "face-soft": "#475c79",
    danger: "#8f2430"
  },
  cardinals: {
    glaze: "#33604f",
    fill: "#294f40",
    pool: "#1e4335",
    clay: "#d99b6c",
    on: "#477c65",
    "on-pool": "#316350",
    level: "#cf8468",
    tile: "#3f715e",
    face: "#30594a",
    "danger-on": "#8a3a35",
    "danger-pool": "#6d2826",
    gloss: 0.8,
    glow: [1, 0.8, 0.58],
    moon: true,
    "floor-ink": "#fbf7ea",
    "floor-soft": "#cfdcd2",
    danger: "#ffc4b4",
    "face-ink": "#f3efe2",
    "face-soft": "#c6d4c9"
  },
  snowbirds: {
    glaze: "#fafcff",
    fill: "#dce7f2",
    pool: "#a3bdd9",
    clay: "#7389a5",
    on: "#abc9ea",
    "on-pool": "#719dd0",
    level: "#7ea8d8",
    tile: "#ffffff",
    face: "#fbfdff",
    "danger-on": "#efbcc2",
    "danger-pool": "#c9707c",
    gloss: 0.55,
    "floor-soft": "#455262",
    "floor-ink": "#1d2733",
    danger: "#8f2430"
  },
  crows: {
    moon: true,
    glaze: "#434b5e",
    fill: "#535e7a",
    pool: "#343c50",
    clay: "#b9c9ea",
    on: "#6176a2",
    "on-pool": "#485b85",
    level: "#94aee6",
    tile: "#5d6a8b",
    face: "#333b4d",
    "danger-on": "#8d4a5a",
    "danger-pool": "#5c2a3a",
    gloss: 0.6,
    glow: [0.72, 0.84, 1],
    "floor-soft": "#e4e9f4"
  }
};
var rgbOf = (hex) => [1, 3, 5].map((i) => Math.pow(parseInt(hex.slice(i, i + 2), 16) / 255, 2.2));
for (const name in THEMES) {
  const t = THEMES[name], c = t.clean = CLEAN[name], lit = t.light.key.map((k, i) => 0.865 * k + t.light.sky[i]), under = (hex) => rgbOf(hex).map((v, i) => v / lit[i]);
  t.flat = { fill: under(c.fill), line: under(c.clay), pool: under(c.pool), glaze: under(c.glaze), glow: c.glow || [1, 1, 1] };
}
var STYLES = ["nest", "clean"];
var styleName = (name) => /clean/i.test(name) ? "clean" : "nest";
var SEED_SIZE = { millet: 2.5, sunflower: 3.7, corn: 3.5, peanut: 4.8, nyjer: 2.9, safflower: 3.4 };
var themeName = (name) => {
  const n = String(name).toLowerCase().replace(/[^a-z]/g, ""), other = { light: "songbirds", dark: "crows" }[n] || n;
  return THEMES[other] ? other : "songbirds";
};

// src/shaders.js
var VIEW_ELEVATION = 38 * Math.PI / 180;
var SIN_VIEW = Math.sin(VIEW_ELEVATION);
var COS_VIEW = Math.cos(VIEW_ELEVATION);
var BIRD_VERTEX = `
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
}`;
var BIRD_FRAGMENT = `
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
}`;
var SHADOW_VERTEX = `
precision highp float;
in vec2 aA; in vec4 i0, i1;      // i0: ground x, ground y, size, blur;  i1: yaw, wing opening, strength, body length
uniform vec4 uView; uniform vec2 uTilt;
out vec2 vP; flat out vec4 vI;
void main() {
  vP = aA * (1.7 + i0.w); vI = vec4(i1.y, i0.w, i1.z, i1.w);
  float s = sin(i1.x), c = cos(i1.x); vec2 q = vec2(vP.x * c + vP.y * s, vP.y * c - vP.x * s) * i0.z;
  float sx = i0.x + q.x - uView.x, sy = i0.y + q.y * uTilt.x - uView.y;
  gl_Position = vec4(sx / uView.z * 2.0 - 1.0, 1.0 - sy / uView.w * 2.0, 0.0, 1.0);
}`;
var SHADOW_FRAGMENT = `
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
}`;
var BIT = { millet: 0, sunflower: 1, corn: 2, peanut: 3, nyjer: 4, safflower: 5, drop: 6, husk: 7 };
var BIT_VERTEX = `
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
}`;
var BIT_FRAGMENT = `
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
}`;
var BATH = { radius: 78, height: 30, inner: 69 };
var bathFloor = (r) => {
  const u = Math.min(r / BATH.inner, 1);
  return 3 + 24 * (u - 0.05 * Math.sin(u * 6 * Math.PI));
};
var BATH_VERTEX = `
precision highp float;
in vec2 aA; uniform vec4 uView, uSpot; uniform vec2 uTilt; out vec2 vP;   // uSpot: center of the bowl on the page
void main() { vP = vec2(aA.x * 104.0, aA.y * 82.0); vec2 s = uSpot.xy + vP - uView.xy; gl_Position = vec4(s.x / uView.z * 2.0 - 1.0, 1.0 - s.y / uView.w * 2.0, 0.0, 1.0); }`;
var BATH_FRAGMENT = `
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
}`;

// src/flock.js
var MAX_BIRDS = 1600;
var MAX_BITS = 1400;
var MAX_GRAINS = 5e3;
var FLIGHT_KINDS = ["sweep", "swirl", "dive", "scatter", "wave", "split"];
var TAU = Math.PI * 2;
var ease = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
var random = (lo = 0, hi = 1) => lo + Math.random() * (hi - lo);
var follow = (value, target, rate, dt) => value + (target - value) * (1 - Math.exp(-rate * dt));
var wrapAngle = (a) => a - TAU * Math.round(a / TAU);
function reach(b, key, target, speed, dt) {
  const v = key + "Speed", x = b[key] - target;
  let rate = b[v] || 0;
  if (x === 0 && rate === 0) return;
  const j = (rate + speed * x) * dt, decay = Math.exp(-speed * dt);
  rate = (rate - speed * j) * decay;
  let left = (x + j) * decay;
  if (Math.abs(left) < 12e-4 && Math.abs(rate) < 0.01) left = rate = 0;
  b[key] = target + left;
  b[v] = rate;
  b.moving = true;
}
var chase = (value, target, rate, dt) => {
  const v = follow(value, target, rate, dt);
  return Math.abs(v - target) < 15e-4 ? target : v;
};
var Bird = class {
  constructor(species) {
    const s = SPECIES[species];
    Object.assign(this, {
      species,
      info: s,
      seed: random(0, 100),
      sizeFactor: random(0.95, 1.05),
      scale: 1,
      moving: true,
      turnSide: Math.random() < 0.5 ? -1 : 1,
      x: 0,
      y: 0,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      yaw: 0,
      pitch: s.pitch,
      roll: 0,
      mode: "fly",
      home: null,
      spot: null,
      wait: 0,
      timeLeft: 1,
      flightTime: 1,
      maneuver: null,
      exit: null,
      fold: 0,
      beatPhase: random(0, TAU),
      beatSize: 1,
      flare: 0,
      legs: 1,
      tail: 0.3,
      tailPitch: 0,
      headYaw: 0,
      headPitch: 0,
      neck: 0,
      puff: 1,
      blink: 0,
      gray: 0,
      doze: 0,
      peek: 0,
      tuck: 0,
      alpha: 1,
      alphaTarget: 1,
      crest: s.crest,
      sink: 0.3,
      gate: null,
      descent: null,
      stretch: 0,
      move: "",
      moveTime: 0,
      moveLength: 1,
      moveSide: 1,
      rest: random(1, 14),
      meal: 0,
      peckTime: 0,
      peckGoal: null,
      lookYaw: random(-0.5, 0.5),
      lookPitch: 0,
      glanceTimer: random(0, 1),
      stance: 0,
      hop: 0,
      spotSpeed: 0,
      lastSpotHeight: 0,
      flutter: 0,
      glide: 0,
      age: 0,
      walk: 0
    });
    this.scale = s.pixels * this.sizeFactor;
  }
};
var Flock = class {
  constructor() {
    this.birds = [];
    this.bits = [];
    this.heaps = [];
    this.time = 0;
    this.bag = [];
    this.lastKind = "";
    this.theme = THEMES.songbirds;
    this.reduced = false;
    this.pace = 1;
    this.breath = true;
    this.inAir = 0;
    this.changed = true;
    this.pointer = { x: -1e4, y: -1e4, moved: 0 };
    this.view = { left: 0, top: 0, width: 1, height: 1 };
    this.windAngle = random(0, TAU);
  }
  // One wind for the whole page: a slow drift with gusts that travel across it.
  wind(x, z) {
    const t = this.time, a = this.windAngle + 0.6 * Math.sin(t * 0.13) + 0.3 * Math.sin(t * 0.31 + 1.7);
    const gust = 0.5 + 0.5 * Math.sin((x * Math.cos(a) + z * Math.sin(a)) * 4e-3 - t * 1.5) * Math.sin(t * 0.7 + x * 11e-4);
    return [Math.cos(a) * gust, Math.sin(a) * gust * 0.6, gust];
  }
  // A different kind of flight each time, never the same twice in a row.
  chooseKind(previous) {
    const options = FLIGHT_KINDS.filter((k) => k !== previous && k !== this.lastKind);
    return this.lastKind = options[Math.floor(Math.random() * options.length)];
  }
  nextSpecies() {
    if (!this.bag.length) {
      this.bag = [...this.theme.birds];
      for (let i = this.bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]];
      }
    }
    return this.bag.pop();
  }
  // Does this bird belong in this spot under the current theme?
  fits(b, spot) {
    return spot.species != null ? b.species === spot.species : this.theme.birds.includes(b.species);
  }
  // Where a bird belongs right now: on its spot, or beside it while it is shy (see shy.js).
  goal(b) {
    return b.beside || this.spotWorld(b.home, b.spot);
  }
  spotWorld(control, spot) {
    return [control.x + spot.x, spot.h || 0, (control.y + spot.y) / SIN_VIEW];
  }
  /* Give a control a new set of landing spots. Birds already on a spot with the same key stay.
     The others fly to the nearest free one, spare birds leave and missing birds are called in. */
  settle(control, spots, options = {}) {
    const free = new Map(spots.map((s) => [s.key, s])), spare = [];
    for (const b of control.birds) {
      const same = b.spot && free.get(b.spot.key);
      if (same && this.fits(b, same)) {
        b.spot = same;
        free.delete(same.key);
      } else spare.push(b);
    }
    for (let i = spare.length - 1; i >= 0; i--) {
      const b = spare[i];
      if (b.mode !== "perch") continue;
      for (const s of free.values()) {
        if (!this.fits(b, s)) continue;
        const w = this.spotWorld(control, s);
        if (Math.hypot(b.x - w[0], b.y - w[1], b.z - w[2]) < 5) {
          this.soothe(b);
          b.spot = s;
          free.delete(s.key);
          spare.splice(i, 1);
          break;
        }
      }
    }
    if (!free.size && !spare.length) return;
    const kind = options.kind || this.chooseKind(control.lastKind);
    control.lastKind = kind;
    const plan = this.planFlight(kind, control, options);
    const takeNearest = (pool, w, limit, spot) => {
      let best = -1, bestDistance = limit;
      for (let i = 0; i < pool.length; i++) {
        const b = pool[i];
        if (!b || !this.fits(b, spot)) continue;
        const d = Math.hypot(b.x - w[0], b.z - w[2], b.y - w[1]) * random(0.85, 1.25);
        if (d < bestDistance) {
          best = i;
          bestDistance = d;
        }
      }
      return best;
    };
    const waiting = [...free.values()], arrivals = [];
    if (!options.keepOrder)
      for (let i = waiting.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [waiting[i], waiting[j]] = [waiting[j], waiting[i]];
      }
    const roaming = this.birds.filter((b) => !b.home && b.mode === "fly" && b.alpha > 0.5);
    for (const spot of waiting) {
      const w = this.spotWorld(control, spot);
      let i = this.reduced ? -1 : takeNearest(spare, w, 1e9, spot), bird;
      if (i >= 0) {
        bird = spare[i];
        spare.splice(i, 1);
      } else if (!this.reduced && control.visible && !options.instant && (i = takeNearest(roaming, w, 620, spot)) >= 0) {
        bird = roaming[i];
        roaming.splice(i, 1);
        this.adopt(bird, control);
      } else {
        bird = this.callIn(control, spot, plan, options);
        arrivals.push(bird);
      }
      if (!bird) continue;
      this.soothe(bird);
      bird.spot = spot;
      if (bird.mode !== "perch" || !bird.fresh) this.send(bird, plan, options);
      bird.fresh = false;
    }
    for (const b of spare) this.release(b, plan);
  }
  planFlight(kind, control, options) {
    const angle = options.angle ?? random(0, TAU), size = options.reach ?? clamp(Math.max(control.width, 90) * 0.55, 60, 170);
    return {
      kind,
      angle,
      strength: size * random(0.75, 1.45),
      turn: Math.random() < 0.5 ? -1 : 1,
      spin: random(3.5, 6.5),
      climb: random(0.7, 1.5),
      cx: control.x + control.width / 2,
      cz: (control.y + control.height / 2) / SIN_VIEW,
      straggler: 0,
      order: 0,
      exitAngle: options.exitAngle ?? (Math.random() < 0.5 ? Math.PI : 0) + random(-0.5, 0.5),
      enterSide: options.enterSide ?? 0
    };
  }
  adopt(bird, control) {
    bird.home = control;
    control.birds.push(bird);
    bird.exit = null;
  }
  // A new bird comes in from beyond the nearest edge of the screen, or is simply there when nobody can see it.
  callIn(control, spot, plan, options) {
    if (this.birds.length >= MAX_BIRDS) return null;
    const b = new Bird(spot.species ?? this.nextSpecies());
    this.birds.push(b);
    this.adopt(b, control);
    b.gray = spot.gray || 0;
    b.doze = spot.doze || 0;
    const [tx, ty, tz] = this.spotWorld(control, spot);
    if (this.reduced || options.instant || !control.visible || options.onSpot) {
      Object.assign(b, {
        x: tx,
        y: ty,
        z: tz,
        mode: "perch",
        fold: options.onSpot ? 0 : 1,
        legs: 0,
        yaw: spot.yaw || 0,
        fresh: true,
        tuck: spot.tuck || 0
      });
      if (this.reduced) {
        b.alpha = 0;
        b.alphaTarget = 1;
      }
      return b;
    }
    const v = this.view, cx = tx - v.left, side = plan.enterSide || (cx + random(-160, 160) < v.width / 2 ? -1 : 1);
    plan.enterSide = plan.enterSide || side;
    const far = b.scale * 3 + random(0, 150);
    b.x = side < 0 ? v.left - far : v.left + v.width + far;
    b.y = random(50, 210);
    b.z = tz + (random(-120, 120) + Math.sin(plan.angle) * 160) / SIN_VIEW;
    const fromTop = tz * SIN_VIEW - v.top, fromSide = Math.abs(tx - b.x);
    if (!options.grand && fromTop < fromSide * 0.62) {
      b.x = tx + random(-190, 190) + Math.cos(plan.angle) * 160;
      b.y = (fromTop + far) / COS_VIEW * 0.55 + 40;
      b.z = tz - (fromTop + far) * 0.55 / SIN_VIEW;
    }
    b.vx = (tx - b.x) * 1.1;
    b.vy = 0;
    b.vz = (tz - b.z) * 1.1;
    b.yaw = Math.atan2(b.vx, b.vz);
    b.pitch = 0;
    b.fromAfar = true;
    return b;
  }
  /* Point a bird at its spot. A perched bird crouches a moment first, a flying one turns in mid-air.
     The flight has two parts. The bird is steered to a gate above its spot, behind it as seen on the page,
     and from there it brakes and sinks. The descent can only go down, so a landing is always final. */
  send(b, plan, options = {}) {
    if (this.reduced) return;
    const [tx, ty, tz] = this.goal(b), distance = Math.hypot(tx - b.x, ty - b.y, tz - b.z);
    const heavy = clamp((b.scale - 21) / 11, 0, 1), quick = options.quick || 0;
    plan.order++;
    let wait = 0.02 + heavy * 0.09 + random(0, 0.11), T = 0.52 + distance / 1900 + heavy * 0.06 + random(0, 0.14);
    if (b.fromAfar) {
      wait = 0;
      T = (options.grand ? clamp(0.62 + distance / 1500, 0.75, 1.5) : clamp(0.5 + distance / 1900, 0.58, 0.9)) + random(0, 0.14) + heavy * 0.05;
      b.fromAfar = false;
    }
    if (plan.kind === "wave") wait += clamp((b.x - b.home.x) / Math.max(b.home.width, 1), 0, 1) * 0.12;
    if (plan.straggler < 2 && plan.order > 4 && Math.random() < 0.1) {
      plan.straggler++;
      wait += random(0.14, 0.26);
      T += 0.08;
    }
    if (quick) {
      wait *= 0.3;
      T = mix(T, 0.34 + distance / 1700, quick);
    }
    if (options.delay) wait += options.delay(b.spot);
    if (b.mode === "ready") b.wait = Math.min(b.wait, wait);
    else {
      b.wait = b.mode === "perch" ? wait : 0;
      b.mode = b.mode === "perch" ? "ready" : "fly";
    }
    const near = clamp(distance / 90, 0.35, 1), from = tx - b.x;
    b.descent = null;
    b.sink = mix(0.34, 0.27, quick) + heavy * 0.03 + random(0, 0.04);
    b.gate = [
      -Math.sign(from || random(-1, 1)) * random(6, 30) * near,
      random(20, 34) * mix(1, 0.7, quick) * (1 + heavy * 0.2),
      -random(8, 24) * near / SIN_VIEW
    ];
    b.timeLeft = b.flightTime = Math.max(T, b.sink + 0.24);
    const local = clamp(distance / 200, 0.35, 1.6);
    b.maneuver = {
      kind: plan.kind,
      angle: plan.angle,
      strength: plan.strength * local * random(0.75, 1.25) * (quick ? 0.4 : 1),
      turn: plan.turn,
      spin: plan.spin,
      climb: plan.climb * random(0.8, 1.25),
      phase: random(-0.35, 0.35),
      own: random(0, TAU),
      side: Math.random() < 0.5 ? -1 : 1,
      cx: plan.cx,
      cz: plan.cz
    };
  }
  release(b, plan) {
    const c = b.home;
    if (c) {
      const i = c.birds.indexOf(b);
      if (i >= 0) c.birds.splice(i, 1);
    }
    this.soothe(b);
    b.home = null;
    b.spot = null;
    b.descent = null;
    if (this.reduced) {
      b.mode = "fade";
      b.alphaTarget = 0;
      return;
    }
    if (c && !c.visible) {
      b.mode = "gone";
      return;
    }
    const v = this.view, angle = plan.exitAngle + random(-0.3, 0.3), away = Math.cos(angle) >= 0 ? 1 : -1;
    const x = away > 0 ? v.left + v.width + 90 : v.left - 90, run = Math.abs(x - b.x);
    b.exit = [x, random(140, 320), b.z + Math.sin(angle) * run * 0.5 - random(40, 260)];
    const heavy = clamp((b.scale - 21) / 11, 0, 1);
    b.wait = b.mode === "perch" ? 0.01 + heavy * 0.07 + random(0, 0.12) : 0;
    b.mode = b.mode === "perch" ? "ready" : "fly";
    if (plan.straggler < 2 && Math.random() < 0.08 && b.wait) {
      plan.straggler++;
      b.wait += random(0.2, 0.4);
    }
    b.timeLeft = b.flightTime = 0.75 + run / 1250 + random(0, 0.25);
    b.maneuver = {
      kind: plan.kind,
      angle: plan.angle,
      strength: plan.strength * 1.5 * random(0.8, 1.3),
      turn: plan.turn,
      spin: plan.spin,
      climb: plan.climb,
      phase: random(-0.35, 0.35),
      own: random(0, TAU),
      side: Math.random() < 0.5 ? -1 : 1,
      cx: plan.cx,
      cz: plan.cz
    };
  }
  takeOff(b) {
    const m = b.maneuver, up = random(150, 230) * (b.exit ? 1.25 : 1) * clamp(b.flightTime / 0.7, 0.45, 1.1);
    b.mode = "fly";
    b.vy += up;
    let push = 90, a = m.angle + random(-0.3, 0.3);
    if (m.kind === "scatter") {
      a = Math.atan2(b.z - m.cz, b.x - m.cx) + random(-0.5, 0.5);
      push = 250;
    } else if (m.kind === "swirl") {
      a = Math.atan2(b.z - m.cz, b.x - m.cx) + m.turn * 1.4;
      push = 190;
    } else if (m.kind === "dive") {
      b.vy += 130;
      push = 40;
    }
    push *= clamp(b.flightTime / 0.7, 0.3, 1.1);
    b.vx += Math.cos(a) * push;
    b.vz += Math.sin(a) * push;
  }
  // How far to the side of its landing spot a bird aims, shrinking to nothing as it arrives.
  detour(b, left) {
    const m = b.maneuver, s = m.strength * left * left, out = [0, 0, 0];
    if (m.kind === "sweep") {
      out[0] = Math.cos(m.angle) * s * 1.7;
      out[2] = Math.sin(m.angle) * s * 1.7;
      out[1] = s * 0.5;
    } else if (m.kind === "swirl") {
      const a = m.angle + m.phase + m.turn * m.spin * (1 - left);
      out[0] = Math.cos(a) * s * 1.6;
      out[2] = Math.sin(a) * s * 1.8;
      out[1] = s * 0.7;
    } else if (m.kind === "dive") {
      out[1] = s * 2.5 * m.climb;
      out[0] = Math.cos(m.own) * s * 0.35;
    } else if (m.kind === "scatter") {
      out[0] = Math.cos(m.own) * s * 1.9;
      out[2] = Math.sin(m.own) * s * 1.9;
      out[1] = s * (0.4 + 0.6 * m.climb);
    } else if (m.kind === "wave") {
      out[1] = s * (1 + 0.9 * Math.sin(left * 9 + b.x * 0.02));
      out[2] = Math.sin(left * 7 + b.x * 0.015) * s * 0.9;
    } else {
      out[0] = -Math.sin(m.angle) * m.side * s * 1.9;
      out[2] = Math.cos(m.angle) * m.side * s * 1.9;
      out[1] = s * 0.6;
    }
    return out;
  }
  step(dt) {
    this.time += dt;
    const cell = 56, grid = /* @__PURE__ */ new Map(), birds = this.birds;
    this.inAir = 0;
    this.odd = !this.odd;
    this.watchPointer(dt);
    for (const b of birds)
      if (b.mode === "fly") {
        this.inAir++;
        const k = Math.floor(b.x / cell) * 4096 + Math.floor(b.z / cell), l = grid.get(k);
        l ? l.push(b) : grid.set(k, [b]);
      }
    this.busy = false;
    for (let i = 0; i < birds.length; i++) {
      const b = birds[i];
      b.age += dt;
      b.moving = false;
      if (b.mode === "ready") {
        b.wait -= dt;
        if (b.wait <= 0) this.takeOff(b);
      }
      if (b.mode === "fly") {
        this.fly(b, dt, grid, cell, (i & 1) === (this.odd ? 1 : 0));
        b.moving = true;
      } else if (b.mode === "perch" && b.home && !b.home.visible) {
        this.soothe(b);
        const w = this.spotWorld(b.home, b.spot);
        b.x = w[0];
        b.y = w[1];
        b.z = w[2];
        b.meal = 0;
      } else if (b.mode !== "gone") this.perch(b, dt);
      if (b.alpha !== b.alphaTarget) {
        b.alpha = clamp(b.alpha + Math.sign(b.alphaTarget - b.alpha) * dt / 0.22, 0, 1);
        b.moving = true;
      }
      if (b.mode === "fade" && b.alpha <= 0) b.mode = "gone";
      const gray = b.spot ? b.spot.gray || 0 : 0, doze = b.spot ? b.spot.doze || 0 : 0;
      if (b.gray !== gray) {
        b.gray = chase(b.gray, gray, 6, dt);
        b.moving = true;
      }
      if (b.doze !== doze) {
        b.doze = chase(b.doze, doze, 4, dt);
        b.moving = true;
      }
      if (b.moving || b.mode === "gone") {
        this.changed = true;
        if (b.mode === "fly" || b.mode === "ready" || b.mode === "perch" && b.meal > 0 || b.hop || b.spot?.fly) this.busy = true;
      }
    }
    this.stepBits(dt);
    if (birds.some((b) => b.mode === "gone")) this.birds = birds.filter((b) => b.mode !== "gone");
  }
  /* Seeds, water drops and husks. A seed belongs to a control and waits to be eaten; the rest just falls. */
  addSeeds(control, places, kinds = this.theme.seed) {
    if (this.reduced) return;
    for (const [x, y, h = 0] of places) {
      const kind = kinds[Math.floor(Math.random() * kinds.length)];
      if (this.bits.length < MAX_BITS)
        this.bits.push({
          control,
          x,
          z: y / SIN_VIEW,
          y: h,
          ground: h,
          size: SEED_SIZE[kind] * random(0.9, 1.12),
          kind: BIT[kind],
          angle: random(0, TAU),
          alpha: 1,
          stretch: 1,
          drop: random(8, 24),
          age: 0,
          seed: true
        });
    }
    this.changed = true;
  }
  clearSeeds(control) {
    for (const s of this.bits) if (s.control === control && s.seed) s.gone = true;
  }
  splash(x, y, z, count, power) {
    if (this.reduced) return;
    for (let i = 0; i < count && this.bits.length < MAX_BITS; i++) {
      const a = random(0, TAU), v = random(0.25, 1) * power;
      this.bits.push({
        x,
        y,
        z,
        vx: Math.cos(a) * v * 0.6,
        vy: v * random(0.8, 1.5),
        vz: Math.sin(a) * v * 0.6,
        size: random(1, 2.2),
        kind: BIT.drop,
        angle: 0,
        alpha: 1,
        stretch: 1,
        age: 0,
        floor: y - 2
      });
    }
  }
  stepBits(dt) {
    const bits = this.bits;
    if (!bits.length) return;
    let gone = false;
    if (bits.some((s) => !s.seed || s.drop > 0 || s.gone)) this.busy = true;
    for (const s of bits) {
      s.age += dt;
      if (s.seed) {
        if (s.drop > 0) {
          s.fall = (s.fall || 60) + 900 * dt;
          s.drop = Math.max(0, s.drop - s.fall * dt);
          this.changed = true;
        }
        if (s.gone) {
          s.alpha -= dt / 0.12;
          this.changed = true;
          if (s.alpha <= 0) s.dead = gone = true;
        } else if (s.age > 1.6 && !s.control.birds.some((b) => b.mode !== "perch" || b.meal > 0) && Math.random() < dt * 9)
          s.gone = true;
        else if (s.age > 9) s.gone = true;
      } else {
        this.changed = true;
        s.vy -= 640 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.z += s.vz * dt;
        const sx = s.vx, sy = s.vz * SIN_VIEW - s.vy * COS_VIEW;
        s.angle = Math.atan2(sy, sx);
        s.stretch = 1 + Math.min(Math.hypot(sx, sy) / 210, 2.2);
        if (s.y < s.floor || s.age > 3) {
          s.dead = gone = true;
          s.onLand?.(s);
        }
      }
    }
    if (gone) this.bits = bits.filter((s) => !s.dead);
  }
  // The last part of a landing: a smooth curve from the gate to the spot that never climbs and never overshoots.
  beginDescent(b, w) {
    const T = b.sink, rel = [b.x - w[0], Math.max(b.y - w[1], 0), b.z - w[2]], v = [b.vx, b.vy, b.vz];
    const start = rel.map(
      (p, i) => i === 1 ? clamp(v[1] * T, -2.6 * p, 0) : p < 0 ? clamp(v[i] * T, 0, -2.6 * p) : clamp(v[i] * T, -2.6 * p, 0)
    );
    b.descent = { rel, start, end: [0, -0.35 * rel[1], 0], T, t: 0 };
  }
  descend(b, dt, w) {
    const d = b.descent;
    d.t = Math.min(d.t + dt, d.T);
    b.timeLeft = d.T - d.t;
    const s = d.t / d.T, h0 = (1 + 2 * s) * (1 - s) * (1 - s), h1 = s * (1 - s) * (1 - s), h2 = s * s * (s - 1), at = (i) => d.rel[i] * h0 + d.start[i] * h1 + d.end[i] * h2;
    const x = w[0] + at(0), y = w[1] + at(1), z = w[2] + at(2), k = 1 / Math.max(dt, 1e-3);
    const vx = (x - b.x) * k, vz = (z - b.z) * k, ax = (vx - b.vx) * k, az = (vz - b.vz) * k;
    b.x = x;
    b.z = z;
    b.y = y;
    b.vx = vx;
    b.vy = 0;
    b.vz = vz;
    return [ax, az];
  }
  fly(b, dt, grid, cell, look) {
    const steps = dt > 0.012 ? 2 : 1, h = dt / steps;
    let ax = 0, ay = 0, az = 0;
    if (look && !b.descent) {
      let px = 0, py = 0, pz = 0, seen = 0;
      const gx = Math.floor(b.x / cell), gz = Math.floor(b.z / cell), room = b.scale * 1.7, i0 = b.x - gx * cell < cell / 2 ? -1 : 0, k0 = b.z - gz * cell < cell / 2 ? -1 : 0;
      for (let i = i0; i < i0 + 2; i++)
        for (let k = k0; k < k0 + 2; k++) {
          const list = grid.get((gx + i) * 4096 + gz + k);
          if (!list) continue;
          for (const o of list) {
            if (o === b) continue;
            const dx = b.x - o.x, dy = b.y - o.y, dz = b.z - o.z, d2 = dx * dx + dy * dy + dz * dz;
            if (d2 > room * room || d2 < 1e-4) continue;
            const d = Math.sqrt(d2), f = (1 - d / room) / d;
            px += dx * f;
            py += dy * f;
            pz += dz * f;
            if (++seen > 7) break;
          }
        }
      b.pushX = px;
      b.pushY = py;
      b.pushZ = pz;
    }
    const sx = b.pushX || 0, sy = b.pushY || 0, sz = b.pushZ || 0;
    const [wx, wz] = this.wind(b.x, b.z), landing = !!b.home && !b.aloft;
    let target, endX = 0, endY = 0, endZ = 0;
    const w = landing ? this.goal(b) : null, g = b.gate;
    if (landing) {
      target = [w[0] + g[0], w[1] + g[1], w[2] + g[2]];
      endX = -g[0] / b.sink;
      endY = -g[1] / b.sink * 0.8;
      endZ = -g[2] / b.sink;
    } else if (!b.aloft) {
      target = b.exit;
      endX = Math.sign(target[0] - b.x) * 620;
      endY = 40;
    }
    if (b.aloft) [ax, az] = this.circle(b, dt);
    else if (b.descent) [ax, az] = this.descend(b, dt, w);
    else
      for (let i = 0; i < steps; i++) {
        b.timeLeft -= h;
        const until = landing ? b.timeLeft - b.sink : b.timeLeft, whole = landing ? b.flightTime - b.sink : b.flightTime;
        const t = Math.max(until, 0.07), left = clamp(until / whole, 0, 1), o = this.detour(b, left), loose = ease(0.05, 0.4, until);
        ax = 6 * (target[0] + o[0] - b.x - b.vx * t) / (t * t) - 2 * (endX - b.vx) / t;
        ay = 6 * (target[1] + o[1] - b.y - b.vy * t) / (t * t) - 2 * (endY - b.vy) / t;
        az = 6 * (target[2] + o[2] - b.z - b.vz * t) / (t * t) - 2 * (endZ - b.vz) / t;
        const a = Math.hypot(ax, ay, az), limit = 5200 + 9e3 * (1 - loose) + Math.max(0, 0.9 - b.flightTime) * 9e3;
        if (a > limit) {
          const f = limit / a;
          ax *= f;
          ay *= f;
          az *= f;
        }
        ax += (sx * 2300 + wx * 520) * loose;
        ay += sy * 2300 * loose;
        az += (sz * 2300 + wz * 520) * loose;
        const floor = landing ? w[1] + g[1] * 0.6 : b.scale * 0.35;
        if (b.y < floor && loose > 0.2) ay += (floor - b.y) * 420 - Math.min(b.vy, 0) * 14;
        b.vx += ax * h;
        b.vy += ay * h;
        b.vz += az * h;
        b.x += b.vx * h;
        b.y += b.vy * h;
        b.z += b.vz * h;
        if (until > 0) continue;
        if (!landing) break;
        const rx = b.x - w[0], ry = b.y - w[1], rz = (b.z - w[2]) * SIN_VIEW;
        if (Math.abs(rx) < 60 && ry > g[1] * 0.4 && ry < g[1] * 2.4 && rz < 3 && rz > -60 && b.vy < 30) {
          this.beginDescent(b, w);
          break;
        }
        b.timeLeft = b.sink;
      }
    if (!landing && !b.aloft) {
      const v = this.view, py = b.z * SIN_VIEW - b.y * COS_VIEW, m = 70;
      if (b.x < v.left - m || b.x > v.left + v.width + m || py < v.top - m || py > v.top + v.height + m) {
        b.mode = "gone";
        return;
      }
      if (b.timeLeft <= 0) {
        b.timeLeft = 0.4;
        b.exit = [b.x + Math.sign(b.vx || 1) * 500, b.y + 40, b.z];
      }
    } else if (landing && b.descent && b.timeLeft <= 0) {
      b.mode = "perch";
      b.descent = null;
      b.vx = b.vy = b.vz = 0;
      b.move = "";
      b.rest = random(1.5, 12);
      b.stance = 0;
      b.lastSpotHeight = b.spot.h || 0;
      b.y = w[1];
      b.headYawSpeed = b.headPitchSpeed = 0;
      b.lookYaw = random(-0.6, 0.6);
      b.lookPitch = 0;
      b.stepX = b.stepZ = 0;
      if (!b.beside) this.beginMeal(b);
    }
    b.stretch = follow(b.stretch, b.descent ? 0.1 : 0, 14, dt);
    const speed = Math.hypot(b.vx, b.vz), arriving = landing ? 1 - ease(0.1, 0.3, b.timeLeft) : 0, heading = speed > 25 ? Math.atan2(b.vx, b.vz) : b.yaw;
    const wantYaw = landing && b.timeLeft < 0.16 ? b.spot.yaw || 0 : heading;
    b.yaw = wrapAngle(b.yaw + wrapAngle(wantYaw - b.yaw) * (1 - Math.exp(-dt * (speed > 200 ? 16 : 11))));
    const sideways = ax * Math.cos(b.yaw) - az * Math.sin(b.yaw);
    b.roll = follow(b.roll, clamp(-sideways / 1500, -1.15, 1.15) * (1 - arriving), 11, dt);
    b.pitch = follow(b.pitch, mix(clamp(Math.atan2(b.vy, speed + 60) * 0.75 + 0.12, -0.95, 0.95), 0.98, arriving), 15, dt);
    b.flare = follow(b.flare, arriving, 22, dt);
    const age = b.flightTime - b.timeLeft, effort = clamp(0.62 + b.vy / 260 + (age < 0.25 ? 0.5 : 0) + arriving * 0.6, 0, 1.15), canGlide = age > 0.3 && b.timeLeft > 0.32 && b.vy < 60;
    b.glide = follow(
      b.glide,
      canGlide && Math.sin(this.time * (b.scale > 28 ? 3.1 : 5.5) + b.seed) > (b.scale > 28 ? 0 : 0.25) ? 1 : 0,
      14,
      dt
    );
    b.beatSize = follow(b.beatSize, mix(0.55 + 0.5 * effort, 0.05, b.glide), 16, dt);
    b.beatPhase += TAU * b.info.beat * (0.78 + 0.45 * effort) * dt;
    const bound = b.scale > 28 ? 0 : b.glide * 0.35;
    b.fold = follow(b.fold, Math.max(bound, 0), 22, dt);
    b.legs = follow(b.legs, landing && b.timeLeft < 0.26 ? -1 : 1, 18, dt);
    b.tail = follow(b.tail, 0.14 + 0.62 * arriving + Math.abs(b.roll) * 0.22 + (age < 0.2 ? 0.3 : 0), 14, dt);
    b.tailPitch = follow(b.tailPitch, -0.1 - 0.5 * arriving, 12, dt);
    b.headYaw = follow(b.headYaw, clamp(-b.roll * 0.35, -0.5, 0.5), 10, dt);
    b.headPitch = follow(b.headPitch, -0.08 - 0.25 * arriving, 10, dt);
    b.neck = follow(b.neck, 0, 12, dt);
    b.puff = follow(b.puff, 0.92, 10, dt);
    b.tuck = follow(b.tuck, 0, 14, dt);
    b.blink = 0;
    b.flutter = 0;
    b.peek = 0;
    b.hop = 0;
    b.crest = follow(b.crest, b.info.crest * mix(0.45, 1, arriving), 8, dt);
  }
  /* A settled bird stands perfectly still. Now and then it makes one slow, separate move, and only a few birds
     of a control move at the same time. Nothing here depends on its own neighbors or on per-frame chance. */
  perch(b, dt) {
    const spot = b.spot || {}, flying = spot.fly ? 1 : 0, still = this.reduced;
    if (b.home && b.spot && b.mode === "perch") this.stay(b, spot, dt);
    const gray = spot.gray || 0, asleep = Math.max(gray, spot.doze || 0), nods = spot.doze && b.seed % 5 < 1.5, tucked = spot.tuck || (spot.doze && !nods ? 1 : 0), drowsy = asleep || tucked;
    const upright = spot.pitch ?? b.info.pitch;
    let pitch = upright, roll = 0, fold = 1, puff = 1.04, tail = 0.07, tailPitch = b.info.tailUp, headYaw = b.lookYaw, headPitch = b.lookPitch, headSpeed = 8.5, stretch = 0, yaw = (spot.yaw || 0) + b.stance, bodyRate = 9;
    const eating = b.meal > 0 && b.mode === "perch" && !drowsy && !still ? this.dine(b, dt) : 0;
    if (eating === 1) {
      const down = b.peckDown;
      pitch = mix(upright * 0.8, spot.pitch ? -0.12 : -0.6, down);
      headPitch = mix(-0.25, spot.pitch ? -1.3 : -1.05, down);
      headYaw = 0;
      headSpeed = 22;
      tailPitch += 0.14 * down;
      bodyRate = 20;
      yaw = b.peckYaw;
    } else if (eating === 2) {
      headPitch = b.swallow - b.mealPause < 0.32 ? 0.38 : b.lookPitch;
      headYaw = b.swallow - b.mealPause < 0.25 ? 0 : b.lookYaw;
      headSpeed = 12;
    } else {
      if (!flying && !still) this.idle(b, dt, drowsy, spot);
      const p = b.move ? clamp(b.moveTime / b.moveLength, 0, 1) : 0, swell = Math.sin(p * Math.PI) ** 2, hold = ease(0, 0.22, p) * (1 - ease(0.78, 1, p));
      if (b.move === "preen") {
        headYaw = mix(headYaw, b.moveSide * 2.2, hold);
        headPitch = mix(headPitch, -0.5 + 0.13 * Math.cos(p * TAU * 3), hold);
        headSpeed = 7.5;
        fold = 1 - 0.06 * hold;
        puff += 0.05 * hold;
      } else if (b.move === "fluff") {
        puff += 0.15 * swell;
        tail += 0.18 * swell;
        fold = 1 - 0.08 * swell;
      } else if (b.move === "stretch") {
        fold = 1 - 0.4 * swell;
        pitch -= 0.22 * swell;
        tail += 0.28 * swell;
      } else if (b.move === "snack") {
        const dip = hold * (0.5 - 0.5 * Math.cos(p * TAU * 3));
        pitch = mix(upright, -0.35, dip);
        headPitch = -0.85 * dip;
        headYaw = 0;
        headSpeed = 14;
        bodyRate = 12;
      } else if (b.move === "flick") tailPitch += 0.26 * swell;
      else if (b.move === "sip") {
        const dip = ease(0.02, 0.2, p) * (1 - ease(0.34, 0.5, p)), back = ease(0.45, 0.62, p) * (1 - ease(0.85, 1, p));
        pitch = upright - (upright + 0.62) * dip + 0.12 * back;
        headPitch = -0.95 * dip + 0.75 * back;
        headYaw = 0;
        headSpeed = 16;
      } else if (b.move === "bathe") {
        const wash = hold * (0.5 + 0.5 * Math.cos(p * TAU * 3 + Math.PI));
        pitch = upright - 0.75 * hold;
        headPitch = -0.5 * wash;
        fold = 1 - 0.5 * hold;
        puff += 0.12 * hold;
        stretch = -0.3 * hold;
        b.beatPhase += TAU * 5.5 * dt;
        roll = 0.1 * hold * Math.sin(p * TAU * 5);
      } else if (b.move === "shake") {
        roll = 0.22 * hold * Math.sin(b.moveTime * 44);
        puff += 0.18 * hold;
        fold = 1 - 0.2 * hold;
        bodyRate = 40;
      }
      const peeking = b.move === "peek" ? hold : 0;
      if (b.peek !== peeking) {
        b.peek = chase(b.peek, peeking, 18, dt);
        b.moving = true;
      }
      if (spot.look) {
        headYaw = clamp(wrapAngle(-yaw) + b.lookYaw * 0.15, -1.6, 1.6);
        headPitch = 0.4;
      }
      if (asleep) {
        const slim = b.info.long > 1;
        headYaw = Math.sin(b.seed * 7) * 0.5;
        headPitch = (slim ? -0.3 : -0.55) + 0.25 * b.peek;
        pitch = slim ? 0.72 : pitch - 0.12;
        headSpeed = 6;
      }
      if (drowsy)
        puff = 1.13 + (b.move === "fluff" ? 0.1 * swell : 0) + (asleep && !still && this.breath ? 0.03 * Math.sin(this.time * (1.5 + b.seed % 1 * 0.3) + b.seed) : 0);
    }
    if (b.tuck !== tucked) {
      b.tuck = chase(b.tuck, tucked, 7, dt);
      b.moving = true;
    }
    if (b.tuck > 0) {
      const side = b.seed % 2 < 1 ? 1 : -1;
      headYaw = mix(headYaw, side * 2.75, b.tuck);
      headPitch = mix(headPitch, -0.35, b.tuck);
      pitch = mix(pitch, spot.pitch ?? 0.35, b.tuck);
    }
    if (b.mode === "ready") {
      pitch -= 0.25;
      stretch = -0.16;
      fold = 0.8;
      puff = 0.96;
      bodyRate = 20;
    }
    const flap = Math.max(b.flutter, flying);
    if (flap > 0.02) {
      b.beatPhase += TAU * b.info.beat * 1.15 * dt;
      b.beatSize = follow(b.beatSize, flying ? 0.95 : 0.8, 10, dt);
      fold = Math.min(fold, 1 - (1 - (1 - flap) ** 2));
      b.moving = true;
    } else if (b.move === "bathe") {
      b.beatSize = 0.55;
      b.moving = true;
    }
    if (flying) pitch = 0.35;
    const go = (key, target, rate) => {
      if (b[key] !== target) {
        const v = b[key];
        b[key] = chase(v, target, rate, dt);
        if (Math.abs(b[key] - v) > 1e-5) b.moving = true;
      }
    };
    go("fold", fold, flying ? 20 : 13);
    go("flare", flying ? 0.35 : 0, 9);
    go("legs", flying ? -0.8 : 0, 20);
    go("stretch", stretch, b.mode === "ready" ? 20 : 11);
    go("tail", tail + 0.4 * flap, 14);
    go("tailPitch", tailPitch, 13);
    go("puff", puff, 14);
    go("neck", Math.max(asleep * (b.info.long > 1 ? 0.45 : 0.8), b.tuck, 0.25), 9);
    go("pitch", pitch, bodyRate);
    go("roll", roll, bodyRate * 1.6);
    go("crest", b.info.crest * (drowsy ? 0.6 : 1), 6);
    const turn = wrapAngle(yaw - b.yaw);
    if (Math.abs(turn) > 2e-3) {
      b.yaw = wrapAngle(b.yaw + turn * (1 - Math.exp(-dt * (eating === 1 ? 14 : 8))));
      b.moving = true;
    } else b.yaw = wrapAngle(yaw);
    reach(b, "headYaw", clamp(headYaw, -2.8, 2.8), headSpeed, dt);
    reach(b, "headPitch", headPitch, headSpeed, dt);
    const shut = asleep > 0.5 || b.tuck > 0.5 || b.blinkTime > 0 && !still ? 1 : 0;
    b.blinkTime = Math.max(0, (b.blinkTime || 0) - dt);
    if (b.blink !== shut) {
      b.blink = shut;
      b.moving = true;
    }
  }
  // Keep the bird on its spot: ride along with a moving control, walk after a spot that shifts, fly if it is far.
  stay(b, spot, dt) {
    const w = this.goal(b), dx = w[0] + (b.stepX || 0) - b.x, dz = w[2] + (b.stepZ || 0) - b.z, d = Math.hypot(dx, dz);
    if (spot.glue) {
      if (d > 0.01 || b.y !== w[1]) {
        b.x += dx;
        b.z += dz;
        b.y = w[1];
        b.moving = true;
      }
    } else if (d > (spot.reach || 30)) return this.send(b, this.planFlight(this.chooseKind(""), b.home, { reach: 40 }), { quick: 1 });
    else if (d > 0.02) {
      const go = Math.min(d, (26 + d * 7) * dt);
      b.x += dx / d * go;
      b.z += dz / d * go;
      b.moving = true;
      if (d > 4) {
        b.walk += go;
        b.hop = Math.abs(Math.sin(b.walk / b.scale * 5.2)) * b.scale * 0.05;
      } else b.hop *= 0.8;
    } else if (b.hop) {
      b.hop = b.hop < 0.05 ? 0 : b.hop * 0.7;
      b.moving = true;
    }
    if (!spot.glue && b.y !== w[1]) {
      b.y = Math.abs(b.y - w[1]) < 0.02 ? w[1] : follow(b.y, w[1], 26, dt);
      b.moving = true;
    }
    const height = spot.h || 0, rise = (height - b.lastSpotHeight) / Math.max(dt, 1e-3);
    b.lastSpotHeight = height;
    b.spotSpeed = Math.abs(rise) + Math.abs(b.spotSpeed) < 0.5 ? 0 : follow(b.spotSpeed, rise, 14, dt);
    const want = spot.fly ? 1 : clamp((Math.abs(b.spotSpeed) - 70) / 120, 0, 0.7);
    b.flutter = want === 0 && b.flutter < 0.01 ? 0 : follow(b.flutter, want, 12, dt);
  }
  /* A meal. Each bird has its own rhythm: a few pecks, head up to swallow and look around, perhaps a small step,
     then a few more pecks. The seed of a control lasts as long as its meal: seeds go one at a time, paced over
     control.meal.length seconds, and a few late birds finish the last ones. */
  beginMeal(b, delay = random(0, 0.12)) {
    const meal = b.home.meal;
    if (!meal || !b.home.feeds || this.reduced) {
      b.meal = 0;
      return;
    }
    meal.start ??= this.time;
    const end = meal.start + meal.length;
    b.late = Math.random() < 0.25;
    b.meal = 1;
    b.mealEnd = Math.max(this.time + Math.min(1.1, meal.length), end + (b.late ? random(0.1, 0.6) : random(-0.28, 0.02) * meal.length));
    b.pecks = Math.floor(random(2, 5));
    b.peckLength = random(0.28, 0.4);
    b.peckTime = -delay;
    b.peckGoal = null;
    b.mealPause = 0;
    b.peckDown = 0;
    b.pecked = false;
  }
  endMeal(b) {
    b.meal = 0;
    b.peckDown = 0;
    b.peckGoal = null;
    b.mealPause = 0;
    b.stepX = b.stepZ = 0;
    b.stance = 0;
    b.rest = random(1.5, 10);
  }
  // Returns 1 while the head is busy with the seed, 2 while the bird looks up.
  dine(b, dt) {
    const c = b.home, meal = c.meal;
    b.moving = true;
    if (!c.feeds) {
      this.endMeal(b);
      return 0;
    }
    if (b.mealPause > 0) {
      b.mealPause -= dt;
      if (b.mealPause > 0) return 2;
      if (this.time > b.mealEnd || !c.feeds) {
        this.endMeal(b);
        return 0;
      }
      b.pecks = Math.floor(random(2, 5));
      b.peckLength = random(0.28, 0.4);
      b.peckTime = 0;
      b.peckGoal = null;
    }
    if (!b.peckGoal) {
      b.peckGoal = this.nextSeed(b);
      if (!b.peckGoal) {
        this.endMeal(b);
        return 0;
      }
      const s = b.peckGoal, dx = c.x + s.x - b.x, dz = c.y / SIN_VIEW + s.z - b.z, base = b.spot.yaw || 0, most = b.spot.pitch ? 0.18 : b.info.long > 1 ? 0.45 : 0.75;
      b.peckYaw = Math.hypot(dx, dz) < 4 ? base + b.stance : base + clamp(wrapAngle(Math.atan2(dx, dz) - base), -most, most);
    }
    b.peckTime += dt;
    const p = b.peckTime / b.peckLength;
    b.peckDown = p < 0 ? 0 : ease(0, 0.38, p) * (1 - ease(0.58, 1, p));
    if (p > 0.45 && !b.pecked) {
      b.pecked = true;
      const s = b.peckGoal, due = meal.total * (this.time - meal.start) / meal.length;
      if (!s.gone && meal.eaten < due) {
        s.gone = true;
        meal.eaten++;
        if (Math.random() < 0.4 && s.kind !== BIT.millet)
          this.bits.push({
            x: c.x + s.x,
            y: s.y + 2,
            z: c.y / SIN_VIEW + s.z,
            vx: random(-40, 40),
            vy: random(50, 110),
            vz: random(-30, 30),
            size: 1.7,
            kind: BIT.husk,
            angle: 0,
            alpha: 1,
            stretch: 1,
            age: 0,
            floor: s.y - 1
          });
      }
    }
    if (p < 1) return 1;
    b.peckTime = 0;
    b.pecked = false;
    b.peckGoal = null;
    b.peckLength = random(0.28, 0.4);
    if (--b.pecks > 0 && this.time < b.mealEnd + 0.3) return 1;
    b.mealPause = random(0.45, 0.95) * Math.min(1, meal.length / 2);
    b.swallow = b.mealPause;
    b.lookYaw = clamp((Math.random() < 0.5 ? -1 : 1) * random(0.25, 0.95), -1, 1);
    b.lookPitch = random(0, 0.15);
    if (Math.random() < 0.5) {
      b.stance = random(-0.28, 0.28);
      if (!b.spot.glue) {
        b.stepX = random(-0.1, 0.1) * b.scale;
        b.stepZ = random(-0.07, 0.07) * b.scale;
      }
    }
    return 2;
  }
  // Any seed within reach, a different one for each peck, preferably one nobody else is after.
  nextSeed(b) {
    if (b.home.seedFor) return b.home.seedFor(b);
    let best = null, least = 1e9;
    const reach2 = b.scale * 1.55;
    for (const s of this.bits) {
      if (!s.seed || s.gone || s.control !== b.home) continue;
      const d = Math.hypot(s.control.x + s.x - b.x, (s.control.y / SIN_VIEW + s.z - b.z) * 0.8);
      if (d > reach2) continue;
      const score = d * random(0.6, 1.4) + (s.wanted && s.wanted !== b && s.wanted.peckGoal === s ? reach2 * 0.5 : 0);
      if (score < least) {
        best = s;
        least = score;
      }
    }
    if (best) best.wanted = b;
    return best;
  }
  start(b, move, length) {
    b.move = move;
    b.moveTime = 0;
    b.moveLength = length;
    b.moveSide = Math.random() < 0.5 ? -1 : 1;
  }
  idle(b, dt, drowsy, spot) {
    if (b.move) {
      b.moving = true;
      b.moveTime += dt;
      if (b.moveTime >= b.moveLength) b.move = "";
    }
    const p = this.pointer;
    if (!drowsy && !spot.look && (b.glanceTimer -= dt) < 0) {
      const mx = p.x - b.x, my = p.y - (b.z * SIN_VIEW - b.y * COS_VIEW), near = mx * mx + my * my;
      b.glanceTimer = random(0.7, 2.2) * this.pace;
      if (near < 170 * 170 && near > 64 && this.time - p.moved < 5) {
        const way = wrapAngle(Math.atan2(mx, my / SIN_VIEW) - b.yaw);
        if (Math.abs(way) < 2) {
          const goal = b.lookYaw + clamp(clamp(way, -1.5, 1.5) - b.lookYaw, -1.2, 1.2), c2 = b.home;
          if (Math.abs(goal - b.lookYaw) > 0.3 && c2 && this.time - (c2.glancedAt || 0) < 0.16) b.glanceTimer = random(0.1, 0.5);
          else if (Math.abs(goal - b.lookYaw) > 0.3) {
            if (c2) c2.glancedAt = this.time;
            b.lookYaw = goal;
            b.lookPitch = 0.08;
            if (b.move === "preen") b.move = "";
            b.watching = true;
          }
        }
      } else if (b.watching) {
        b.watching = false;
        b.lookYaw = random(-0.6, 0.6);
        b.lookPitch = 0;
      }
    }
    if (b.move || (b.rest -= dt) > 0) return;
    if (this.pace > 1 && this.time % 6 > 2.2) return;
    const c = b.home, busy = c ? c.birds.reduce((n, o) => n + (o.move && o.move !== "shake" ? 1 : 0), 0) : 0;
    if (c && busy >= Math.max(1, Math.round(c.birds.length * 0.12))) {
      b.rest = random(0.6, 3);
      return;
    }
    const r = Math.random();
    b.rest = random(7, 22) * this.pace;
    if (Math.random() < 0.5) b.blinkTime = 0.13;
    if (spot.wet) {
      b.rest = random(1.4, 4.5);
      return this.start(b, spot.wet, spot.wet === "sip" ? random(1.3, 1.7) : random(1.2, 1.6));
    }
    if (spot.snack && r < 0.6) {
      b.rest = random(4, 9) * this.pace;
      return this.start(b, "snack", random(1.5, 2));
    }
    if (drowsy)
      return r < 0.35 ? this.start(b, "fluff", random(1.2, 1.7)) : r < 0.75 ? this.start(b, "peek", random(1.4, 2.4)) : b.stance = random(-0.25, 0.25);
    if (r < 0.46) {
      b.lookYaw = clamp(b.lookYaw + (Math.random() < 0.5 ? -1 : 1) * random(0.4, 1.1), -1.1, 1.1);
      b.lookPitch = random(-0.12, 0.2);
    } else if (r < 0.6) b.stance = random(-0.35, 0.35);
    else if (r < 0.76) this.start(b, "preen", random(1.8, 2.8));
    else if (r < 0.88) this.start(b, "fluff", random(1, 1.5));
    else if (r < 0.94) this.start(b, "stretch", random(1.1, 1.5));
    else this.start(b, "flick", 0.7);
  }
};

// src/paint.js
var workshop = ({ THEMES: THEMES2, CLEAN: CLEAN2, SEED_SIZE: SEED_SIZE2 }) => {
  const clamp2 = (v, lo, hi) => v < lo ? lo : v > hi ? hi : v;
  const mix2 = (a, b, t) => a + (b - a) * t;
  const ease2 = (a, b, v) => {
    const t = clamp2((v - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const TAU2 = Math.PI * 2;
  const planned = (name, make2) => (...args) => Object.assign(make2(...args), { plan: [name, args] });
  const roundRect2 = planned("roundRect", (x0, y0, w, h, r) => {
    const f = (x, y) => {
      const dx = Math.abs(x - x0 - w / 2) - w / 2 + r, dy = Math.abs(y - y0 - h / 2) - h / 2 + r;
      return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - r;
    };
    const points = [], steps = Math.max(6, Math.round(r / 2.5));
    for (const [cx, cy, a] of [
      [x0 + w - r, y0 + r, -0.5],
      [x0 + w - r, y0 + h - r, 0],
      [x0 + r, y0 + h - r, 0.5],
      [x0 + r, y0 + r, 1]
    ])
      for (let i = 0; i <= steps; i++) {
        const t = (a + i / steps * 0.5) * Math.PI;
        points.push([cx + Math.cos(t) * r, cy + Math.sin(t) * r]);
      }
    f.loops = [contour(points)];
    f.rect = [x0, y0, w, h, r];
    return f;
  });
  const circle2 = (cx, cy, r) => roundRect2(cx - r, cy - r, 2 * r, 2 * r, r);
  const heart2 = planned("heart", (w, h) => {
    const points = [], n = 88;
    for (let i = 0; i < n; i++) {
      const t = i / n * TAU2, s = Math.sin(t);
      points.push([
        w / 2 + 16 * s * s * s / 33 * w,
        h * 0.42 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 30.5 * h
      ]);
    }
    const f = (x, y) => {
      let best = 1e9, inside = false;
      for (let i = 0, j = n - 1; i < n; j = i++) {
        const [ax, ay] = points[j], [bx, by] = points[i], ex = bx - ax, ey = by - ay, t = clamp2(((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey), 0, 1), dx = x - ax - ex * t, dy = y - ay - ey * t;
        best = Math.min(best, dx * dx + dy * dy);
        if (ay > y !== by > y && x < ex * (y - ay) / ey + ax) inside = !inside;
      }
      return Math.sqrt(best) * (inside ? -1 : 1);
    };
    f.loops = [contour(points)];
    return f;
  });
  function contour(corners) {
    const points = [], step = 1.5;
    let rest = 0;
    for (let i = 0; i < corners.length; i++) {
      const a = corners[i], b = corners[(i + 1) % corners.length], length = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (length < 1e-6) continue;
      let s = rest;
      for (; s < length; s += step) points.push([mix2(a[0], b[0], s / length), mix2(a[1], b[1], s / length)]);
      rest = s - length;
    }
    const n = points.length;
    for (let i = 0; i < n; i++) {
      const a = points[(i + n - 2) % n], b = points[(i + 2) % n], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1;
      points[i][2] = ty / l;
      points[i][3] = -tx / l;
    }
    return {
      points,
      length: n * step,
      at(s, out) {
        const u = (s / step % n + n) % n, i = Math.floor(u), t = u - i, p = points[i], q = points[(i + 1) % n];
        return [mix2(p[0], q[0], t) + mix2(p[2], q[2], t) * out, mix2(p[1], q[1], t) + mix2(p[3], q[3], t) * out, p[2], p[3]];
      }
    };
  }
  const TRAY_PAD2 = 46;
  const rgba = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`, tone = (c, k) => c.map((v) => clamp2(v * k, 0, 255));
  const dice = (seed) => {
    let s = seed >>> 0 || 1;
    return (lo = 0, hi = 1) => {
      s = s + 1831565813 | 0;
      let t = Math.imul(s ^ s >>> 15, 1 | s);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return lo + ((t ^ t >>> 14) >>> 0) / 4294967296 * (hi - lo);
    };
  };
  const trace = (g, points, close) => {
    g.beginPath();
    points.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
    if (close) g.closePath();
  };
  const walk = (loop, out) => loop.points.map((p) => [p[0] + p[2] * out, p[1] + p[3] * out]);
  function shadowOf(g, color, blur, dx, dy, draw) {
    const far = 4e3;
    g.save();
    g.shadowColor = color;
    g.shadowBlur = blur * g.scaling;
    g.shadowOffsetX = (far + dx) * g.scaling;
    g.shadowOffsetY = dy * g.scaling;
    g.translate(-far, 0);
    draw();
    g.restore();
  }
  const outline2 = (shape, grow2, className, more = "") => {
    if (shape.rect) {
      const [x, y, w, h, r] = shape.rect;
      return `<rect class="${className}" x="${x - grow2}" y="${y - grow2}" width="${w + 2 * grow2}" height="${h + 2 * grow2}" rx="${r + grow2}" ${more}/>`;
    }
    const points = shape.loops[0].points, xs = points.map((p) => p[0]), ys = points.map((p) => p[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2, k = 1 + grow2 / (Math.max(...xs) - cx);
    return `<path class="${className}" stroke-linejoin="round" d="M${points.map((p) => (cx + (p[0] - cx) * k).toFixed(1) + "," + (cy + (p[1] - cy) * k).toFixed(1)).join("L")}Z" ${more}/>`;
  };
  const nest2 = (shape, options = {}) => Object.assign(weave(shape, options), {
    clean: { shape, rim: options.rim || 6, ...options.floor === false ? { kind: "rail", haze: true } : {}, ...options.clean }
  });
  const weave = planned(
    "weave",
    (shape, { rim = 6, floor = true, seed = 1 }) => function* (g, wood) {
      const roll = dice(seed * 7919), fill = (out) => {
        g.beginPath();
        for (const l of shape.loops) {
          walk(l, l.inner ? -out : out).forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
          g.closePath();
        }
      };
      const band = (out, width) => {
        g.lineWidth = width;
        for (const l of shape.loops) {
          trace(g, walk(l, l.inner ? -out : out), true);
          g.stroke();
        }
      };
      g.lineCap = g.lineJoin = "round";
      g.strokeStyle = g.fillStyle = "#000";
      const drop = floor ? () => {
        fill(rim - 1);
        g.fill("evenodd");
      } : () => band(rim / 2, rim - 1);
      if (wood.haze && !floor) shadowOf(g, rgba(wood.haze, 0.34), 22, 0, -6, () => band(rim / 2, 14));
      shadowOf(g, rgba(wood.shade, wood.drop * 0.62), 13, 3, 6, drop);
      shadowOf(g, rgba(wood.shade, wood.drop), 3, 0.8, 1.6, drop);
      yield;
      if (floor) {
        let top = 1e9, low = -1e9;
        for (const p of shape.loops[0].points) {
          top = Math.min(top, p[1]);
          low = Math.max(low, p[1]);
        }
        const lining = g.createLinearGradient(0, top, 0, low);
        lining.addColorStop(0, rgba(wood.floorEdge));
        lining.addColorStop(0.55, rgba(wood.floor));
        lining.addColorStop(1, rgba(wood.floor));
        g.save();
        fill(1);
        g.fillStyle = lining;
        g.fill("evenodd");
        g.clip("evenodd");
        shadowOf(g, rgba(wood.shade, wood.inner), 5, 1.4, 2.4, () => band(2, 4));
        shadowOf(g, rgba(wood.shade, wood.inner * 0.7), 1.5, 0.3, 0.7, () => band(2, 4));
        g.restore();
        yield;
      }
      g.strokeStyle = rgba(wood.gap);
      band(rim / 2, rim - 1.6);
      for (const loop of shape.loops) {
        const flip = loop.inner ? -1 : 1, count = Math.round(loop.length * rim / 18);
        for (let n = 0; n < count; n++) {
          if (n % 10 === 9) yield;
          const depth = n / count, w = roll(0.7, 1.3), length = Math.min(roll(20, 58), loop.length * 0.22), start = roll(0, loop.length), color = wood.twigs[Math.floor(roll(0, wood.twigs.length))];
          const side = roll() < 0.5, from = side ? roll(0.02, 0.3) : roll(0.7, 0.98), to = side ? roll(0.62, 0.98) : roll(0.02, 0.38), bow = roll(-0.16, 0.16), parts = Math.max(3, Math.round(length / 5)), line = [];
          for (let i = 0; i <= parts; i++) {
            const t = i / parts, across = clamp2(mix2(from, to, t * t * (3 - 2 * t)) + bow * Math.sin(t * Math.PI), 0.03, 0.97), p = loop.at(start + t * length, flip * (0.5 + across * (rim - 1)));
            p.push(across * 2 - 1);
            line.push(p);
          }
          g.save();
          g.translate(0.35, 0.75);
          trace(g, line);
          g.strokeStyle = rgba(wood.gap, 0.42);
          g.lineWidth = w + 0.5;
          g.stroke();
          g.restore();
          for (let i = 0; i < parts; i++) {
            const a = line[i], b = line[i + 1], q = (a[4] + b[4]) / 2, up = Math.sqrt(1 - q * q * 0.9), light = Math.max(0, (a[2] * q * -0.46 + a[3] * q * -0.62) * flip + up * 0.64), k = (0.5 + 0.66 * light) * mix2(0.8, 1.08, depth);
            g.beginPath();
            g.moveTo(a[0], a[1]);
            g.lineTo(b[0], b[1]);
            g.lineWidth = w * (i === 0 || i === parts - 1 ? 0.8 : 1);
            g.strokeStyle = rgba(tone(color, k));
            g.stroke();
            if (depth > 0.45 && light > 0.62) {
              g.beginPath();
              g.moveTo(a[0] - 0.2, a[1] - 0.28);
              g.lineTo(b[0] - 0.2, b[1] - 0.28);
              g.lineWidth = w * 0.36;
              g.strokeStyle = wood.frost ? rgba(wood.frost, roll() < 0.55 ? roll(0.12, 0.6) : 0) : rgba([255, 250, 234], 0.34);
              g.stroke();
            }
          }
        }
        if (!loop.inner)
          for (let n = 0, ends = Math.round(loop.length / 52); n < ends; n++) {
            const s = (n + roll(0.1, 0.9)) / ends * loop.length, way = roll() < 0.5 ? -1 : 1, a = loop.at(s, rim * 0.6), b = loop.at(s + way * roll(8, 13), rim + roll(0.4, 1.8)), c = wood.twigs[Math.floor(roll(0, wood.twigs.length))];
            g.beginPath();
            g.moveTo(a[0], a[1]);
            g.lineTo(b[0], b[1]);
            g.lineWidth = roll(0.7, 1.05);
            g.strokeStyle = rgba(tone(c, 0.86));
            g.stroke();
          }
        if (wood.snow && !loop.inner)
          for (let s = 0; s < loop.length; s += roll(9, 20)) {
            const n = loop.at(s, 0)[3];
            if (n > 0.1 ? roll() < 0.8 : roll() < 0.12) continue;
            const run = roll(8, 24), line = [];
            for (let i = 0; i <= 5; i++) line.push(loop.at(s + run * i / 5, rim * (0.62 + 0.06 * Math.sin(i * 2))));
            trace(g, line);
            g.lineWidth = roll(1.6, 3.1);
            g.strokeStyle = rgba([206, 220, 238], 0.9);
            g.stroke();
            g.save();
            g.translate(-0.3, -0.55);
            trace(g, line);
            g.lineWidth *= 0.72;
            g.strokeStyle = rgba(wood.frost);
            g.stroke();
            g.restore();
          }
        yield;
      }
    }
  );
  const branch2 = (options) => {
    const {
      from: [x, y],
      to: [u, v]
    } = options, h = (y + v) / 2;
    return Object.assign(limb(options), { clean: options.clean || !options.bare && groove2(x, h, u) });
  };
  const groove2 = (from, y, to) => ({ shape: roundRect2(from, y - 4.5, to - from, 9, 4.5), rim: 3.2, cove: 4.2, deep: 0.65, haze: true });
  const limb = planned(
    "limb",
    ({ from, to, thick = [3.6, 2], bend = 2, twigs = 3, seed = 1, haze = true, buds = true, ties }) => function* (g, wood) {
      const roll = dice(seed * 104729), dx = to[0] - from[0], dy = to[1] - from[1], length = Math.hypot(dx, dy), ux = dx / length, uy = dy / length, phase = roll(0, TAU2), limbs = [], knobs = [];
      const spine = (t) => {
        const wave = bend * (Math.sin(t * length / 74 + phase) * 0.6 + Math.sin(t * length / 31 + phase * 2) * 0.28) * Math.min(1, t * 8, (1 - t) * 8 + 0.4);
        return [from[0] + dx * t - uy * wave, from[1] + dy * t + ux * wave];
      };
      const main = [];
      for (let i = 0, n = Math.max(8, Math.round(length / 4)); i <= n; i++) {
        const t = i / n;
        main.push([...spine(t), mix2(thick[0], thick[1], t) * (1 + 0.07 * Math.sin(t * length / 9 + phase))]);
      }
      limbs.push(main);
      for (let i = 0; i < twigs; i++) {
        const t = clamp2((i + 0.5 + roll(-0.28, 0.28)) / twigs, 0.04, 0.96), p = spine(t), side = i % 2 ? 1 : -1, r = mix2(thick[0], thick[1], t), a = side * roll(0.45, 0.85), reach2 = roll(9, 17) + r * 1.5, twig = [];
        for (let k = 0; k <= 5; k++) {
          const s = k / 5, turn = a * (1 - 0.35 * s), x = ux * Math.cos(turn) - uy * Math.sin(turn), y = uy * Math.cos(turn) + ux * Math.sin(turn);
          twig.push([p[0] + x * reach2 * s, p[1] + y * reach2 * s, mix2(r * 0.5, 0.65, s)]);
        }
        limbs.unshift(twig);
        const e = twig[5], d = twig[4];
        if (buds) knobs.push([e[0], e[1], Math.atan2(e[1] - d[1], e[0] - d[0]), roll(1.5, 2), roll() < 0.6]);
        if (buds && roll() < 0.6) {
          const m = twig[3];
          knobs.push([m[0], m[1], Math.atan2(uy, ux) + a * 1.9, 1.25, false]);
        }
      }
      const end = main[main.length - 1], back = main[main.length - 3];
      if (buds) knobs.push([end[0], end[1], Math.atan2(end[1] - back[1], end[0] - back[0]), thick[1] * 0.95 + 0.4, true]);
      const outline3 = (limb2, shrink, shift) => {
        const left = [], right = [];
        limb2.forEach((p, i) => {
          const a = limb2[Math.max(i - 1, 0)], b = limb2[Math.min(i + 1, limb2.length - 1)], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1, r = p[2] * shrink, sx = p[0] - 0.24 * p[2] * shift, sy = p[1] - 0.46 * p[2] * shift;
          left.push([sx + ty / l * r, sy - tx / l * r]);
          right.push([sx - ty / l * r, sy + tx / l * r]);
        });
        trace(g, [...left, ...right.reverse()], true);
      };
      const all = () => {
        for (const l of limbs) {
          outline3(l, 1, 0);
          g.fill();
        }
      };
      g.lineCap = g.lineJoin = "round";
      g.fillStyle = g.strokeStyle = "#000";
      if (wood.haze && haze) {
        shadowOf(g, rgba(wood.haze, 0.34), 26, 0, -8, () => {
          g.lineWidth = 13;
          trace(g, main);
          g.stroke();
        });
        yield;
      }
      shadowOf(g, rgba(wood.shade, wood.drop * 0.55), 10, 3, 7, all);
      shadowOf(g, rgba(wood.shade, wood.drop * 0.9), 2.5, 0.8, 2, all);
      yield;
      const ramp = (c, k) => k < 0.5 ? c[0].map((v, i) => mix2(v, c[1][i], k * 2)) : c[1].map((v, i) => mix2(v, c[2][i], k * 2 - 1));
      for (const l of limbs)
        for (let i = 0; i < 6; i++) {
          outline3(l, 1 - i / 6 * 0.9, i / 6);
          g.fillStyle = rgba(ramp(wood.bark, i / 5));
          g.fill();
        }
      yield;
      g.save();
      g.beginPath();
      outline3(main, 1, 0);
      g.clip();
      for (let i = 0, n = length / 4; i < n; i++) {
        const t = roll(0, 0.98), across = roll(-0.8, 0.9), a = spine(t), b = spine(Math.min(1, t + roll(5, 15) / length)), r = mix2(thick[0], thick[1], t);
        g.beginPath();
        g.moveTo(a[0] - uy * across * r, a[1] + ux * across * r);
        g.lineTo(b[0] - uy * across * r, b[1] + ux * across * r);
        g.lineWidth = roll(0.35, 0.7);
        g.strokeStyle = roll() < 0.6 ? rgba(wood.mark, roll(0.12, 0.34)) : rgba(wood.bark[2], roll(0.2, 0.5));
        g.stroke();
      }
      for (let s = roll(4, 14); s < length; s += roll(7, 26)) {
        const p = spine(s / length), r = mix2(thick[0], thick[1], s / length), lo = roll(-0.7, 0.1), hi = lo + roll(0.5, 1.1);
        g.beginPath();
        g.moveTo(p[0] - uy * lo * r, p[1] + ux * lo * r);
        g.quadraticCurveTo(
          p[0] + ux * 0.9 - uy * (lo + hi) / 2 * r,
          p[1] + uy * 0.9 + ux * (lo + hi) / 2 * r,
          p[0] - uy * hi * r,
          p[1] + ux * hi * r
        );
        g.lineWidth = roll(0.5, 1.1);
        g.strokeStyle = rgba(wood.mark, roll(0.3, 0.62));
        g.stroke();
      }
      g.restore();
      yield;
      if (wood.snow)
        for (let i = 0; i < main.length - 3; i++) {
          if (roll() < 0.3) continue;
          const line = main.slice(i, i + 3).map((p) => [p[0], p[1] - p[2] * 0.72]);
          trace(g, line);
          g.lineWidth = main[i][2] * roll(0.55, 0.85);
          g.strokeStyle = rgba([206, 220, 238], 0.95);
          g.stroke();
          g.save();
          g.translate(0, -0.6);
          trace(g, line);
          g.lineWidth *= 0.7;
          g.strokeStyle = rgba(wood.frost);
          g.stroke();
          g.restore();
        }
      else if (wood.frost)
        for (const l of limbs)
          for (let i = 0; i < l.length - 1; i++) {
            if (roll() < 0.35) continue;
            const a = l[i], b = l[i + 1];
            g.beginPath();
            g.moveTo(a[0] - 0.3 * a[2], a[1] - a[2] * 0.78);
            g.lineTo(b[0] - 0.3 * b[2], b[1] - b[2] * 0.78);
            g.lineWidth = roll(0.5, 1.05);
            g.strokeStyle = rgba(wood.frost, roll(0.18, 0.62));
            g.stroke();
          }
      for (const [x, y, a, r, green] of knobs)
        for (let i = 0; i < 4; i++) {
          const k = 1 - i / 4 * 0.8;
          g.save();
          g.translate(x - 0.25 * r * i / 4, y - 0.4 * r * i / 4);
          g.rotate(a);
          g.beginPath();
          g.moveTo(-r * 0.7 * k, 0);
          g.bezierCurveTo(-r * 0.5 * k, -r * 1.25 * k, r * 1.1 * k, -r * 0.95 * k, r * 2.1 * k, 0);
          g.bezierCurveTo(r * 1.1 * k, r * 0.95 * k, -r * 0.5 * k, r * 1.25 * k, -r * 0.7 * k, 0);
          g.fillStyle = rgba(ramp(green ? wood.tip : wood.bud, i / 3));
          g.fill();
          g.restore();
        }
      for (const t of ties || []) {
        const p = spine(t), r = mix2(thick[0], thick[1], t);
        for (let i = 0; i < 4; i++) {
          const x = p[0] + (i - 1.5) * 1.35;
          g.beginPath();
          g.moveTo(x + 0.7, p[1] - r - 0.5);
          g.quadraticCurveTo(x - 0.7, p[1], x - 0.3, p[1] + r + 2.6);
          g.lineWidth = 1.5;
          g.strokeStyle = rgba(wood.mark, 0.55);
          g.stroke();
          g.lineWidth = 0.95;
          g.strokeStyle = rgba(tone(wood.twine, 0.88 + 0.08 * i));
          g.stroke();
        }
      }
    }
  );
  const cup2 = (options) => Object.assign(basket(options), { clean: bowl(options) });
  const basket = planned(
    "basket",
    ({ x, y, rx = 21, ry = 11, deep = 15, seed = 1, kinds }) => function* (g, wood) {
      const roll = dice(seed * 6151), at = (a, k, drop = 0) => [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k + drop], pick = () => wood.twigs[Math.floor(roll(0, wood.twigs.length))];
      const body = () => {
        g.beginPath();
        g.ellipse(x, y, rx, ry, 0, Math.PI, TAU2);
        g.bezierCurveTo(x + rx * 0.98, y + deep * 0.75, x + rx * 0.62, y + ry + deep * 0.62, x, y + ry + deep * 0.62);
        g.bezierCurveTo(x - rx * 0.62, y + ry + deep * 0.62, x - rx * 0.98, y + deep * 0.75, x - rx, y);
      };
      const strand = (points, w, c, k) => {
        g.beginPath();
        points.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
        g.lineWidth = w + 0.6;
        g.strokeStyle = rgba(wood.gap, 0.5);
        g.save();
        g.translate(0.3, 0.7);
        g.stroke();
        g.restore();
        g.lineWidth = w;
        g.strokeStyle = rgba(tone(c, k));
        g.stroke();
      };
      g.lineCap = g.lineJoin = "round";
      g.fillStyle = g.strokeStyle = "#000";
      if (wood.haze)
        shadowOf(g, rgba(wood.haze, 0.34), 20, 0, 0, () => {
          body();
          g.fill();
        });
      shadowOf(g, rgba(wood.shade, wood.drop * 0.8), 9, 4, 6, () => {
        body();
        g.fill();
      });
      shadowOf(g, rgba(wood.shade, wood.drop), 3, 1, 2, () => {
        body();
        g.fill();
      });
      yield;
      body();
      g.fillStyle = rgba(wood.gap);
      g.fill();
      g.save();
      g.clip();
      for (let band = 0; band < 6; band++)
        for (let n = 0; n < 9; n++) {
          const t = (band + roll(-0.2, 0.3)) / 5.4, from = Math.PI * (n / 9 + roll(-0.05, 0.02)), to = from + roll(0.5, 0.85), line = [];
          const k = mix2(1, 0.6, t * t);
          for (let i = 0; i <= 6; i++) {
            const a = mix2(from, to, i / 6);
            line.push([
              x + Math.cos(a) * rx * k * 1.02,
              y + Math.sin(a) * ry * mix2(1.05, 0.95, t) + t * deep * 0.62 + (n + band) % 2 * 0.5
            ]);
          }
          strand(line, roll(0.9, 1.5), pick(), (0.62 + 0.42 * Math.max(0, -Math.cos((from + to) / 2) * 0.5 + 0.45)) * mix2(1.05, 0.68, t));
        }
      g.restore();
      yield;
      g.save();
      g.beginPath();
      g.ellipse(x, y, rx - 2, ry - 1.6, 0, 0, TAU2);
      g.fillStyle = rgba(wood.gap.map((v, i) => mix2(v, wood.floor[i], 0.22)));
      g.fill();
      g.clip();
      shadowOf(g, rgba(wood.shade, 0.6), 5, 2, 3, () => {
        g.lineWidth = 5;
        g.beginPath();
        g.ellipse(x, y, rx, ry, 0, 0, TAU2);
        g.stroke();
      });
      const grains = [];
      for (let n = 0; n < 84; n++) {
        const a = roll(0, TAU2), r = Math.sqrt(roll()) * 0.88;
        grains.push([x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r + 1.4 - (1 - r) * 5.5, n]);
      }
      grains.sort((a, b) => a[1] - b[1]);
      for (const [sx, sy, n] of grains)
        paintSeed(g, sx, sy, SEED_SIZE2[kinds[n % kinds.length]] * 0.98, roll(0, TAU2), kinds[n % kinds.length], wood);
      g.restore();
      yield;
      for (let n = 0; n < 34; n++) {
        const from = roll(0, TAU2), to = from + roll(0.5, 1.1), k = roll(0.95, 1.06), line = [];
        for (let i = 0; i <= 7; i++) line.push(at(mix2(from, to, i / 7), k + 0.03 * Math.sin(i)));
        const m = (from + to) / 2;
        strand(line, roll(0.8, 1.4), pick(), 0.74 + 0.36 * clamp2(-Math.cos(m) * 0.45 - Math.sin(m) * 0.55 + 0.4, 0, 1));
        if (wood.frost && roll() < (wood.snow ? 0.75 : 0.45)) {
          g.beginPath();
          line.forEach((p, i) => i ? g.lineTo(p[0] - 0.2, p[1] - 0.7) : g.moveTo(p[0] - 0.2, p[1] - 0.7));
          g.lineWidth = wood.snow ? 1.1 : 0.6;
          g.strokeStyle = rgba(wood.frost, wood.snow ? 0.85 : 0.4);
          g.stroke();
        }
      }
    }
  );
  const SEED_PAINT = {
    millet: [236, 186, 88],
    sunflower: [48, 44, 47],
    corn: [248, 190, 54],
    peanut: [214, 168, 110],
    nyjer: [66, 55, 46],
    safflower: [247, 240, 222]
  };
  function paintSeed(g, x, y, size, angle, kind, wood) {
    const c = SEED_PAINT[kind], dim = wood.haze ? 0.74 : 1, [a, b] = {
      millet: [0.62, 0.52],
      sunflower: [1, 0.5],
      corn: [0.86, 0.66],
      peanut: [1.15, 0.5],
      nyjer: [0.95, 0.3],
      safflower: [0.86, 0.46]
    }[kind];
    g.fillStyle = rgba(wood.shade, 0.45);
    g.beginPath();
    g.ellipse(x + 0.5, y + 0.8, size * a, size * b, angle, 0, TAU2);
    g.fill();
    g.fillStyle = rgba(tone(c, 0.8 * dim));
    g.beginPath();
    g.ellipse(x, y, size * a, size * b, angle, 0, TAU2);
    g.fill();
    g.fillStyle = rgba(tone(c, 1.18 * dim));
    g.beginPath();
    g.ellipse(x - size * 0.14, y - size * 0.18, size * a * 0.58, size * b * 0.5, angle, 0, TAU2);
    g.fill();
    if (kind === "sunflower") {
      g.strokeStyle = rgba([232, 226, 212], 0.8 * dim);
      g.lineWidth = size * 0.16;
      g.beginPath();
      g.moveTo(x - Math.cos(angle) * size * 0.7, y - Math.sin(angle) * size * 0.7);
      g.lineTo(x + Math.cos(angle) * size * 0.7, y + Math.sin(angle) * size * 0.7);
      g.stroke();
    }
  }
  const SECTIONS = {
    dish(d, rim, cove) {
      const c = rim * 0.55, t = Math.max(0, (d - c) / (rim - c)), u = c - d;
      return {
        slope: d > c ? -(0.25 * t + 2.1 * Math.pow(t, 2.4)) : 1.75 * ease2(0, rim * 0.45, u) * Math.pow(1 - ease2(rim * 0.35, c + cove, u), 1.25),
        pool: Math.exp(-(((d + cove * 0.36) / (cove * 0.52)) ** 2)),
        clay: 0.8 * Math.exp(-(((d - c + rim * 0.1) / (rim * 0.115)) ** 2)),
        fill: 1 - ease2(c - rim * 0.42, c - rim * 0.16, d),
        shade: 1 - 0.3 * Math.exp(-(((d + cove * 0.2) / (cove * 0.8)) ** 2))
      };
    },
    button(d, rim) {
      const s = SECTIONS.dish(d, rim, 2), t = clamp2((-1.4 - d) / 7.5, 0, 1);
      if (d < -1.4) s.slope = -1.7 * Math.pow(1 - t, 1.9) * ease2(0, 0.1, t);
      s.pool = 0.9 * Math.exp(-(((d + 1.2) / 1.1) ** 2));
      s.shade = 1 - 0.42 * Math.exp(-(((d + 1.1) / 1.2) ** 2));
      return s;
    },
    tile(d) {
      const t = clamp2(1 + d / 3.6, 0, 1);
      return {
        slope: -(0.15 * t + 2.3 * Math.pow(t, 2.2)) + 0.2 * Math.exp(-(((d + 7) / 2.4) ** 2)),
        pool: 0.35 * Math.exp(-(((d + 8) / 3) ** 2)),
        clay: 0.5 * Math.exp(-(((d + 3.1) / 0.8) ** 2)),
        fill: 1,
        shade: 1
      };
    },
    rail(d, rim) {
      const t = (d - rim / 2) / (rim / 2);
      return {
        slope: -t / Math.sqrt(1.1 - Math.min(t * t, 1)),
        pool: 0,
        clay: 0.75 * Math.exp(-(((t + 0.05) / 0.26) ** 2)),
        fill: 0,
        shade: 1
      };
    }
  };
  const sections = {};
  const section = (kind, rim, cove) => sections[[kind, rim, cove]] ??= (() => {
    const low = -(cove + 9), n = Math.ceil((rim + 2 - low) * 8), out = { low, n };
    for (const k of ["slope", "pool", "clay", "fill", "shade"]) out[k] = new Float32Array(n + 1);
    for (let i = 0; i <= n; i++) {
      const s = SECTIONS[kind](Math.min(low + i / 8, rim), rim, cove);
      for (const k in s) out[k][i] = s[k];
    }
    return out;
  })();
  const hexOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)), blend = (a, b, t) => a.map((v, i) => mix2(v, b[i], t));
  function glazeOf(theme, tint, off) {
    const c = CLEAN2[theme], at = (name) => hexOf(c[name]), page = hexOf(THEMES2[theme].css.page), tile = tint.startsWith("tile");
    let glaze = at(tile ? "tile" : "glaze"), fill = at(
      { level: c.level ? "level" : "on", base: "fill", tile: "tile", face: "face" }[tint] || (/danger/.test(tint) ? "danger-on" : "on")
    ), pool = tint === "level" ? tone(fill, 0.8) : at(
      tint === "face" || tile && tint === "tile" ? "fill" : /danger/.test(tint) ? "danger-pool" : /on$/i.test(tint) ? "on-pool" : "pool"
    ), clay = at("clay");
    if (off) {
      glaze = blend(glaze, page, 0.45);
      fill = blend(fill, page, 0.42);
      pool = blend(fill, pool, 0.22);
      clay = blend(clay, page, 0.62);
    }
    return {
      glaze,
      fill,
      pool,
      clay,
      gloss: off ? 0 : c.gloss ?? 1,
      glow: c.glow || [1, 1, 1],
      speck: c.speck,
      moon: !!c.moon,
      airy: tint === "base" || tint === "face" ? c.airy || 1 : 1
    };
  }
  const LIGHT = [-0.5, -0.56, 0.661], HALF = [-0.2745, -0.3074, 0.9111], LINEAR = Float32Array.from({ length: 256 }, (_, i) => Math.pow(i / 255, 2.2)), SCREEN = Uint8ClampedArray.from({ length: 4097 }, (_, i) => Math.pow(i / 4096, 1 / 2.2) * 255);
  const TIGHT = Float32Array.from({ length: 1025 }, (_, i) => Math.pow(i / 1024, 70)), WIDE = Float32Array.from({ length: 1025 }, (_, i) => Math.pow(i / 1024, 11));
  const boundsOf = (shape) => {
    if (shape.rect) {
      const [x, y, w, h] = shape.rect;
      return [x, y, x + w, y + h];
    }
    const p = shape.loops[0].points, xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  };
  const grow = (g, shape, out) => {
    g.beginPath();
    for (const l of shape.loops) {
      walk(l, l.inner ? -out : out).forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
      g.closePath();
    }
  };
  function* glazed(g, piece, theme, off) {
    off ||= piece.off;
    const b = boundsOf(piece.shape), {
      shape,
      kind = "dish",
      rim = 6,
      cove = clamp2(Math.min(b[2] - b[0], b[3] - b[1]) * 0.17, 5, 9),
      tint = "base",
      only = false,
      deep = 1
    } = piece, wood = THEMES2[theme].wood, c = glazeOf(theme, tint, off), raised = kind === "tile", edge = raised ? 0 : rim, drop = (piece.drop ?? 1) * (off ? 0.5 : 1);
    g.fillStyle = g.strokeStyle = "#000";
    if (!only && drop) {
      const solid = kind === "rail" ? () => {
        g.lineWidth = rim - 1;
        trace(g, walk(shape.loops[0], rim / 2), true);
        g.stroke();
      } : () => {
        grow(g, shape, edge - 0.6);
        g.fill();
      };
      if (wood.haze && piece.haze)
        shadowOf(g, rgba(wood.haze, 0.34), 24, 0, -7, () => {
          g.lineWidth = 14;
          trace(g, walk(shape.loops[0], 2), true);
          g.stroke();
        });
      if (raised) {
        shadowOf(g, rgba(wood.shade, wood.drop * 1.1 * drop), 6, 2.6, 3.4, solid);
        shadowOf(g, rgba(wood.shade, wood.drop * 0.9 * drop), 1.6, 0.6, 0.9, solid);
      } else {
        shadowOf(g, rgba(wood.shade, wood.drop * 0.75 * drop), 16, 5, 8, solid);
        shadowOf(g, rgba(wood.shade, wood.drop * 0.95 * drop), 4, 1.5, 2.2, solid);
      }
      yield;
    }
    const s = g.scaling, X = Math.floor(b[0] - edge - 1), Y = Math.floor(b[1] - edge - 1), W = Math.ceil((b[2] + edge + 1 - X) * s), H = Math.ceil((b[3] + edge + 1 - Y) * s), stride = W + 2, field = new Float32Array(stride * (H + 2));
    if (shape.rect) {
      const [x0, y0, w, h, r] = shape.rect, cx = x0 + w / 2, cy = y0 + h / 2, hx = w / 2 - r, hy = h / 2 - r;
      for (let j = 0, o = 0; j < H + 2; j++) {
        const dy = Math.abs((j - 0.5) / s + Y - cy) - hy;
        for (let i = 0; i < stride; i++, o++) {
          const dx = Math.abs((i - 0.5) / s + X - cx) - hx;
          field[o] = (dx > 0 && dy > 0 ? Math.sqrt(dx * dx + dy * dy) : Math.max(dx, dy)) - r;
        }
      }
    } else {
      for (let j = 0, o = 0; j < H + 2; j++) {
        for (let i = 0; i < stride; i++, o++) field[o] = shape((i - 0.5) / s + X, (j - 0.5) / s + Y);
        if (j % 6 === 5) yield;
      }
      for (let n2 = 0; n2 < 5; n2++) {
        const old = field.slice();
        for (let j = 1; j <= H; j++)
          for (let i = 1, o = j * stride + 1; i <= W; i++, o++)
            if (old[o] < 1) {
              const v = (old[o - 1] + old[o + 1] + old[o - stride] + old[o + stride]) / 4;
              field[o] = mix2(old[o], v, ease2(1, -2, old[o]));
            }
        yield;
      }
    }
    yield;
    const { low, n, slope, pool, clay, fill, shade } = section(kind, rim, cove), crest = rim * 0.55, sheet = newCanvas(W, H);
    const paint = sheet.getContext("2d", inMemory), image = paint.createImageData(W, H), out = image.data, [G, F, P, C] = [c.glaze, c.fill, c.pool, c.clay].map((q) => q.map((v) => LINEAR[Math.round(v)]));
    const sky = off ? 0.62 : 0.5, sun = 1 - sky, flat = sky + sun * LIGHT[2], tight = c.gloss * 0.34, wide = c.gloss * 0.13, flatWide = WIDE[Math.round(HALF[2] * 1024)] * wide, hollow = kind === "dish" ? deep : kind === "button" ? 0.35 : 0;
    const near = rim + cove * 0.3, far = cove * 1.7, jump = (k) => Math.round(-0.75 * k * s) * stride + Math.round(-0.66 * k * s), close = jump(near), wideJump = jump(far), size = field.length, bright = Math.max(...P), hue = P.map((v) => 1 - (c.moon ? 0.12 : 0.34) * v / bright), mid = [W / 2, H / 2], plain = Math.min(low, hollow ? -cove * 1.7 - far - 1 : low), floor = P.map((v, i) => mix2(mix2(G[i], F[i], fill[0]), v, pool[0] * fill[0] * 0.85) * (sky * shade[0] + sun * LIGHT[2]) / flat);
    let steps = 0;
    for (let j = 0, q = 0; j < H; j++) {
      for (let i = 0; i < W; i++, q += 4) {
        const o = (j + 1) * stride + i + 1, d = field[o];
        let alpha = (edge - d) * s + 0.5;
        if (alpha <= 0) continue;
        if (kind === "rail") alpha = Math.min(alpha, d * s + 0.5);
        if (only) alpha = Math.min(alpha, 1 - ease2(-0.8, 0.5, d - crest + rim * 0.4));
        if (alpha <= 0) continue;
        const grain = 1 + ((Math.imul(Math.imul(i + 71, 374761393) ^ Math.imul(j + 29, 668265263), 1274126177) >>> 24) / 255 - 0.5) * (off ? 0.05 : 0.012), sheen = 1 + 0.045 * ((i - mid[0]) / W + 1.2 * (j - mid[1]) / H);
        if (d < plain) {
          const t = sheen * grain * 4096;
          out[q] = SCREEN[Math.min(floor[0] * t, 4096) | 0];
          out[q + 1] = SCREEN[Math.min(floor[1] * t, 4096) | 0];
          out[q + 2] = SCREEN[Math.min(floor[2] * t, 4096) | 0];
          out[q + 3] = 255;
          continue;
        }
        steps++;
        const k = clamp2(Math.round((d - low) * 8), 0, n), lean = slope[k] * (off ? 0.8 : d < crest ? c.airy : 1);
        let nx = 0, ny = 0, nz = 1, side = 1;
        if (lean > 4e-3 || lean < -4e-3) {
          const gx = field[o + 1] - field[o - 1], gy = field[o + stride] - field[o - stride], l = Math.sqrt(gx * gx + gy * gy) || 1;
          nx = -gx / l * lean;
          ny = -gy / l * lean;
          nz = 1 / Math.sqrt(1 + nx * nx + ny * ny);
          nx *= nz;
          ny *= nz;
          if (c.moon && k * 0.125 + low > crest - 3) side = 0.42 + 0.58 * ease2(-0.5, 0.75, -(gx * 0.66 + gy * 0.75) / l);
        }
        let dark = 0;
        if (hollow && d < crest) {
          const a = o + close, e = o + wideJump, fa = a < 0 ? 9 : field[a], fe = e < 0 ? 9 : field[e];
          dark = hollow * c.airy * ease2(crest, crest - 1.6, d) * ((c.moon ? 0.36 : 0.45) * ease2(-cove * 0.6, crest + 0.5, fa) + 0.16 * ease2(-cove * 1.7, crest, fe));
        }
        const sunny = Math.max(nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2], 0) * (1 - dark), half = clamp2(nx * HALF[0] + ny * HALF[1] + nz * HALF[2], 0, 1) * 1024 | 0;
        const light = (sky * shade[k] * (0.72 + 0.28 * nz) * (1 - dark * 0.35) + sun * sunny) / flat * sheen, shine = (TIGHT[half] * tight + WIDE[half] * wide - flatWide) * (1 - dark);
        const f = fill[k], p = pool[k] * f * 0.85, m = only ? 0 : clay[k] * 0.9 * side;
        for (let v = 0; v < 3; v++) {
          let a = G[v] + (F[v] - G[v]) * f;
          a += (P[v] - a) * p;
          a += (C[v] - a) * m;
          out[q + v] = SCREEN[clamp2((a * (light < 1 ? 1 - (1 - light) * hue[v] : light) * grain + shine * c.glow[v]) * 4096, 0, 4096) | 0];
        }
        out[q + 3] = 255 * Math.min(alpha, 1);
      }
      if (steps > 3e3) {
        steps = 0;
        yield;
      }
    }
    paint.putImageData(image, 0, 0);
    g.drawImage(sheet, X, Y, W / s, H / s);
    if (c.speck && !only) {
      const roll = dice(Math.round(W * 31 + H * 17 + b[0]));
      g.save();
      for (let k = Math.round(W * H / s / s / 75); k > 0; k--) {
        const x = Math.round(roll(1, W - 1)), y = Math.round(roll(1, H - 1)), d = field[(y + 1) * stride + x + 1];
        if (d > edge - 1 || kind === "rail" && d < 1) continue;
        const r = roll(0.22, 0.62);
        g.fillStyle = rgba(c.speck, roll(0.12, 0.42) * (off ? 0.6 : 1));
        g.beginPath();
        g.ellipse(X + x / s, Y + y / s, r, r * roll(0.6, 1), roll(0, 3), 0, TAU2);
        g.fill();
      }
      g.restore();
    }
    yield;
  }
  const bowl = planned("bowl", ({ x, y, rx = 21, ry = 11, deep = 15, seed = 1 }) => ({
    box: [x - rx - 3, y - ry - 6, x + rx + 3, y + ry + deep],
    paint: function* (g, theme, off) {
      const c = glazeOf(theme, "tile", off), wood = THEMES2[theme].wood, kinds = THEMES2[theme].seed, roll = dice(seed * 6151), low = y + ry + deep * 0.52, night = THEMES2[theme].light.night;
      const body = () => {
        g.beginPath();
        g.ellipse(x, y, rx, ry, 0, Math.PI, TAU2);
        g.bezierCurveTo(x + rx * 0.96, y + deep * 0.85, x + rx * 0.58, low, x + rx * 0.34, low);
        g.lineTo(x - rx * 0.34, low);
        g.bezierCurveTo(x - rx * 0.58, low, x - rx * 0.96, y + deep * 0.85, x - rx, y);
        g.closePath();
      }, solid = () => {
        body();
        g.fill();
      };
      const tone2 = (a, k) => rgba(k > 1 ? blend(a, [255, 255, 255], k - 1) : tone(a, k));
      g.fillStyle = g.strokeStyle = "#000";
      shadowOf(g, rgba(wood.shade, wood.drop), 10, 5, 6, solid);
      shadowOf(g, rgba(wood.shade, wood.drop * 1.1), 3, 1.4, 2, solid);
      const side = g.createLinearGradient(x - rx, 0, x + rx, 0), wall = c.glaze;
      for (const [t, k] of [
        [0, 0.9],
        [0.16, 1.02],
        [0.3, 1.1],
        [0.52, 0.96],
        [0.82, 0.76],
        [1, 0.7]
      ])
        side.addColorStop(t, tone2(wall, night ? 0.4 + k * 0.6 : k));
      g.fillStyle = side;
      body();
      g.fill();
      g.save();
      body();
      g.clip();
      const down = g.createLinearGradient(0, y + 2, 0, low);
      down.addColorStop(0, rgba(c.pool, 0));
      down.addColorStop(0.7, rgba(c.pool, 0.35));
      down.addColorStop(0.9, rgba(c.pool, 0.85));
      down.addColorStop(0.92, rgba(c.clay, 0.9));
      down.addColorStop(1, rgba(tone(c.clay, 0.7), 0.9));
      g.fillStyle = down;
      g.fillRect(x - rx, y, rx * 2, low - y);
      if (!off) {
        g.globalAlpha = night ? 0.5 : 0.75;
        g.lineCap = "round";
        g.lineWidth = 2.2;
        g.strokeStyle = rgba(
          c.glow.map((v) => v * 255),
          0.75
        );
        g.filter = `blur(${0.8 * g.scaling}px)`;
        g.beginPath();
        g.moveTo(x - rx * 0.66, y + ry * 0.95);
        g.quadraticCurveTo(x - rx * 0.6, y + ry * 1.2, x - rx * 0.44, y + ry * 1.45);
        g.stroke();
        g.filter = "none";
      }
      g.restore();
      yield;
      const inner = glazeOf(theme, "base", off), hole = g.createLinearGradient(x - rx, y - ry, x + rx, y + ry);
      hole.addColorStop(0, tone2(inner.pool, 0.7));
      hole.addColorStop(0.6, tone2(inner.pool, 0.95));
      hole.addColorStop(1, tone2(inner.fill, 1.05));
      g.save();
      g.beginPath();
      g.ellipse(x, y, rx - 1, ry - 0.8, 0, 0, TAU2);
      g.fillStyle = hole;
      g.fill();
      g.clip();
      const grains = [];
      for (let n = 0; n < 84; n++) {
        const a = roll(0, TAU2), r = Math.sqrt(roll()) * 0.84;
        grains.push([x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r + 2 - (1 - r) * 5.5, n]);
      }
      grains.sort((a, b) => a[1] - b[1]);
      for (const [sx, sy, n] of grains)
        paintSeed(g, sx, sy, SEED_SIZE2[kinds[n % kinds.length]] * 0.98, roll(0, TAU2), kinds[n % kinds.length], wood);
      g.lineWidth = 5;
      shadowOf(g, rgba(wood.shade, 0.45), 4, 2, 2.5, () => {
        g.beginPath();
        g.ellipse(x, y, rx + 1, ry + 1, 0, 0, TAU2);
        g.stroke();
      });
      g.restore();
      yield;
      g.lineWidth = 2.6;
      const lip = g.createLinearGradient(x - rx, y - ry, x + rx * 0.7, y + ry);
      lip.addColorStop(0, tone2(wall, 1.12));
      lip.addColorStop(1, tone2(wall, 0.8));
      g.strokeStyle = lip;
      g.beginPath();
      g.ellipse(x, y, rx - 0.6, ry - 0.4, 0, 0, TAU2);
      g.stroke();
      g.lineWidth = 0.95;
      g.strokeStyle = rgba(c.clay, 0.95);
      g.beginPath();
      g.ellipse(x, y, rx - 0.3, ry - 0.2, 0, 0, TAU2);
      g.stroke();
      if (!off) {
        g.lineWidth = 0.9;
        g.lineCap = "round";
        g.strokeStyle = rgba(
          c.glow.map((v) => v * 255),
          0.9
        );
        g.beginPath();
        g.ellipse(x, y, rx - 1.5, ry - 1.3, 0, Math.PI * 0.86, Math.PI * 1.34);
        g.stroke();
      }
      yield;
    }
  }));
  function* drawGlaze(pieces, theme, off, scale) {
    const box = [1e9, 1e9, -1e9, -1e9];
    if (!pieces.length) return { canvas: newCanvas(1, 1), box: [0, 0, 1, 1] };
    for (const p of pieces) {
      const b = p.box || boundsOf(p.shape), pad = (p.kind === "tile" ? 2 : p.rim ?? 6) + (p.only ? 1 : p.haze && THEMES2[theme].wood.haze ? 38 : p.kind === "tile" ? 10 : 24);
      box[0] = Math.min(box[0], b[0] - pad);
      box[1] = Math.min(box[1], b[1] - pad);
      box[2] = Math.max(box[2], b[2] + pad);
      box[3] = Math.max(box[3], b[3] + pad);
    }
    const [x, y] = box.map(Math.floor), w = Math.ceil(box[2]) - x, h = Math.ceil(box[3]) - y, [canvas, g] = sheetOf(x, y, w, h, scale);
    yield;
    for (const p of pieces) {
      g.save();
      yield* p.paint ? p.paint(g, theme, off) : glazed(g, p, theme, off);
      g.restore();
    }
    return { canvas, box: [x, y, w, h] };
  }
  function* drawArt(painters, width, height, theme, scale) {
    const [canvas, g] = sheetOf(-TRAY_PAD2, -TRAY_PAD2, width + TRAY_PAD2 * 2, height + TRAY_PAD2 * 2, scale);
    yield;
    for (const paint of painters) {
      g.save();
      yield* paint(g, THEMES2[theme].wood);
      g.restore();
    }
    return { canvas, box: [-TRAY_PAD2, -TRAY_PAD2, width + TRAY_PAD2 * 2, height + TRAY_PAD2 * 2] };
  }
  const newCanvas = (w, h) => typeof OffscreenCanvas === "undefined" ? Object.assign(document.createElement("canvas"), { width: w, height: h }) : new OffscreenCanvas(w, h), inMemory = { willReadFrequently: true };
  function sheetOf(x, y, w, h, scale) {
    const canvas = newCanvas(Math.round(w * scale), Math.round(h * scale)), g = canvas.getContext("2d", inMemory);
    g.scaling = scale;
    g.scale(scale, scale);
    g.translate(-x, -y);
    return [canvas, g];
  }
  function* paintOrder2({ style, sets, theme, off, width, height, scale }) {
    const pictures = [];
    for (const set of sets)
      pictures.push(style === "nest" ? yield* drawArt(set, width, height, theme, scale) : yield* drawGlaze(set, theme, off, scale));
    return pictures;
  }
  const MAKERS = { roundRect: roundRect2, heart: heart2, weave, limb, basket, bowl };
  const pack2 = (v) => v?.plan ? { made: v.plan[0], from: pack2(v.plan[1]) } : Array.isArray(v) ? v.map(pack2) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, w]) => [k, pack2(w)])) : v;
  const unpack2 = (v) => v?.made ? MAKERS[v.made](...unpack2(v.from)) : Array.isArray(v) ? v.map(unpack2) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, w]) => [k, unpack2(w)])) : v;
  const SONG2 = { rate: 30, bands: 32, low: 55, high: 9e3, sample: 22050 };
  function* listenTo2({ samples }) {
    const N = 1024, count = Math.floor(samples.length / SONG2.sample * SONG2.rate), out = new Uint8Array(count * SONG2.bands), re = new Float32Array(N), im = new Float32Array(N), smooth = new Float32Array(N / 2), width = SONG2.sample / N;
    const taper = Float32Array.from({ length: N }, (_, i) => 0.42 - 0.5 * Math.cos(TAU2 * i / N) + 0.08 * Math.cos(2 * TAU2 * i / N)), cos = Float32Array.from({ length: N / 2 }, (_, i) => Math.cos(TAU2 * i / N)), sin = Float32Array.from({ length: N / 2 }, (_, i) => -Math.sin(TAU2 * i / N));
    const flip = Uint16Array.from({ length: N }, (_, i) => {
      let r = 0;
      for (let b = 1, c = N >> 1; b < N; b <<= 1, c >>= 1) if (i & b) r |= c;
      return r;
    }), edge = (i) => SONG2.low * Math.pow(SONG2.high / SONG2.low, i / SONG2.bands) / width;
    for (let f = 0; f < count; f++) {
      const from = Math.floor(f * SONG2.sample / SONG2.rate) - N / 2;
      for (let i = 0; i < N; i++) {
        const s = samples[from + i] || 0;
        re[flip[i]] = s * taper[i];
        im[flip[i]] = 0;
      }
      for (let size = 2; size <= N; size *= 2)
        for (let half = size / 2, step = N / size, a = 0; a < N; a += size)
          for (let k = 0, t = 0; k < half; k++, t += step) {
            const p = a + k, q = p + half, x = re[q] * cos[t] - im[q] * sin[t], y = re[q] * sin[t] + im[q] * cos[t];
            re[q] = re[p] - x;
            im[q] = im[p] - y;
            re[p] += x;
            im[p] += y;
          }
      for (let i = 0; i < N / 2; i++) smooth[i] = smooth[i] * 0.36 + Math.sqrt(re[i] * re[i] + im[i] * im[i]) / N * 0.64;
      for (let b = 0; b < SONG2.bands; b++) {
        const lo = Math.floor(edge(b)), hi = Math.max(edge(b + 1), lo + 1);
        let sum = 0, k = 0;
        for (let j = lo; j < hi; j++, k++) sum += clamp2((20 * Math.log10(smooth[j] + 1e-9) + 82) / 64, 0, 1);
        out[f * SONG2.bands + b] = 255 * sum / k;
      }
      if (f % 8 === 7) yield;
    }
    return out;
  }
  return { SONG: SONG2, TRAY_PAD: TRAY_PAD2, roundRect: roundRect2, circle: circle2, heart: heart2, outline: outline2, nest: nest2, branch: branch2, groove: groove2, cup: cup2, paintOrder: paintOrder2, listenTo: listenTo2, pack: pack2, unpack: unpack2 };
};
var given = { THEMES, CLEAN, SEED_SIZE };
var { SONG, TRAY_PAD, roundRect, circle, heart, outline, nest, branch, groove, cup, paintOrder, listenTo, pack, unpack } = workshop(given);
var THREAD = () => `'use strict'; const { paintOrder, listenTo, unpack } = (${workshop})(${JSON.stringify(given)});
      onmessage = ({ data: { kind, data } }) => { const work = kind === 'song' ? listenTo(data) : paintOrder(unpack(data)); let step; do step = work.next(); while (!step.done);
        if (kind === 'song') return postMessage(step.value, [step.value.buffer]); const pictures = step.value.map(p => ({ box: p.box, bitmap: p.canvas.transferToImageBitmap() })); postMessage(pictures, pictures.map(p => p.bitmap)); };`;

// src/stage.js
import * as THREE from "three";

// src/geometry.js
function bodyRadius(z) {
  const t = Math.min(1, Math.max(0, (z + 0.6) / 1.08));
  return 0.285 * Math.pow(Math.sin(Math.PI * Math.pow(t, 1.35)), 0.76);
}
var HEAD_CENTER = [0, 0.175, 0.43];
var HEAD_RADIUS = 0.205;
function skinField(x, y, z) {
  const r = bodyRadius(z), radial = Math.hypot(x / 0.98, (y + 0.015) / 1);
  const pastEnd = Math.max(0, z - 0.48, -0.6 - z);
  const body = radial - r + pastEnd * 1.2;
  const hx = x / 0.96, hy = y - HEAD_CENTER[1], hz = (z - HEAD_CENTER[2]) / 1.06;
  const head = Math.hypot(hx, hy, hz) - HEAD_RADIUS;
  const k = 0.13, h = Math.max(k - Math.abs(body - head), 0) / k;
  return Math.min(body, head) - h * h * k * 0.25;
}
var DETAIL = [
  { skin: [18, 13], beak: [3, 4], eye: [4, 6], blade: [3, 1], cover: [2, 1], leg: [3, 3], toe: [1, 3], feathers: 0.62 },
  { skin: [24, 18], beak: [4, 6], eye: [5, 8], blade: [3, 2], cover: [2, 2], leg: [4, 4], toe: [2, 3], feathers: 0.8 },
  { skin: [36, 28], beak: [6, 10], eye: [8, 12], blade: [5, 4], cover: [3, 4], leg: [6, 6], toe: [2, 5], feathers: 1 }
];
function buildBirdGeometry(level) {
  const detail = DETAIL[level];
  const A = [], B = [], C = [], D = [], index = [];
  const vertex = (a, b, c, d) => {
    A.push(...a);
    B.push(...b);
    C.push(...c || [0, 0, 0, 0]);
    D.push(...d || [0, 0, 0, 0]);
    return A.length / 4 - 1;
  };
  const grid = (rows, cols, wrap, make2) => {
    const start = A.length / 4, across = wrap ? cols : cols + 1;
    for (let i = 0; i <= rows; i++) for (let j = 0; j < across; j++) make2(i / rows, j / cols);
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < cols; j++) {
        const a = start + i * across + j, b = start + i * across + (j + 1) % across, c = a + across, d = b + across;
        index.push(a, c, b, b, c, d);
      }
  };
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const smooth = (a, b, v) => {
    const t = clamp01((v - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  const O = [0, 0.05, 0.13];
  grid(...detail.skin, true, (u, v) => {
    const th = Math.PI * u, ph = 2 * Math.PI * v;
    const d = [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), -Math.cos(th)];
    let lo = 0, hi = 1.1;
    for (let s = 1.1; s > 0; s -= 0.02)
      if (skinField(O[0] + d[0] * s, O[1] + d[1] * s, O[2] + d[2] * s) < 0) {
        lo = s;
        hi = s + 0.02;
        break;
      }
    for (let n2 = 0; n2 < 12; n2++) {
      const m = (lo + hi) / 2;
      if (skinField(O[0] + d[0] * m, O[1] + d[1] * m, O[2] + d[2] * m) < 0) lo = m;
      else hi = m;
    }
    const p = [O[0] + d[0] * lo, O[1] + d[1] * lo, O[2] + d[2] * lo], e = 0.012;
    let n = [
      skinField(p[0] + e, p[1], p[2]) - skinField(p[0] - e, p[1], p[2]),
      skinField(p[0], p[1] + e, p[2]) - skinField(p[0], p[1] - e, p[2]),
      skinField(p[0], p[1], p[2] + e) - skinField(p[0], p[1], p[2] - e)
    ];
    const l = Math.hypot(...n) || 1;
    n = n.map((q) => q / l);
    vertex([...p, 0], [...n, smooth(0.13, 0.36, p[2] + p[1] * 0.75)]);
  });
  for (const jaw of [1, -1])
    grid(...detail.beak, false, (u, v) => {
      const a = Math.PI * v, taper = Math.pow(1 - u, 0.8);
      const x = Math.cos(a) * taper, y = jaw * Math.sin(a) * taper;
      const n = [Math.cos(a), jaw * Math.sin(a), 0.45], l = Math.hypot(...n);
      vertex([x, y, u, 1], [n[0] / l, n[1] / l, n[2] / l, 1], [jaw, 0, 0, 0]);
    });
  for (const side of [1, -1])
    grid(...detail.eye, true, (u, v) => {
      const th = Math.PI * u, ph = 2 * Math.PI * v;
      const n = [Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)];
      vertex([...n, 2], [...n, 1], [side, 0, 0, 0]);
    });
  const feather = (part, f) => {
    const [rows, cols] = f.length > 0.3 ? detail.blade : detail.cover;
    grid(
      rows,
      cols,
      false,
      (u, v) => vertex(
        [1 - Math.pow(1 - u, 1.5), v * 2 - 1, 0, part],
        [f.at, f.open, f.fold, f.length],
        [f.width, f.layer, f.side, f.order],
        [f.foldAcross, f.foldAlong, f.bone, f.row]
      )
    );
  };
  const deg = Math.PI / 180, lerp = (a, b, t) => a + (b - a) * t;
  const row = (count, make2) => {
    const n = Math.max(2, Math.round(count * detail.feathers)), wider = Math.pow((count - 1) / (n - 1), 0.85);
    for (let i = 0; i < n; i++) make2(i / (n - 1), (t) => t * (count - 1), wider);
  };
  for (const side of [1, -1]) {
    const add = (f) => feather(3, { foldAcross: 0, foldAlong: 0, order: 0, side, ...f, open: f.open * deg, fold: f.fold * deg });
    row(9, (t, at, wider) => {
      add({
        row: 0,
        bone: 2,
        at: lerp(0.05, 1, t),
        open: lerp(-80, -7, Math.pow(t, 0.9)),
        fold: lerp(-93, -87, t),
        length: 0.42 + 0.23 * Math.sin(Math.min(1, t * 1.12) * Math.PI * 0.62),
        width: 0.052 * wider,
        layer: 4e-3 + 22e-4 * (8 - at(t)),
        order: t,
        foldAcross: lerp(0, 0.03, t)
      });
    });
    row(8, (t, at, wider) => {
      add({
        row: 1,
        bone: 1,
        at: 1 - t,
        open: lerp(-82, -98, t),
        fold: lerp(-91, -94, t),
        length: lerp(0.41, 0.36, t),
        width: 0.058 * wider,
        layer: 0.024 + 22e-4 * at(t),
        order: t,
        foldAcross: lerp(0, -0.075, t),
        foldAlong: lerp(0, -0.02, t)
      });
    });
    row(3, (t, at, wider) => {
      add({
        row: 5,
        bone: 0,
        at: lerp(0.95, 0.35, t),
        open: lerp(-100, -106, t),
        fold: lerp(-93, -97, t),
        length: lerp(0.36, 0.28, t),
        width: 0.066 * wider,
        layer: 0.046 + 4e-3 * at(t),
        order: t,
        foldAcross: lerp(-0.09, -0.13, t),
        foldAlong: lerp(0.08, 0.03, t)
      });
    });
    row(7, (t, at, wider) => {
      add({
        row: 2,
        bone: 2,
        at: lerp(0, 0.95, t),
        open: lerp(-78, -14, t),
        fold: lerp(-92, -88, t),
        length: lerp(0.2, 0.17, t),
        width: 0.044 * wider,
        layer: 0.05 + 15e-4 * (6 - at(t)),
        order: t,
        foldAcross: lerp(0, 0.02, t)
      });
    });
    row(8, (t, at, wider) => {
      add({
        row: 2,
        bone: 1,
        at: 1 - t,
        open: lerp(-80, -98, t),
        fold: lerp(-91, -94, t),
        length: lerp(0.2, 0.21, t),
        width: 0.05 * wider,
        layer: 0.062 + 15e-4 * at(t),
        order: t,
        foldAcross: lerp(0, -0.075, t)
      });
    });
    row(9, (t, at, wider) => {
      add({
        row: 3,
        bone: 1,
        at: 1.12 - 1.2 * t,
        open: lerp(-76, -98, t),
        fold: lerp(-88, -94, t),
        length: 0.125,
        width: 0.044 * wider,
        layer: 0.074 + 12e-4 * at(t),
        order: t,
        foldAcross: lerp(0.01, -0.09, t),
        foldAlong: 0.01
      });
    });
    for (const r of [0, 1])
      row(8, (t, at, wider) => {
        const i = at(t);
        add({
          row: 4,
          bone: r ? 1 : i < 2.5 ? 2 : 1,
          at: r ? 1.06 - 1.15 * t : i < 2.5 ? 0.55 - 0.25 * i : 1.02 - 0.27 * (i - 3),
          open: lerp(-70, -98, t),
          fold: lerp(-84, -94, t),
          length: 0.085,
          width: 0.042 * wider,
          layer: 0.083 + 6e-3 * r,
          order: t,
          foldAcross: lerp(0.01, -0.1, t),
          foldAlong: 0.022 + r * 0.03
        });
      });
    row(5, (t, at, wider) => {
      add({
        row: 6,
        bone: 0,
        at: lerp(0.7, 0, t),
        open: lerp(-98, -104, t),
        fold: lerp(-94, -98, t),
        length: 0.2,
        width: 0.062 * wider,
        layer: 0.09 + 2e-3 * at(t),
        order: t,
        foldAcross: lerp(-0.08, -0.17, t),
        foldAlong: lerp(0.12, 0.05, t)
      });
    });
  }
  row(10, (at, _, wider) => {
    const t = at * 2 - 1;
    feather(4, {
      at: 0,
      open: t,
      fold: 0,
      length: 0.52 - 0.05 * Math.abs(t),
      width: 0.05 * wider,
      layer: 0.012 * (1 - Math.abs(t)),
      side: Math.sign(t),
      order: Math.abs(t),
      foldAcross: 0,
      foldAlong: 0,
      bone: 0,
      row: 7
    });
  });
  for (const side of [1, -1]) {
    grid(...detail.leg, true, (u, v) => vertex([u, v * 2 * Math.PI, 0, 5], [0, 0, 0, 0], [side, 0, 0, 0]));
    for (const toe of [-0.5, 0, 0.5, Math.PI])
      grid(...detail.toe, true, (u, v) => vertex([u, v * 2 * Math.PI, toe, 6], [0, 0, 0, 0], [side, 0, 0, 0]));
  }
  return { A: new Float32Array(A), B: new Float32Array(B), C: new Float32Array(C), D: new Float32Array(D), index: new Uint16Array(index) };
}

// src/stage.js
var coarse = () => matchMedia("(pointer: coarse)").matches;
var Stage = class {
  constructor(flock) {
    this.flock = flock;
    this.margin = 140;
    this.softShadows = true;
    this.light = false;
    this.samples = 4;
    this.baths = [];
    this.ready = false;
    this.lost = false;
    const canvas = this.canvas = document.createElement("canvas");
    canvas.className = "bird-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.documentElement.appendChild(canvas);
    const renderer = this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: "high-performance"
    });
    renderer.setClearColor(0, 0);
    renderer.autoClear = true;
    renderer.info.autoReset = true;
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.debug.onShaderError = (gl, program, vertex, fragment) => console.error("Bird UI shader", gl.getShaderInfoLog(vertex), gl.getShaderInfoLog(fragment));
    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.lost = true;
    });
    canvas.addEventListener("webglcontextrestored", () => {
      this.lost = false;
      flock.changed = true;
    });
    this.camera = new THREE.Camera();
    this.scene = new THREE.Scene();
    const color = () => ({ value: new THREE.Vector3() });
    this.uniforms = {
      uView: { value: new THREE.Vector4(0, 0, 1, 1) },
      uTilt: { value: new THREE.Vector2(SIN_VIEW, COS_VIEW) },
      uNight: { value: 0 },
      uKey: color(),
      uSky: color(),
      uBounce: color(),
      uShade: color(),
      uStone: color(),
      uFill: color(),
      uLine: color(),
      uPool: color(),
      uGlaze: color(),
      uGlow: color(),
      uFlat: { value: 0 }
    };
    this.setLight(flock.theme, 1);
    const blending = {
      transparent: true,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      blendSrcAlpha: THREE.OneFactor,
      blendDstAlpha: THREE.OneMinusSrcAlphaFactor
    };
    this.birdMaterial = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: BIRD_VERTEX,
      fragmentShader: BIRD_FRAGMENT,
      uniforms: this.uniforms,
      side: THREE.DoubleSide,
      ...blending
    });
    const flat = { glslVersion: THREE.GLSL3, side: THREE.DoubleSide, depthWrite: false, ...blending };
    this.shadowMaterial = new THREE.RawShaderMaterial({
      ...flat,
      vertexShader: SHADOW_VERTEX,
      fragmentShader: SHADOW_FRAGMENT,
      uniforms: this.uniforms,
      depthTest: false
    });
    this.bitMaterial = new THREE.RawShaderMaterial({
      ...flat,
      vertexShader: BIT_VERTEX,
      fragmentShader: BIT_FRAGMENT,
      uniforms: this.uniforms
    });
    this.bathMaterial = () => new THREE.RawShaderMaterial({
      ...flat,
      vertexShader: BATH_VERTEX,
      fragmentShader: BATH_FRAGMENT,
      depthWrite: true,
      depthFunc: THREE.AlwaysDepth,
      uniforms: {
        ...this.uniforms,
        uSpot: { value: new THREE.Vector4() },
        uSamples: { value: 4 },
        uWater: { value: new THREE.Vector4() },
        uRings: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, 9, 0)) }
      }
    });
  }
  // The light glides from one theme to the next. Returns true while it is still on its way.
  setLight(theme, step, flat = 0, flatStep = 1) {
    const u = this.uniforms, light = theme.light;
    let left = 0;
    const near = (v, goal) => {
      const d = goal - v;
      left = Math.max(left, Math.abs(d));
      return Math.abs(d) < 2e-3 ? goal : v + d * step;
    };
    for (const [name, goal] of [
      ["uKey", light.key],
      ["uSky", light.sky],
      ["uBounce", light.bounce],
      ["uShade", light.shade],
      ["uStone", light.stone],
      ["uFill", theme.flat.fill],
      ["uLine", theme.flat.line],
      ["uPool", theme.flat.pool],
      ["uGlaze", theme.flat.glaze],
      ["uGlow", theme.flat.glow]
    ]) {
      const v = u[name].value;
      v.set(near(v.x, goal[0]), near(v.y, goal[1]), near(v.z, goal[2]));
    }
    u.uNight.value = near(u.uNight.value, light.night);
    const f = flat - u.uFlat.value;
    left = Math.max(left, Math.abs(f));
    u.uFlat.value = Math.abs(f) < 0.01 ? flat : u.uFlat.value + f * flatStep;
    return left > 0;
  }
  // Small birds use a lighter mesh than large or zoomed-in ones. One step per task, so the page stays responsive.
  async build() {
    const rest = () => new Promise((done) => setTimeout(done));
    this.batches = [];
    for (const level of [0, 1, 2]) {
      await rest();
      if (this.gone) return;
      this.batches.push(this.birdBatch(level));
    }
    this.shadows = this.shadowBatch();
    this.bits = this.bitBatch();
    await rest();
    if (this.gone) return;
    await this.compile();
    this.flock.changed = true;
  }
  birdBatch(level) {
    const source = buildBirdGeometry(level), geometry = new THREE.InstancedBufferGeometry();
    for (const k of "ABCD") geometry.setAttribute("a" + k, new THREE.BufferAttribute(source[k], 4));
    geometry.setIndex(new THREE.BufferAttribute(source.index, 1));
    return this.batch(geometry, 10, this.birdMaterial, 3, level === 2 ? 300 : MAX_BIRDS);
  }
  square() {
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setAttribute("aA", new THREE.BufferAttribute(new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), 2));
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    return geometry;
  }
  shadowBatch() {
    return this.batch(this.square(), 2, this.shadowMaterial, 1, MAX_BIRDS);
  }
  bitBatch() {
    return this.batch(this.square(), 2, this.bitMaterial, 2, MAX_BITS + MAX_GRAINS);
  }
  batch(geometry, slots, material, order, most) {
    const data = new Float32Array(most * slots * 4), buffer = new THREE.InstancedInterleavedBuffer(data, slots * 4, 1);
    buffer.setUsage(THREE.DynamicDrawUsage);
    for (let k = 0; k < slots; k++) geometry.setAttribute("i" + k, new THREE.InterleavedBufferAttribute(buffer, 4, k * 4));
    geometry.instanceCount = 0;
    const mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    this.scene.add(mesh);
    return { data, buffer, geometry, stride: slots * 4, count: 0, mesh, most };
  }
  // The birdbath has a shader of its own, compiled only on pages that use it.
  addBath() {
    const bath = {
      x: 0,
      y: 0,
      level: 3,
      time: 0,
      lively: 0,
      spring: 0,
      shown: false,
      ready: false,
      rings: Array.from({ length: 8 }, () => [0, 0, 9, 0]),
      next: 0
    };
    this.baths.push(bath);
    return bath;
  }
  buildBath(bath) {
    bath.building = true;
    const geometry = this.square();
    geometry.instanceCount = 1;
    const mesh = bath.mesh = new THREE.Mesh(geometry, this.bathMaterial());
    mesh.frustumCulled = false;
    mesh.renderOrder = 0;
    const alone = new THREE.Scene();
    alone.add(mesh);
    const done = () => {
      this.scene.add(mesh);
      bath.ready = true;
      this.flock.changed = true;
    };
    this.renderer.compileAsync ? this.renderer.compileAsync(alone, this.camera).then(done) : done();
  }
  async compile() {
    for (const b of [...this.batches, this.shadows, this.bits]) b.geometry.instanceCount = 1;
    if (this.renderer.compileAsync) await this.renderer.compileAsync(this.scene, this.camera);
    this.ready = true;
  }
  dispose() {
    this.lost = this.gone = true;
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.canvas.remove();
  }
  // The canvas scrolls with the page and is only a little taller than the window.
  measure() {
    this.canvas.style.display = "none";
    const root = document.documentElement;
    this.pageHeight = Math.max(root.scrollHeight, window.innerHeight);
    this.pageWidth = root.clientWidth;
    this.canvas.style.display = "";
    const width = this.pageWidth, height = Math.min(window.innerHeight + this.margin * 2, this.pageHeight), dpr = Math.min(window.devicePixelRatio || 1, coarse() ? 2.5 : Infinity);
    if (width !== this.width || height !== this.height || dpr !== this.dpr) {
      this.width = width;
      this.height = height;
      this.dpr = dpr;
      this.renderer.setPixelRatio(dpr);
      this.renderer.setSize(width, height);
    }
    this.top = -1;
    this.flock.changed = true;
  }
  place() {
    const top = Math.round(clamp(window.scrollY - this.margin, 0, Math.max(0, this.pageHeight - this.height)));
    if (top === this.top) return false;
    this.top = top;
    this.flock.changed = true;
    this.canvas.style.transform = `translate3d(0,${top}px,0)`;
    return true;
  }
  draw() {
    if (!this.ready || this.lost) return;
    const u = this.uniforms, shadow = this.shadows, { scale } = this.flock.view, viewTop = this.top / scale, width = this.width / scale, height = this.height / scale;
    u.uView.value.set(0, viewTop, width, height);
    for (const b of this.batches) b.count = 0;
    shadow.count = 0;
    const crowded = this.flock.inAir > 70;
    this.drawBits();
    this.drawBaths();
    for (const b of this.flock.birds) {
      if (b.mode === "gone" || shadow.count >= shadow.most) continue;
      const S = b.scale * (1 + Math.max(b.y, 0) * 9e-4), screenY = b.z * SIN_VIEW - b.y * COS_VIEW - viewTop, reach2 = S * 3.2;
      const groundY = b.z * SIN_VIEW - viewTop;
      if (b.x < -reach2 || b.x > width + reach2 || Math.max(screenY, groundY) < -reach2 || Math.min(screenY, groundY) > height + reach2)
        continue;
      const size = S * this.dpr * scale, quick = b.mode === "fly" && (crowded || this.light) ? 1.7 : 1;
      let batch = this.batches[size > 74 * quick ? 2 : size > 30 * quick ? 1 : 0];
      if (batch.count >= batch.most) batch = this.batches[1];
      const d = batch.data;
      let o = batch.count++ * batch.stride;
      const stand = b.standing = b.info.stand * (1 + b.stretch) * mix(1, 0.86, Math.max(b.tuck, b.gray, b.doze)), pitch = b.pitch, up = b.y + b.hop + stand * S;
      const cy = Math.cos(b.yaw / 2), sy = Math.sin(b.yaw / 2), cp = Math.cos(-pitch / 2), sp = Math.sin(-pitch / 2), cr = Math.cos(b.roll / 2), sr = Math.sin(b.roll / 2);
      d[o++] = b.x;
      d[o++] = up;
      d[o++] = b.z;
      d[o++] = S;
      d[o++] = cy * sp * cr + sy * cp * sr;
      d[o++] = sy * cp * cr - cy * sp * sr;
      d[o++] = cy * cp * sr - sy * sp * cr;
      d[o++] = cy * cp * cr + sy * sp * sr;
      d[o++] = b.headYaw;
      d[o++] = -b.headPitch;
      d[o++] = -b.roll * 0.75;
      d[o++] = pitch * mix(0.8, 0.7, ease(0.4, 0.8, pitch));
      const beat = Math.sin(b.beatPhase), open = 1 - b.fold, rising = Math.max(0, Math.cos(b.beatPhase)) * b.beatSize * open;
      const flex = b.scale > 28 ? 0.2 : 0.34;
      d[o++] = clamp(b.fold + rising * flex, 0, 1);
      d[o++] = 0.12 + beat * 0.88 * b.beatSize + b.flare * 0.3;
      d[o++] = Math.sin(b.beatPhase - 1.15) * 0.62 * b.beatSize - 0.05;
      d[o++] = b.flare * 0.85 + Math.cos(b.beatPhase) * -0.22 * b.beatSize;
      d[o++] = b.tail;
      d[o++] = b.tailPitch;
      d[o++] = b.legs;
      d[o++] = b.puff;
      d[o++] = b.species;
      d[o++] = b.seed;
      d[o++] = b.blink;
      d[o++] = b.gray;
      const shape = b.info.shape;
      d[o++] = shape[0];
      d[o++] = shape[1];
      d[o++] = shape[2];
      d[o++] = shape[3];
      d[o++] = b.info.tail;
      d[o++] = b.info.wing;
      d[o++] = stand + b.hop / S * 0.2;
      d[o++] = b.alpha;
      d[o++] = b.neck;
      d[o++] = b.mode === "fly" ? 0.25 : 1;
      d[o++] = Math.round(b.doze * 100) + b.peek * (b.seed % 2 < 1 ? -0.45 : 0.45);
      d[o++] = b.glide * 0.5 * open;
      d[o++] = b.crest;
      d[o++] = b.info.long;
      d[o++] = b.info.eye;
      d[o++] = b.info.flat;
      const lift = Math.max(b.y + b.hop - (b.spot?.ground || 0), 0), sd = shadow.data;
      let q = shadow.count++ * shadow.stride, soft = lift / S;
      sd[q++] = b.x + lift * 0.4 + S * 0.08;
      sd[q++] = groundY + viewTop + lift * 0.1 + S * 0.04 - (b.spot?.ground || 0) * COS_VIEW;
      sd[q++] = S;
      sd[q++] = this.softShadows ? Math.min(soft * 0.075, crowded ? 0.7 : 0.95) : Math.min(soft * 0.05, 0.4);
      sd[q++] = b.yaw;
      sd[q++] = open;
      sd[q++] = b.alpha * mix(0.42, 0.24, clamp(soft / 5, 0, 1)) * (1 - clamp(soft / 26, 0, 0.85)) * mix(1, 1.25, u.uNight.value);
      sd[q++] = 1;
    }
    for (const b of [...this.batches, shadow, this.bits]) {
      b.geometry.instanceCount = b.count;
      b.mesh.visible = b.count > 0;
      if (b.count) {
        if (b.buffer.addUpdateRange) {
          b.buffer.clearUpdateRanges();
          b.buffer.addUpdateRange(0, b.count * b.stride);
        } else b.buffer.updateRange.count = b.count * b.stride;
        b.buffer.needsUpdate = true;
      }
    }
    this.renderer.render(this.scene, this.camera);
  }
  drawBits() {
    const batch = this.bits, d = batch.data;
    batch.count = 0;
    for (const s of this.flock.bits) {
      if (batch.count >= batch.most) break;
      const x = s.seed ? s.control.x + s.x : s.x, z = s.seed ? s.control.y / SIN_VIEW + s.z : s.z, y = s.y + (s.drop || 0);
      let o = batch.count++ * batch.stride;
      d[o++] = x;
      d[o++] = y;
      d[o++] = z;
      d[o++] = s.size;
      d[o++] = s.angle;
      d[o++] = s.kind;
      d[o++] = clamp(s.alpha, 0, 1);
      d[o++] = s.stretch;
    }
    for (const heap of this.flock.heaps) heap.draw(batch);
  }
  drawBaths() {
    for (const b of this.baths) {
      if (!b.building) {
        if (b.shown) this.buildBath(b);
        continue;
      }
      if (!b.ready) continue;
      b.mesh.visible = b.shown;
      if (!b.shown) continue;
      const u = b.mesh.material.uniforms;
      u.uSpot.value.set(b.x, b.y, this.dpr * this.flock.view.scale, b.y / SIN_VIEW);
      u.uSamples.value = this.dpr > 1.6 || this.samples < 4 ? 2 : 4;
      u.uWater.value.set(b.level, b.time, b.lively, b.spring);
      b.rings.forEach((r, i) => u.uRings.value[i].fromArray(r));
    }
  }
};

// src/controls.js
var make = (tag, className, parent, html) => {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (html) e.innerHTML = html;
  if (parent) parent.appendChild(e);
  return e;
};
var place = (e, x, y, w, h) => Object.assign(e.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" });
var fire = (el, type, detail) => el.dispatchEvent(detail === void 0 ? new Event(type, { bubbles: true }) : new CustomEvent(type, { bubbles: true, detail }));
var hash = (text) => {
  let h = 7;
  for (const c of String(text)) h = Math.imul(h, 31) + c.charCodeAt(0) | 0;
  return (h >>> 0) % 9973;
};
var jitter = (n) => {
  const s = Math.sin(n * 91.7 + 13.3) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
};
var OURS = /^(class|style|role|type|tabindex|aria-.+)$/;
var remember = (el) => [el, ...el.querySelectorAll("*")].map((node) => ({
  node,
  attributes: [...node.attributes].filter((a) => OURS.test(a.name)).map((a) => [a.name, a.value]),
  children: [...node.childNodes]
}));
function restore(records) {
  for (const { node, attributes, children } of records) {
    for (const { name } of [...node.attributes]) if (OURS.test(name) && !attributes.some((a) => a[0] === name)) node.removeAttribute(name);
    for (const [name, value] of attributes) name === "style" ? node.style.cssText = value : node.setAttribute(name, value);
    if (node.childNodes.length !== children.length || children.some((c, i) => c !== node.childNodes[i])) node.replaceChildren(...children);
  }
}
var enter = (el, value) => Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(el, value);
var filled = (shape, rim = 6, more) => ({ name: "bird-mark", pieces: [{ shape, rim, only: true, tint: "on", ...more }] });
function hang(canvas, { canvas: sheet, bitmap, box: [x, y, w, h] }) {
  const picture = bitmap || sheet, g = canvas.getContext("2d", { willReadFrequently: true });
  canvas.width = picture.width;
  canvas.height = picture.height;
  g.drawImage(picture, 0, 0);
  bitmap?.close();
  Object.assign(canvas.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" });
}
var Control = class {
  constructor(kit2, el, width, height) {
    this.kit = kit2;
    this.el = el;
    this.birds = [];
    this.width = width;
    this.height = height;
    this.x = this.y = 0;
    this.visible = true;
    this.state = void 0;
    this.lastKind = "";
    const focused = document.activeElement === el;
    this.before = remember(el);
    this.host = make("span", "bird-ui");
    el.parentNode.insertBefore(this.host, el);
    this.host.appendChild(el);
    el.classList.add("bird-native");
    if (focused) el.focus();
    this.size();
  }
  size() {
    Object.assign(this.host.style, { width: this.width + "px", height: this.height + "px" });
  }
  // Listeners that end with the control.
  on(target, type, listener, options) {
    this.life ??= new AbortController();
    target.addEventListener(type, listener, { ...options, signal: this.life.signal });
  }
  // Takes the nest away and gives the plain element back as it was, with the value it has now.
  retire() {
    const focused = document.activeElement === this.el;
    this.retired = true;
    for (const b of this.birds) {
      b.home = null;
      b.mode = "gone";
    }
    this.birds = [];
    this.life?.abort();
    this.kit.jobs = this.kit.jobs.filter((j) => j.owner !== this);
    this.face?.remove();
    if (this.host.contains(this.el)) this.host.replaceWith(this.el);
    else this.host.remove();
    restore(this.before);
    if (focused) this.el.focus();
  }
  // The space one bird takes: the same in every control. Birds that show their profile stand a little further apart.
  get unit() {
    return this.kit.flock.theme.room * this.kit.thrift;
  }
  gap(share) {
    return this.unit * share * (this.kit.flock.theme.turn[0] > 0.4 ? 1.22 : 1);
  }
  get number() {
    return this.serial ??= this.kit.serial = (this.kit.serial || 0) + 1;
  }
  // Where one bird stands. Which way it looks follows from the key alone, so laying a control out again changes nothing.
  spot(key, x, y, more) {
    const [from, to] = this.kit.flock.theme.turn, j = jitter(hash(key) + this.number * 17), yaw = Math.sign(j) * mix(from, to, Math.abs(j));
    return { key, x, y, h: 0, yaw, gray: 0, doze: this.off ? 1 : 0, ...more };
  }
  // Put down seed for the birds to come to.
  sow(places, length = 3.3) {
    const flock = this.kit.flock;
    this.feeds = places.length > 0;
    flock.clearSeeds(this);
    this.meal = { start: null, length, total: places.length, eaten: 0 };
    if (this.feeds) flock.addSeeds(this, places);
  }
  // Birds that already stand by the new seed join the meal.
  invite(who = () => true, delay = 0) {
    const flock = this.kit.flock;
    for (const b of this.birds)
      if (b.mode === "perch" && !(b.spot.doze || b.spot.gray || b.spot.tuck) && who(b)) flock.beginMeal(b, delay + random(0, 0.25));
  }
  pinch(cx, cy, radius, count) {
    return Array.from({ length: count }, () => {
      const a = random(0, TAU), r = radius * Math.sqrt(random()) * random(0.6, 1);
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8];
    });
  }
  /* Lay nests and branches under the control, in both styles. Each has two sets of pictures, one for the theme in use and
     one for the theme before it, so going back is instant. A new picture is painted out of sight and then faded in.
     The style that is not in use is painted later, while nothing flies. items: the nests; marks: pieces of the clean style
     that come and go or move with the state: { name, pieces }. Both may be functions of the theme. */
  dress(name, items, parent = this.host, width = this.width, height = this.height, marks = []) {
    const slots = (className, parents) => [0, 1].map(() => ({
      key: "",
      canvases: parents.map((p) => {
        const canvas = document.createElement("canvas");
        canvas.className = className;
        p.appendChild(canvas);
        return canvas;
      })
    })), of = (v) => typeof v === "function" ? v(this.kit.themeName) : v;
    const layer = (this.layers ??= {})[name] ??= (() => {
      const lines = (this.lines ??= {})[name] = make("span", "bird-lines"), nests = make("span", "bird-nests");
      parent.prepend(lines, nests);
      const parts = [lines, ...of(marks).map((m) => make("span", m.name, lines))];
      const halo = make("span", "bird-halo", lines);
      return { parts, halo, nest: { on: 0, slots: slots("bird-tray", [nests]) }, clean: { on: 0, slots: slots("bird-piece", parts) } };
    })();
    for (const s of layer.clean.slots) layer.parts[0].insertBefore(s.canvases[0], layer.parts[1] || layer.parts[0].lastChild);
    Object.assign(layer, { items, marks, width, height });
    for (const p of layer.parts) place(p, 0, 0, width, height);
    for (const style of STYLES) for (const s of layer[style].slots) s.key = "";
    this.paint(name);
  }
  paint(name) {
    const layer = this.layers[name], theme = this.kit.themeName, off = this.disabled, of = (v) => typeof v === "function" ? v(theme) : v;
    for (const style of STYLES) {
      const set = layer[style], key = style === "clean" && off ? theme + " off" : theme, job = name + " " + style, show = (i) => {
        set.on = i;
        set.slots.forEach((s, k) => s.canvases.forEach((c) => c.classList.toggle("is-on", k === i)));
      };
      const have = set.slots.findIndex((s) => s.key === key);
      if (have >= 0) {
        this.kit.drop(this, job);
        show(have);
        continue;
      }
      const next = 1 - set.on, slot = set.slots[next], used = style === this.kit.styleName, items = of(layer.items);
      slot.key = "";
      const pieces = items.map((i) => i.clean).filter(Boolean), sets = style === "nest" ? [items] : [pieces, ...of(layer.marks).map((m) => m.pieces)];
      if (style === "clean")
        layer.halo.innerHTML = `<svg width="${layer.width}" height="${layer.height}" aria-hidden="true">${pieces.filter((p) => p.shape && p.rim && p.tint !== "face").map((p) => outline(p.shape, p.rim + 1.5, "")).join("")}</svg>`;
      this.kit.job(this, job, {
        order: used ? this.visible ? 0 : 2 : 3,
        kind: "paint",
        data: () => ({
          style,
          sets,
          theme,
          off,
          width: layer.width,
          height: layer.height,
          scale: clamp(Math.ceil((window.devicePixelRatio || 1) * this.kit.scale), 2, 3)
        }),
        done: (pictures) => {
          pictures.forEach((p, i) => hang(slot.canvases[i], p));
          slot.key = key;
          show(next);
          clearTimeout(set.tidying);
          if (coarse())
            set.tidying = setTimeout(() => {
              const last = set.slots[1 - set.on];
              last.key = "";
              for (const c of last.canvases) c.width = c.height = 0;
            }, 1e3);
        }
      });
    }
  }
  mark(i, on, name = "nest") {
    const m = this.lines[name].querySelectorAll(".bird-mark")[i];
    m.classList.toggle("is-on", !!on);
    return m;
  }
  repaint() {
    for (const name in this.layers) this.paint(name);
  }
  focusRing(shape, rim = 6, parent = this.host) {
    this.outlined ??= (() => {
      const e = make("span", "bird-ring");
      parent.prepend(e);
      return e;
    })();
    this.outlined.innerHTML = `<svg aria-hidden="true">${outline(shape, rim + 5, "")}</svg>`;
  }
  addNest(shape, rim = 6, marks = [filled(shape, rim)]) {
    this.dress("nest", [nest(shape, { rim, seed: this.number })], this.host, this.width, this.height, marks);
    this.focusRing(shape, rim);
  }
  // Fill an area with birds standing in staggered rows.
  pack(prefix, field, inset, x0, y0, x1, y1, more) {
    const u = this.unit, dx = this.gap(0.8), dy = u * 0.55, spots = [], cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rows = Math.ceil((y1 - y0) / dy / 2);
    for (let j = -rows; j <= rows; j++) {
      const cols = Math.ceil((x1 - x0) / dx / 2) + 1;
      for (let i = -cols; i <= cols; i++) {
        const x = cx + (i + (j & 1 ? 0.5 : 0)) * dx, y = cy + j * dy;
        if (field(x, y) > -inset) continue;
        const n = i * 31 + j * 17 + 200;
        spots.push(this.spot(prefix + i + "," + j, x + jitter(n) * u * 0.05, y + u * 0.3 + jitter(n + 7) * u * 0.03, more));
      }
    }
    return spots;
  }
  // A round huddle: rings of birds around one in the middle.
  huddle(prefix, cx, cy, radius) {
    if (this.kit.flock.theme.ring)
      return (radius > 25 ? [
        [-11, -8, 0.42],
        [11, -9, -0.46],
        [0, 1, 0.3],
        [-10, 11, -0.38],
        [11, 10, 0.44]
      ] : [
        [-8, -6, 0.42],
        [8, -5, -0.44],
        [0, 6, 0.32]
      ]).map(([x, y, yaw], i) => this.spot(prefix + i, cx + x, cy + y + this.unit * 0.3, { yaw }));
    const u = this.unit, reach2 = radius - u * 0.36, rings = Math.max(1, Math.round(reach2 / (u * 0.56))), spots = [this.spot(prefix + 0, cx, cy + u * 0.32)];
    let n = 1;
    for (let k = 1; k <= rings; k++) {
      const r = reach2 * k / rings, count = Math.max(3, Math.round(TAU * r / this.gap(0.64)));
      for (let i = 0; i < count; i++) {
        const a = (i + k % 2 * 0.5) / count * TAU - Math.PI / 2;
        spots.push(this.spot(prefix + n++, cx + Math.cos(a) * r, cy + Math.sin(a) * r + u * 0.32));
      }
    }
    return spots;
  }
  settle(spots, options) {
    this.spots = spots;
    this.kit.flock.settle(this, spots, options);
  }
  /* Everything in a control and all birds are measured in pixels of the kit. BirdUI.size() says how large those are on the page:
     the browser zooms the elements by it, and places on the page are divided by it. */
  measure() {
    const r = this.host.getBoundingClientRect(), { scale, reported } = this.kit;
    this.nx = r.left / reported + window.scrollX / scale;
    this.ny = r.top / reported + window.scrollY / scale;
    this.shown = r.width > 0 && r.height > 0;
    this.hostWidth = r.width / reported;
  }
  // The width of the element around the control.
  get space() {
    return this.host.parentNode.clientWidth / this.kit.scale;
  }
  // Where a finger or a mouse is, counted from the left edge of the control or of an element in it.
  across(e, el = this.host) {
    const r = el.getBoundingClientRect();
    return [e.clientX / this.kit.scale - r.left / this.kit.reported, r.width / this.kit.reported];
  }
  move() {
    const dx = this.nx - this.x, dy = this.ny - this.y;
    this.x = this.nx;
    this.y = this.ny;
    if (this.fit && this.kit.refit) {
      const w = this.fit();
      if (w !== this.width) {
        this.width = w;
        this.size();
        this.reshape();
        this.relayout = true;
      }
    }
    if (dx || dy) {
      for (const b of this.birds)
        if (b.mode !== "fly") {
          b.x += dx;
          b.z += dy / SIN_VIEW;
          if (b.beside) b.beside = [b.beside[0] + dx, b.beside[1], b.beside[2] + dy / SIN_VIEW];
        }
    }
    const v = this.kit.flock.view, m = 260;
    this.visible = this.shown && this.y + this.height > v.top - m && this.y < v.top + v.height + m;
  }
  get disabled() {
    return !!this.el.disabled;
  }
  update(dt) {
    if (this.later > 0) {
      this.later--;
      return;
    }
    const off = this.disabled;
    if (off !== this.off) {
      if (this.off !== void 0 || off) this.repaint();
      this.off = off;
      this.host.classList.toggle("bird-off", off);
      this.relayout = true;
    }
    const state = this.read();
    if (state === this.state && !this.relayout) return;
    const before = this.state;
    this.changed = before !== void 0 && state !== before && !this.flockOptions;
    this.state = state;
    this.relayout = false;
    this.show(state, before, before === void 0);
  }
  // A new flock takes over: keep the state, call everybody in again.
  changeFlock(options, later = 0) {
    this.sow([]);
    this.flockOptions = options;
    this.relayout = true;
    this.later = later;
  }
  options(extra) {
    const o = { ...extra, ...this.flockOptions };
    this.flockOptions = null;
    return o;
  }
};
var Toggle = class extends Control {
  constructor(kit2, el) {
    const small = el.dataset.size === "small";
    super(kit2, el, small ? 108 : 146, small ? 54 : 72);
    el.setAttribute("role", "switch");
    const h = this.height, track = roundRect(0, 0, this.width, h, h / 2);
    this.addNest(track, small ? 5 : 6, [
      filled(track, small ? 5 : 6),
      { name: "bird-thumb", pieces: [{ shape: circle(h / 2, h / 2, h / 2 - 5), kind: "tile", tint: "tile" }] }
    ]);
    this.moss = make("span", "bird-moss", this.host);
    this.host.insertBefore(this.moss, el);
    this.pad = make("span", "bird-pad", this.host);
    this.host.insertBefore(this.pad, el);
    place(this.pad, 0, 0, h, h);
  }
  read() {
    return this.el.checked;
  }
  show(on) {
    const h = this.height, r = h / 2 - 5, cx = on ? this.width - h / 2 : h / 2;
    this.moss.style.opacity = on ? 1 : 0;
    this.lines.nest.querySelector(".bird-thumb").style.transform = this.pad.style.transform = `translateX(${on ? this.width - h : 0}px)`;
    this.mark(0, on);
    if (this.changed) this.sow(this.pinch(cx, h / 2 + 4, r * 0.95, Math.round(r * 1.15)));
    this.settle(this.huddle(on ? "r" : "l", cx, h / 2, r), this.options());
  }
};
var Check = class extends Control {
  constructor(kit2, el) {
    const small = el.dataset.size === "small", s = small ? 84 : 92;
    super(kit2, el, s, s);
    this.addNest(roundRect(0, 0, s, s, s * 0.28), small ? 5 : 6);
  }
  read() {
    return this.el.checked;
  }
  show(on) {
    const s = this.width, u = this.kit.flock.theme.room, spots = [], path = [
      [0.17, 0.5],
      [0.4, 0.77],
      [0.84, 0.22]
    ].map((p) => [p[0] * s, p[1] * s]), seeds = [];
    let n = 0;
    if (on)
      for (let k = 0; k < 2; k++) {
        const [a, b] = [path[k], path[k + 1]], length = Math.hypot(b[0] - a[0], b[1] - a[1]), count = Math.max(1, Math.round(length / (u * (u > 28 ? 0.56 : 0.46))));
        const along = this.kit.flock.theme.turn[0] > 0.4 ? { yaw: k ? 1.32 : -1.32, pitch: k ? 0.8 : 0.72 } : {};
        for (let i = k; i <= count; i++)
          spots.push(this.spot("c" + n++, mix(a[0], b[0], i / count), mix(a[1], b[1], i / count) + u * 0.3, along));
        for (let d = 0, side = 1; d < length; d += 0.86 * SEED_SIZE[this.kit.flock.theme.seed[0]], side = -side) {
          const nx = (a[1] - b[1]) / length, ny = (b[0] - a[0]) / length, off = side * random(1.2, 3);
          seeds.push([mix(a[0], b[0], d / length) + nx * off, mix(a[1], b[1], d / length) + ny * off + 2]);
        }
      }
    this.mark(0, on);
    if (this.changed || !on) this.sow(seeds);
    this.settle(spots, this.options(on ? {} : { kind: Math.random() < 0.5 && this.lastKind !== "scatter" ? "scatter" : void 0 }));
  }
};
var Radio = class _Radio extends Control {
  // The nest is as wide as the bird of the theme needs it; the space around it is always the same.
  constructor(kit2, el) {
    super(kit2, el, 62, 62);
    this.dress(
      "nest",
      (theme) => [nest(this.round(theme), { rim: 5, seed: this.number })],
      this.host,
      62,
      62,
      (theme) => [filled(this.round(theme), 5)]
    );
    this.ringNow();
  }
  round(theme) {
    return circle(31, 31, THEMES[theme].ring || 17.5);
  }
  ringNow() {
    this.focusRing(this.round(this.kit.themeName), 5);
  }
  repaint() {
    super.repaint();
    this.ringNow();
  }
  read() {
    return this.el.checked;
  }
  show(on, before) {
    const o = this.options();
    this.mark(0, on);
    if (!on) this.sow([]);
    if (on) {
      const other = this.kit.controls.find(
        (c) => c !== this && c instanceof _Radio && c.el.name === this.el.name && c.el.form === this.el.form && c.birds.length
      ), bird = other && other.birds[0];
      const spot = this.spot("one", 31, 31 + this.unit * 0.38, {
        yaw: this.kit.flock.theme.ring ? 0.86 : mix(...this.kit.flock.theme.turn, 0.45),
        species: this.kit.flock.theme.one
      });
      if (this.changed) this.sow(this.pinch(31, 36, 10, 6), 2.8);
      if (bird && !this.kit.flock.reduced && this.kit.flock.fits(bird, spot)) {
        other.birds.length = 0;
        this.birds.push(bird);
        bird.home = this;
        bird.spot = { key: "moving" };
        o.quick = 0.45;
      }
      this.settle([spot], o);
    } else if (!this.kit.controls.some(
      (c) => c !== this && c instanceof _Radio && c.el.name === this.el.name && c.el.form === this.el.form && c.el.checked
    ) || this.kit.flock.reduced)
      this.settle([], o);
    else this.kit.flock.time && (this.spots = []);
  }
};
var Slider = class extends Control {
  constructor(kit2, el) {
    super(kit2, el, Math.round(Math.max(220, el.parentNode.clientWidth / kit2.scale)), 68);
    this.fluid = true;
    this.size();
    this.reading = make("output", "bird-text", this.host);
    this.reading.setAttribute("aria-hidden", "true");
    Object.assign(this.reading.style, {
      top: "-58px",
      left: 0,
      width: "80px",
      marginLeft: "-40px",
      textAlign: "center",
      fontWeight: 500,
      fontSize: "1.25em"
    });
    this.knob = make("span", "bird-knob", this.host);
    this.host.insertBefore(this.knob, el);
    place(this.knob, -30, 4, 60, 60);
    this.basket();
    this.focusRing(roundRect(4, 4, 52, 46, 20), 0, this.knob);
    this.tray();
    this.drag();
  }
  basket() {
    this.dress("knob", (theme) => [cup({ x: 30, y: 21, seed: 5, kinds: THEMES[theme].seed })], this.knob, 60, 60);
  }
  size() {
    this.host.style.width = this.fluid ? "calc(100% - 24px)" : this.width + "px";
    this.host.style.height = this.height + "px";
  }
  tray() {
    this.dress(
      "branch",
      [
        branch({
          from: [4, this.height / 2 + 2],
          to: [this.width - 6, this.height / 2 + 2],
          thick: [4.2, 2.3],
          bend: 2.2,
          twigs: Math.round(this.width / 90),
          seed: this.number
        })
      ],
      this.host,
      this.width,
      this.height,
      [{ name: "bird-fill", pieces: [{ ...groove(4, this.height / 2 + 2, this.width - 6), only: true, tint: "level" }] }]
    );
    this.filled = this.lines.branch.querySelector(".bird-fill");
  }
  // Map the pointer to the drawn track, not to the browser's own hidden thumb.
  drag() {
    const el = this.el, set = (e) => {
      const [x, width] = this.across(e), m = this.height / 2, min = +el.min || 0, max = el.max === "" ? 100 : +el.max, t = clamp((x - m) / (width - 2 * m), 0, 1), old = el.value;
      enter(el, min + t * (max - min));
      if (el.value !== old) fire(el, "input");
    };
    this.on(el, "pointerdown", (e) => {
      if (el.disabled || e.button) return;
      e.preventDefault();
      el.focus({ focusVisible: false });
      el.setPointerCapture(e.pointerId);
      this.dragging = el.value;
      set(e);
    });
    this.on(el, "pointermove", (e) => {
      if (this.dragging !== void 0 && el.hasPointerCapture(e.pointerId)) set(e);
    });
    const end = () => {
      if (this.dragging === void 0) return;
      if (this.dragging !== el.value) fire(el, "change");
      this.dragging = void 0;
    };
    this.on(el, "pointerup", end);
    this.on(el, "pointercancel", end);
    el.style.touchAction = "pan-y";
  }
  read() {
    const w = Math.round(this.hostWidth);
    if (w && w !== this.width) {
      this.width = w;
      this.tray();
      this.relayout = true;
    }
    return this.el.value;
  }
  show(value, before, first) {
    const el = this.el, min = +el.min || 0, max = el.max === "" ? 100 : +el.max, t = (value - min) / (max - min || 1), m = this.height / 2;
    const was = this.goal;
    this.reading.textContent = value;
    this.goal = m + t * (this.width - 2 * m);
    if (first || this.at === void 0) this.at = this.goal;
    this.line(first ? {} : { quick: 1 });
    if (this.changed) this.spill(was);
  }
  /* The birds on the filled part line up behind the cup and shuffle along the branch after it. They are counted from
     the cup, so newcomers land at the far end. One more bird sits at the cup itself. At zero the branch is empty. */
  line(options) {
    const c = this.height / 2, start = 8, room = this.goal - 27 - start, empty = this.goal <= c + 0.5, n = empty ? 0 : Math.max(0, Math.floor(room / this.gap(0.56)));
    this.row = Array.from({ length: n }, (_, i) => this.spot("f" + i, 0, c + 3, { reach: 44 }));
    this.guest = empty ? null : this.spot("cup", 0, 23, { glue: true, yaw: -mix(...this.kit.flock.theme.turn, 0.7), h: 3, snack: true });
    this.slide(0);
    this.settle(this.guest ? [...this.row, this.guest] : this.row, this.options(options));
  }
  // Moving up, the cup spills a few seeds on the branch. They are gone after a peck or two, so nobody falls behind.
  spill(was) {
    const flock = this.kit.flock, c = this.height / 2, from = Math.max(was, this.goal - 150) - 24, to = this.goal - 24;
    for (const s of flock.bits) if (s.control === this && s.seed && s.x > to) s.gone = true;
    if (to <= from || flock.reduced) return;
    this.spilled = (this.spilled || 0) + to - from;
    const places = [];
    for (; this.spilled > 8; this.spilled -= 8) places.push([random(from, to), c + 3 + random(-1, 1)]);
    if (!places.length) return;
    this.feeds = true;
    this.meal = {
      start: null,
      length: 0.7,
      total: places.length + flock.bits.filter((s) => s.control === this && s.seed && !s.gone).length,
      eaten: 0
    };
    flock.addSeeds(this, places);
    this.invite((b) => !b.meal && b.spot !== this.guest && this.at - b.spot.x < 130);
  }
  slide(dt) {
    this.at = this.kit.flock.reduced ? this.goal : follow(this.at, this.goal, 32, dt);
    if (Math.abs(this.at - this.goal) < 0.05) this.at = this.goal;
    else this.kit.lively = true;
    const n = this.row.length, room = this.at - 27 - 8;
    this.row.forEach((s, i) => {
      s.x = this.at - 27 - (i + 0.5) / n * room + jitter(i) * 1.5;
    });
    if (this.guest) this.guest.x = this.at + 15;
    this.filled.style.clipPath = `inset(0 ${(this.width - (this.at > this.height / 2 + 1 ? this.at - 8 : 0)).toFixed(1)}px 0 0)`;
    this.reading.style.transform = this.knob.style.transform = `translateX(${this.at.toFixed(2)}px)`;
  }
  update(dt) {
    super.update(dt);
    if (this.at !== this.goal) this.slide(dt);
  }
};
var Segment = class extends Control {
  constructor(kit2, box) {
    const radios = [...box.querySelectorAll("input[type=radio]")];
    super(kit2, box, 414, 100);
    box.classList.remove("bird-native");
    this.radios = radios;
    this.width = this.fit();
    this.size();
    const w = this.part;
    Object.assign(box.style, { position: "absolute", inset: 0, margin: 0, padding: 0, border: 0 });
    if (!box.getAttribute("role")) box.setAttribute("role", "radiogroup");
    this.parts = radios.map((r, i) => {
      const label = r.closest("label") || make("label", "", box), text = label.textContent.trim();
      label.textContent = "";
      label.className = "bird-segment-part";
      Object.assign(label.style, { left: 6 + i * w + "px", width: w + "px" });
      r.classList.add("bird-native");
      label.appendChild(r);
      make("span", "bird-word", label).appendChild(Object.assign(document.createElement("span"), { textContent: text }));
      return label;
    });
    this.addNest(roundRect(0, 0, this.width, 100, 50), 6, this.pill);
    this.pad = make("span", "bird-pad", this.host);
    this.host.insertBefore(this.pad, box);
    place(this.pad, 6, 0, w, 100);
  }
  fit() {
    const n = this.radios.length;
    this.part = Math.floor(clamp((this.space - 36 || 400) / n, 76, +this.el.dataset.part || 134));
    return this.part * n + 12;
  }
  get pill() {
    return [{ name: "bird-mark", pieces: [{ shape: roundRect(9, 6, this.part - 6, 88, 44), kind: "tile", tint: "tileOn" }] }];
  }
  reshape() {
    const w = this.part;
    this.addNest(roundRect(0, 0, this.width, 100, 50), 6, this.pill);
    place(this.pad, 6, 0, w, 100);
    this.parts.forEach((p, i) => Object.assign(p.style, { left: 6 + i * w + "px", width: w + "px" }));
  }
  read() {
    return this.radios.findIndex((r) => r.checked);
  }
  get disabled() {
    return this.radios.every((r) => r.disabled);
  }
  show(index) {
    this.parts.forEach((p, i) => p.classList.toggle("is-on", i === index));
    this.pad.style.opacity = index < 0 ? 0 : 1;
    this.mark(0, index >= 0).style.transform = this.pad.style.transform = `translateX(${Math.max(index, 0) * this.part}px)`;
    if (index < 0) return this.settle([], this.options());
    const u = this.unit, cx = 6 + (index + 0.5) * this.part, spots = [], half = this.part / 2 - 18, behind = 28, front = 93, step = this.gap(u > 28 ? 0.72 : 0.62), n = Math.max(2, Math.round(2 * half / step));
    for (const [row, y] of [
      ["a", behind],
      ["b", front]
    ])
      for (let i = 0; i <= n; i++) {
        const x = i / n * 2 - 1, bow = 7 * x * x * (row === "a" ? 1 : -1);
        spots.push(this.spot(index + row + i, cx + x * half, y + bow));
      }
    if (this.changed)
      this.sow(
        Array.from({ length: 46 }, (_, i) => {
          const a = (i + random(-0.4, 0.4)) / 46 * TAU;
          return [cx + Math.cos(a) * (half + random(-4, 4)), 53 + Math.sin(a) * random(27, 35)];
        })
      );
    this.settle(spots, this.options());
  }
};
var Password = class extends Control {
  constructor(kit2, el) {
    super(kit2, el, 320, 64);
    this.width = this.fit();
    this.size();
    el.classList.add("bird-native-field");
    this.reshape();
    this.reveal = make("button", "bird-reveal", this.host, "Show");
    Object.assign(this.reveal, { type: "button" });
    this.reveal.setAttribute("aria-label", "Show password");
    this.reveal.setAttribute("aria-pressed", "false");
    this.reveal.addEventListener("click", () => {
      const on = this.open = !this.open, from = el.selectionStart, to = el.selectionEnd;
      el.type = on ? "text" : "password";
      this.reveal.textContent = on ? "Hide" : "Show";
      this.reveal.setAttribute("aria-pressed", on);
      this.host.classList.toggle("is-open", on);
      el.setSelectionRange(from, to);
      this.relayout = true;
    });
    this.caret = make("span", "bird-caret", this.host);
    this.selection = make("span", "bird-selection", this.host);
    this.host.insertBefore(this.selection, el);
    this.ids = [];
    this.nextId = 0;
    this.text = "";
    const index = (e) => clamp(Math.round((this.across(e)[0] - this.left) / this.pitch), 0, el.value.length);
    this.on(el, "pointerdown", (e) => {
      if (e.button || el.disabled || this.open) return;
      e.preventDefault();
      el.focus();
      this.anchor = e.shiftKey ? el.selectionStart : index(e);
      const i = index(e);
      el.setSelectionRange(Math.min(i, this.anchor), Math.max(i, this.anchor));
      el.setPointerCapture(e.pointerId);
    });
    this.on(el, "pointermove", (e) => {
      if (this.anchor == null || !el.hasPointerCapture(e.pointerId)) return;
      const i = index(e);
      el.setSelectionRange(Math.min(i, this.anchor), Math.max(i, this.anchor), i < this.anchor ? "backward" : "forward");
    });
    this.on(el, "pointerup", () => {
      this.anchor = null;
    });
    this.on(el, "dblclick", () => el.select());
  }
  fit() {
    return Math.round(clamp(this.space - 24 || 320, 200, 320));
  }
  // Text stands on a branch as it would on the line of a form.
  reshape() {
    this.dress("branch", [branch({ from: [0, 50], to: [this.width - 4, 49], thick: [3.8, 2.1], bend: 1.7, twigs: 4, seed: this.number })]);
    this.focusRing(roundRect(0, 0, this.width, 64, 20), 0);
  }
  get left() {
    return 14;
  }
  get pitch() {
    const natural = this.kit.flock.theme.room * 0.92;
    return Math.min(natural, (this.width - 96) / Math.max(this.el.value.length, 1));
  }
  read() {
    const el = this.el, a = el.selectionStart || 0, b = el.selectionEnd || 0, p = this.pitch, atX = this.left + (el.selectionDirection === "backward" ? a : b) * p;
    if (this.caretAt !== atX) {
      this.caretAt = atX;
      Object.assign(this.caret.style, { left: atX - 1 + "px", top: "18px" });
    }
    const range = document.activeElement === el && b > a ? `${a},${b},${p}` : "";
    if (range !== this.range) {
      this.range = range;
      Object.assign(this.selection.style, {
        opacity: range ? 0.22 : 0,
        left: this.left + a * p + "px",
        top: "12px",
        width: (b - a) * p + "px"
      });
    }
    return el.value;
  }
  show(value, before) {
    const old = this.text;
    let head = 0, tail = 0;
    while (head < old.length && head < value.length && old[head] === value[head]) head++;
    while (tail < old.length - head && tail < value.length - head && old[old.length - 1 - tail] === value[value.length - 1 - tail]) tail++;
    const fresh = [];
    for (let i = head; i < value.length - tail; i++) fresh.push(this.nextId++);
    this.ids.splice(head, old.length - head - tail, ...fresh);
    this.text = value;
    const p = this.pitch, spots = this.ids.map((id, i) => this.spot("p" + id, this.left + (i + 0.5) * p, 50, { tuck: 1 }));
    if (this.off !== this.reveal.disabled) this.reveal.disabled = this.off;
    this.settle(this.open ? [] : spots, this.options(before === void 0 || this.open ? {} : { quick: 0.7 }));
  }
};
var Stepper = class extends Control {
  constructor(kit2, el) {
    super(kit2, el, 300, 164);
    el.classList.add("bird-native-number");
    place(el, 150 - 34, 82 - 26, 68, 52);
    this.host.style.color = "var(--bird-ink)";
    this.dress(
      "nest",
      [
        nest(circle(150, 82, 58), { rim: 6.5, floor: false, seed: this.number }),
        nest(circle(24, 82, 20), { rim: 4.5, seed: this.number + 50, clean: { kind: "button" } }),
        nest(circle(276, 82, 20), { rim: 4.5, seed: this.number + 51, clean: { kind: "button" } })
      ],
      this.host,
      this.width,
      this.height,
      // Both buttons pressed in, and unglazed when there is nothing to add or take away.
      [
        ["is-less", 24],
        ["is-more", 276]
      ].flatMap(([name, x]) => [
        { name: "bird-press " + name, pieces: [{ shape: circle(x, 82, 20), rim: 4.5, cove: 6, deep: 1.25, drop: 0 }] },
        { name: "bird-matte " + name, pieces: [{ shape: circle(x, 82, 20), rim: 4.5, cove: 6, drop: 0, off: true }] }
      ])
    );
    this.focusRing(circle(150, 82, 58), 8);
    const step = (name, x, icon, way) => {
      const b = make(
        "button",
        "bird-step " + (way > 0 ? "is-more" : "is-less"),
        this.host,
        `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${icon}"/></svg>`
      );
      b.type = "button";
      b.tabIndex = -1;
      b.setAttribute("aria-label", name);
      place(b, x, 60, 44, 44);
      b.addEventListener("click", () => {
        const old = el.value;
        if (old === "") enter(el, el.min || 0);
        way > 0 ? el.stepUp() : el.stepDown();
        if (el.value !== old) {
          fire(el, "input");
          fire(el, "change");
        }
      });
      return b;
    };
    this.less = step("One fewer", 2, "M2.5 8h11", -1);
    this.more = step("One more", 254, "M2.5 8h11M8 2.5v11", 1);
  }
  get max() {
    return this.el.max === "" ? 12 : +this.el.max;
  }
  read() {
    return this.el.value;
  }
  show(value, before) {
    const max = Math.min(this.max, 24), min = this.el.min === "" ? 0 : +this.el.min, n = clamp(Math.floor(+value || 0), 0, max), spots = [];
    this.less.disabled = this.off || (+value || 0) <= min;
    this.more.disabled = this.off || (+value || 0) >= this.max;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + i / max * TAU;
      spots.push(this.spot("s" + i, 150 + Math.cos(a) * 60, 82 + Math.sin(a) * 61));
    }
    if (this.changed) {
      const from = clamp(Math.floor(+before || 0), 0, max);
      this.sow(
        spots.slice(from).flatMap((s) => [
          [s.x + 5, s.y + 1],
          [s.x - 4, s.y + 2],
          [s.x + 1, s.y + 4]
        ]),
        2.4
      );
    }
    this.settle(spots, this.options(before === void 0 ? {} : { quick: 0.35 }));
  }
};
var Rating = class extends Control {
  constructor(kit2, el) {
    super(kit2, el, 5 * 62, 62);
    this.host.classList.add("is-many");
    this.width = this.fit();
    this.size();
    this.reshape();
    const at = (e) => clamp(Math.ceil(this.across(e)[0] / this.pitch), 1, 5), set = (v) => {
      if (+el.value === v) return;
      enter(el, v);
      fire(el, "input");
    };
    this.on(el, "pointerdown", (e) => {
      if (el.disabled || e.button) return;
      e.preventDefault();
      el.focus({ focusVisible: false });
      el.setPointerCapture(e.pointerId);
      this.from = el.value;
      const v = at(e);
      set(+el.value === v ? v - 1 : v);
    });
    this.on(el, "pointermove", (e) => {
      if (this.from !== void 0 && el.hasPointerCapture(e.pointerId) && Math.abs(e.movementX) > 0) set(at(e));
    });
    const end = () => {
      if (this.from === void 0) return;
      if (this.from !== el.value) fire(el, "change");
      this.from = void 0;
    };
    this.on(el, "pointerup", end);
    this.on(el, "pointercancel", end);
  }
  fit() {
    this.pitch = Math.floor(clamp((this.space - 24 || 360) / 5, 48, 63));
    return this.pitch * 5;
  }
  round(i, theme) {
    return circle((i + 0.5) * this.pitch, 31, Math.min(THEMES[theme].ring || 17.5, this.pitch / 2 - 7.5));
  }
  reshape() {
    const five = [0, 1, 2, 3, 4];
    this.dress(
      "nest",
      (theme) => five.map((i) => nest(this.round(i, theme), { rim: 5, seed: this.number + i * 13 })),
      this.host,
      this.width,
      this.height,
      (theme) => five.map((i) => filled(this.round(i, theme), 5))
    );
    this.focusRing(roundRect(0, 0, this.width, 62, 31), 0);
  }
  read() {
    return +this.el.value;
  }
  show(value, before) {
    for (let i = 0; i < 5; i++) this.mark(i, i < value);
    const theme = this.kit.flock.theme, spots = theme.five.map(
      (species, i) => this.spot("r" + i, (i + 0.5) * this.pitch, 31 + this.unit * 0.34, {
        species,
        yaw: [0.5, 0.25, 0.1, -0.25, -0.5][i] * (theme.ring ? 0.5 : 1) + Math.sign([1, 1, 1, -1, -1][i]) * theme.turn[0] * 0.7,
        gray: i < value ? 0 : 1,
        look: i < value && !this.off
      })
    );
    const old = this.spots;
    if (this.changed)
      this.sow(
        spots.slice(before, value).flatMap((s) => this.pinch(s.x + 3 * Math.sign(s.yaw), 39, 9, 5)),
        2.8
      );
    this.settle(spots, this.options());
    if (old && before !== void 0)
      for (const b of this.birds) {
        const i = +b.spot.key.slice(1), woke = i < value && i >= before, dozes = i >= value && i < before;
        if (b.mode === "perch" && woke) {
          this.kit.flock.beginMeal(b, 0.35 + 0.06 * Math.abs(i - before));
        }
        if (dozes) {
          b.move = "";
          b.meal = 0;
        }
      }
  }
};
var Like = class extends Control {
  constructor(kit2, el) {
    super(kit2, el, 196, 112);
    this.shape = heart(116, 112);
    this.addNest(this.shape);
    this.base = +el.dataset.count || 0;
    this.count = make("span", "bird-text", this.host);
    Object.assign(this.count.style, { left: "142px", top: "50%", transform: "translateY(-50%)", fontSize: "1.45em", fontWeight: 500 });
  }
  read() {
    return this.el.checked;
  }
  show(on) {
    this.count.textContent = (this.base + (on ? 1 : 0)).toLocaleString("en-US");
    this.mark(0, on);
    if (this.changed)
      this.sow(
        on ? Array.from({ length: 130 }, () => [random(6, 110), random(6, 106)]).filter((p) => this.shape(...p) < -9).slice(0, 64) : []
      );
    this.settle(
      on ? [...this.pack("k", this.shape, this.unit * 0.17, 0, 0, 116, 112).filter((s) => s.y < 98), this.spot("tip", 58, 103)] : [],
      this.options()
    );
  }
};
var Loading = class extends Control {
  constructor(kit2, el) {
    super(kit2, el, 200, 186);
    this.cx = 100;
    this.cy = 92;
    this.bath = null;
    this.focusRing(roundRect(8, 8, 184, 172, 40), 0);
    this.text = make("span", "bird-text", this.host);
    Object.assign(this.text.style, {
      left: 0,
      right: 0,
      bottom: 0,
      textAlign: "center",
      fontSize: "1.3em",
      fontWeight: 500,
      lineHeight: 1.2
    });
    this.done = false;
    this.jet = 0;
    this.stir = 0;
    this.level = 3;
  }
  read() {
    const el = this.el;
    return clamp(Math.round(el.tagName === "PROGRESS" ? (el.max ? el.value / el.max : 0) * 100 : +el.value || 0), 0, 100);
  }
  show(value, before) {
    this.text.textContent = value + "%";
    if (this.el.tagName !== "PROGRESS") this.el.setAttribute("aria-label", `${this.el.dataset.label || "Loading"}, ${value} percent`);
    if (before === void 0) this.level = this.levelAt(value);
    if (value !== before) this.stir = 1.2;
    if (value < 100) this.done = false;
    else if (!this.done && before !== void 0) {
      this.done = true;
      this.burstAt = 0.95;
      this.jet = 1.7;
      fire(this.el, "complete");
      for (const b of this.birds)
        if (b.mode === "perch") {
          this.kit.flock.start(b, "shake", 0.75);
          b.moveTime = -random(0, 0.15);
        }
    }
    if (this.done && this.burstAt <= 0) return this.settle([], this.options({ kind: "scatter" }));
    const few = this.kit.flock.theme.room > 28, places = [
      [6, -122, 73],
      [18, -48, 73],
      [30, 172, 73],
      [40, -100, 24],
      [50, -8, 73],
      ...few ? [] : [
        [58, 150, 30],
        [64, -84, 73]
      ],
      [70, 24, 36],
      ...few ? [] : [
        [78, -150, 50],
        [86, 62, 34]
      ]
    ], spots = [];
    places.forEach(([from, angle, r], i) => {
      if (value < from) return;
      const a = angle * Math.PI / 180, x = Math.cos(a) * r, z = Math.sin(a) * r, rim = r > 60, h = rim ? BATH.height - 0.6 : bathFloor(r);
      spots.push(
        this.spot("b" + i, this.cx + x, this.cy + z * SIN_VIEW, {
          h,
          ground: h,
          bottom: h,
          wet: rim ? "sip" : "bathe",
          yaw: Math.atan2(-x, -z) + jitter(i) * 0.35
        })
      );
    });
    this.settle(spots, this.options({ quick: 0.2 }));
  }
  // The rim of the water moves outward steadily, whatever the shape of the bowl.
  levelAt(value) {
    return value > 0 ? bathFloor(BATH.inner * mix(0.16, 1, Math.pow(value / 100, 0.72))) + 0.4 : 2.6;
  }
  ring(x, z, power) {
    const r = this.bath.rings[this.bath.next++ % 8];
    r[0] = x;
    r[1] = z;
    r[2] = 0;
    r[3] = power;
  }
  update(dt) {
    super.update(dt);
    const flock = this.kit.flock, still = flock.reduced;
    if (this.done && this.burstAt > 0) {
      this.burstAt -= dt;
      if (this.burstAt <= 0) this.relayout = true;
    }
    if (!this.kit.stage) return;
    const bath = this.bath ??= this.kit.stage.addBath(), goal = this.levelAt(this.state), old = this.level;
    bath.x = this.x + this.cx;
    bath.y = this.y + this.cy;
    bath.shown = this.visible;
    if (!this.visible) return;
    this.level = still ? goal : follow(this.level, goal, goal < this.level ? 2.2 : 5, dt);
    if (Math.abs(this.level - goal) < 0.02) this.level = goal;
    bath.level = this.level;
    this.stir -= dt;
    const busy = !still && (this.stir > 0 || this.jet > 0) ? 1 : 0;
    bath.lively = follow(bath.lively, busy, busy ? 4 : 1.1, dt);
    if (bath.lively < 0.01 && !busy) bath.lively = 0;
    bath.spring = bath.lively * (this.state > 0 ? 1 : 0);
    const X = bath.x, Z = bath.y / SIN_VIEW;
    let rings = false;
    for (const r of bath.rings)
      if (r[2] < 3) {
        r[2] += dt;
        rings = true;
      }
    if (still) {
      flock.changed ||= old !== this.level;
      return;
    }
    for (const s of this.spots || []) if (s.wet === "bathe") s.h = s.ground = Math.max(s.bottom, this.level - 5.5);
    for (const b of this.birds)
      if (b.mode === "perch" && b.spot) {
        const wade = b.spot.wet === "bathe", x = b.x - X, z = b.z - Z, washing = b.move === "bathe" && b.moveTime > 0.25 && b.moveTime < b.moveLength - 0.2 || b.move === "shake" && b.moveTime > 0;
        if (b.wasFlying) {
          b.wasFlying = false;
          if (wade) {
            this.ring(x, z, 0.9);
            flock.splash(b.x, this.level, b.z, 7, 75);
          }
        }
        b.dabble = (b.dabble || 0) - dt;
        if (b.dabble > 0) continue;
        if (washing) {
          b.dabble = 0.09;
          flock.splash(b.x + random(-6, 6), b.y + (wade ? 8 : 14), b.z + random(-5, 5), 3, 105);
          if (wade && Math.random() < 0.4) this.ring(x, z, 0.7);
        } else if (b.move === "sip" && b.moveTime > b.moveLength * 0.18 && b.moveTime < b.moveLength * 0.3) {
          b.dabble = 0.5;
          const k = 1 - 13 / Math.hypot(x, z);
          this.ring(x * k, z * k, 0.5);
        }
      } else if (b.mode === "fly") b.wasFlying = true;
    if (this.jet > 0) {
      this.jet -= dt;
      const power = Math.min(1, this.jet * 1.6);
      for (let n = this.jet > 0 ? Math.floor(dt * 420 + Math.random()) : 0; n > 0; n--) {
        const a = random(0, TAU), v = random(2, 26) * (Math.random() < 0.35 ? 2 : 1);
        if (flock.bits.length < MAX_BITS)
          flock.bits.push({
            x: X + random(-1.5, 1.5),
            y: this.level + 1,
            z: Z,
            vx: Math.cos(a) * v,
            vz: Math.sin(a) * v,
            vy: random(290, 400) * power,
            size: random(1.5, 3.4),
            kind: BIT.drop,
            angle: 0,
            alpha: 1,
            stretch: 1,
            age: 0,
            floor: this.level,
            onLand: (d) => {
              if (Math.random() < 0.1 && this.bath) this.ring(d.x - X, d.z - Z, 0.45);
            }
          });
      }
    }
    if (bath.lively > 0 || rings || old !== this.level) {
      bath.time += dt;
      this.kit.lively = flock.changed = true;
    }
  }
};
var Music = class extends Control {
  constructor(kit2, el) {
    super(kit2, el, 380, 92);
    this.width = this.fit();
    this.size();
    el.type = "button";
    this.title = el.dataset.label || "music";
    this.duration = 0;
    this.level = [];
    this.speed = [];
    this.icon = make("span", "bird-play", this.host);
    place(this.icon, 8, 24, 44, 44);
    this.clock = make("span", "bird-text bird-clock", this.host, "<span>0:00</span><small>0:00</small>");
    this.track = make(
      "span",
      "",
      this.host,
      '<svg class="bird-wire" aria-hidden="true"><path class="is-shade"/><path/><path class="is-played" pathLength="100"/><path class="is-shine"/><circle r="4.2"/></svg>'
    );
    [this.shadeLine, this.wire, this.played, this.shineLine, this.bead] = this.track.querySelectorAll("path,circle");
    this.host.insertBefore(this.track, el);
    this.seek = make("input", "bird-native bird-seek", this.host);
    Object.assign(this.seek, { type: "range", min: 0, max: 1, step: 1, value: 0 });
    this.seek.setAttribute("aria-label", "Position in " + this.title);
    this.reshape();
    this.on(el, "click", () => this.playing ? this.pause() : this.play());
    const seek = this.seek, to = (e) => {
      const [x, width] = this.across(e, seek);
      this.jump(clamp((x - 8) / (width - 16), 0, 1) * this.duration);
    };
    seek.addEventListener("pointerdown", (e) => {
      if (e.button || !this.duration) return;
      e.preventDefault();
      seek.focus({ focusVisible: false });
      seek.setPointerCapture(e.pointerId);
      this.dragging = true;
      to(e);
    });
    seek.addEventListener("pointermove", (e) => {
      if (this.dragging) to(e);
    });
    for (const t of ["pointerup", "pointercancel"])
      seek.addEventListener(t, () => {
        this.dragging = false;
      });
    seek.addEventListener("input", (e) => {
      e.stopPropagation();
      this.jump(+seek.value);
    });
    seek.addEventListener("change", (e) => e.stopPropagation());
    seek.addEventListener("keydown", (e) => {
      const by = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageUp: 15, PageDown: -15 }[e.key];
      if (by) {
        e.preventDefault();
        this.jump(this.now + by);
      }
    });
  }
  fit() {
    return Math.round(clamp(this.space - 24 || 344, 240, 344));
  }
  retire() {
    this.audio?.pause();
    if (this.songAddress) URL.revokeObjectURL(this.songAddress);
    super.retire();
  }
  // The play button is a nest. A wire runs from it to a twig standing at the far end.
  reshape() {
    const x = this.width - 56;
    this.dress(
      "nest",
      [
        nest(circle(30, 46, 23), { rim: 5, seed: this.number, clean: { kind: "button" } }),
        branch({
          from: [x, 78],
          to: [x + 3, 32],
          thick: [2.5, 1.5],
          bend: 1.2,
          twigs: 2,
          seed: this.number,
          haze: false,
          clean: { shape: circle(x + 2, 54, 6), kind: "tile", tint: "tile" }
        })
      ],
      this.host,
      this.width,
      this.height,
      [
        { name: "bird-press", pieces: [{ shape: circle(30, 46, 23), rim: 5, cove: 7, deep: 1.25, drop: 0 }] },
        { name: "bird-mark", pieces: [{ shape: circle(30, 46, 23), rim: 5, cove: 7, drop: 0, tint: "on" }] }
      ]
    );
    this.focusRing(circle(30, 46, 23), 5);
    place(this.seek, 66, 14, this.width - 128, 70);
    this.relayout = true;
  }
  read() {
    return this.playing ? 1 : 0;
  }
  get now() {
    return this.goal ?? (this.audio ? this.audio.currentTime : 0);
  }
  // Only the length of the song is read before anybody presses play.
  async load() {
    if (this.loading) return this.loading;
    return this.loading = (async () => {
      let src = this.el.dataset.src;
      if (!src) return;
      const audio = this.audio = new Audio();
      audio.preload = "metadata";
      if (src.startsWith("data:"))
        try {
          src = this.songAddress = URL.createObjectURL(await (await fetch(src)).blob());
        } catch {
        }
      if (/^(data|blob):/.test(this.el.dataset.src) || new URL(src, location.href).protocol !== "file:") this.hear(src);
      const known = () => {
        if (isFinite(audio.duration) && audio.duration > 0) {
          this.duration = audio.duration;
          this.seek.max = Math.round(audio.duration);
          this.shownTime = "";
        }
      };
      audio.addEventListener("loadedmetadata", known);
      audio.addEventListener("durationchange", known);
      audio.addEventListener("seeked", () => {
        this.goal = void 0;
      });
      audio.addEventListener("ended", () => {
        this.playing = false;
        fire(this.el, "ended", { time: this.duration });
        audio.currentTime = 0;
      });
      audio.addEventListener("error", () => console.warn("Bird UI: the song in data-src could not be loaded."));
      audio.src = src;
    })();
  }
  /* The birds know the song before it plays: it is decoded and listened to in the background, well ahead of the first press.
     Playing then only starts the sound. A song that may not be read, from another site for example, gets a simple swaying. */
  async hear(src) {
    try {
      const bytes = await (await fetch(src)).arrayBuffer();
      await new Promise((done) => setTimeout(done, 600));
      const Quiet = window.OfflineAudioContext || window.webkitOfflineAudioContext, song = await new Quiet(1, 1, SONG.sample).decodeAudioData(bytes), samples = song.getChannelData(0).slice(), other = song.numberOfChannels > 1 ? song.getChannelData(1) : null;
      if (other)
        for (let i = 0; i < samples.length && !this.retired; i++) {
          samples[i] = (samples[i] + other[i]) / 2;
          if (i % 2e5 === 199999) await new Promise((done) => setTimeout(done));
        }
      if (this.retired) return;
      this.kit.job(this, "song", {
        order: 2,
        kind: "song",
        data: () => ({ samples }),
        done: (heard) => {
          this.heard = heard;
          this.range = null;
        }
      });
    } catch {
    }
  }
  async play() {
    this.playing = true;
    fire(this.el, "play", { time: this.now });
    await this.load();
    if (!this.audio || !this.playing) {
      this.playing = !!this.audio && this.playing;
      return;
    }
    try {
      await this.audio.play();
    } catch (error) {
      if (error.name !== "AbortError") {
        this.playing = false;
        fire(this.el, "pause", { time: this.now });
      }
    }
  }
  pause() {
    this.playing = false;
    this.audio?.pause();
    fire(this.el, "pause", { time: this.now });
  }
  jump(time) {
    if (!this.duration || !this.audio) return;
    const t = clamp(time, 0, this.duration - 0.05);
    this.goal = t;
    this.audio.currentTime = t;
    this.seek.value = Math.round(t);
    fire(this.el, "seek", { time: t });
  }
  show(playing) {
    this.icon.innerHTML = playing ? '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"><path d="M6.2 5v10M13.8 5v10"/></svg>' : '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M5 3.6v12.8a1 1 0 0 0 1.5.86l10.6-6.4a1 1 0 0 0 0-1.72L6.5 2.74A1 1 0 0 0 5 3.6z"/></svg>';
    this.mark(0, playing);
    this.el.setAttribute("aria-pressed", !!playing);
    this.el.setAttribute("aria-label", (playing ? "Pause " : "Play ") + this.title);
    const long = this.unit > 28 ? 10 : 0, x0 = 76 + long, x1 = this.width - 72 - long * 0.4, n = Math.max(4, Math.round((x1 - x0) / this.gap(0.62)));
    this.x0 = x0;
    this.x1 = x1;
    this.settle(
      Array.from({ length: n + 1 }, (_, i) => this.spot("w" + i, mix(x0, x1, i / n), 60, { glue: true, h: this.level[i] || 0 })),
      this.options()
    );
  }
  // How loud each bird's part of the sound is right now, low notes on the left, 0 to 1.
  listen(n) {
    const heard = this.heard, B = SONG.bands, frames = heard ? heard.length / B : 0;
    if (!frames) return Array.from({ length: n }, (_, i) => 0.35 + 0.35 * Math.sin(this.kit.flock.time * (2 + i * 0.13) + i * 1.7));
    const part = (f2, i) => {
      const a = i / n * B, b = (i + 1) / n * B;
      let sum = 0, all = 0;
      for (let k = Math.floor(a); k < b; k++) {
        const w = Math.min(k + 1, b) - Math.max(k, a);
        sum += heard[f2 * B + k] * w;
        all += w;
      }
      return sum / all / 255;
    };
    if (this.range?.length !== n)
      this.range = Array.from({ length: n }, (_, i) => {
        const all = [];
        for (let f2 = 0; f2 < frames; f2 += 5) all.push(part(f2, i));
        all.sort((a, b) => a - b);
        return [all[Math.floor(all.length * 0.12)], all[Math.floor(all.length * 0.97)]];
      });
    const at = clamp(this.now * SONG.rate, 0, frames - 1.001), f = Math.floor(at);
    return this.range.map(([low, high], i) => {
      const v = mix(part(f, i), part(f + 1, i), at - f);
      return clamp((v - low) / Math.max(high - low, 0.12), 0, 1) * mix(0.45, 1, Math.min(1, v * 2.2));
    });
  }
  update(dt) {
    super.update(dt);
    if (this.visible && this.kit.drawn && !this.loading) this.load();
    const s = this.spots;
    if (!s) return;
    const still = this.kit.flock.reduced, now = this.now;
    const clock = (t) => Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0"), text = clock(now) + "|" + clock(this.duration);
    if (text !== this.shownTime) {
      this.shownTime = text;
      const [a, b] = text.split("|");
      this.clock.firstChild.textContent = a;
      this.clock.lastChild.textContent = b;
      if (!this.dragging) this.seek.value = Math.round(now);
      this.seek.setAttribute("aria-valuetext", `${a} of ${b}`);
    }
    const n = s.length, loud = this.playing && this.visible ? this.listen(n) : null;
    let moving = this.shownStyle !== this.kit.styleName;
    this.shownStyle = this.kit.styleName;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), sag = this.kit.styleName === "clean" ? 8.9 : -3.5 * Math.sin(t * Math.PI), around = loud ? (loud[Math.max(i - 1, 0)] + 2 * loud[i] + loud[Math.min(i + 1, n - 1)]) / 4 : 0, goal = sag + (loud ? around * 30 - 4 : 0), old = this.level[i] ?? goal;
      let v = sag;
      if (!still) {
        const w = goal > old ? 15 : 9, x2 = old - goal, j = ((this.speed[i] ||= 0) + w * x2) * dt, d = Math.exp(-w * dt);
        v = goal + (x2 + j) * d;
        this.speed[i] = (this.speed[i] - w * j) * d;
        if (Math.abs(v - goal) < 0.05 && !loud) {
          v = goal;
          this.speed[i] = 0;
        }
      }
      if (v !== old) moving = true;
      this.level[i] = v;
      s[i].h = v;
      s[i].ground = Math.max(sag, 0);
    }
    const share = this.duration ? now / this.duration : 0;
    if (moving || loud) this.kit.lively = true;
    if (!moving && share === this.shownShare && this.drawnWidth === this.width) return;
    this.shownShare = share;
    this.drawnWidth = this.width;
    const points = [[this.x0 - 19, 54], ...s.map((p2) => [p2.x, p2.y - p2.h * COS_VIEW + 1]), [this.x1 + 18, 54]];
    let path = `M${points[0]}`;
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[Math.max(i - 1, 0)], b = points[i], c = points[i + 1], d = points[Math.min(i + 2, points.length - 1)];
      path += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)},${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (d[0] - b[0]) / 6).toFixed(1)},${(c[1] - (d[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)},${c[1].toFixed(1)}`;
    }
    const x = mix(points[0][0], points[points.length - 1][0], share);
    let k = 0;
    while (k < points.length - 2 && points[k + 1][0] < x) k++;
    const p = points[k], q = points[k + 1], u = clamp((x - p[0]) / (q[0] - p[0]), 0, 1);
    this.wire.setAttribute("d", path);
    this.played.setAttribute("d", path);
    if (this.kit.styleName === "clean") {
      this.shadeLine.setAttribute("d", path);
      this.shineLine.setAttribute("d", path);
    }
    this.played.setAttribute("stroke-dasharray", `${(share * 100).toFixed(2)} 200`);
    this.bead.setAttribute("cx", x.toFixed(1));
    this.bead.setAttribute("cy", mix(p[1], q[1], u * u * (3 - 2 * u)).toFixed(1));
  }
};
var Carried = class extends Control {
  makeFace(className, x, y, w, h) {
    this.cast = make("span", "bird-cast", this.host);
    this.host.insertBefore(this.cast, this.el);
    place(this.cast, x, y, w, h);
    this.face = make("span", "bird-face " + className, this.host);
    this.words = make("span", "bird-face-words", this.face);
    this.face.setAttribute("aria-hidden", "true");
    this.host.insertBefore(this.face, this.el);
    this.fx = x;
    this.fy = y;
    this.fw = w;
    this.fh = h;
    place(this.face, x, y, w, h);
    this.pose = { x: 0, h: 0, tilt: 0, alpha: 1 };
    this.phase = "home";
    this.clock = 0;
  }
  lifted(up) {
    if (up === this.up) return;
    this.up = up;
    if (up) this.kit.sky.appendChild(this.face);
    else {
      this.host.insertBefore(this.face, this.el);
      place(this.face, this.fx, this.fy, this.fw, this.fh);
    }
  }
  hold(grips, flying) {
    const p = this.pose, a = p.tilt, cx = this.fw / 2, cy = this.fh / 2;
    for (const s of this.spots || []) {
      const g = grips[s.key];
      if (!g) continue;
      const gx = g[0] - cx, gy = g[1] - cy;
      s.x = this.fx + cx + p.x + gx * Math.cos(a) - gy * Math.sin(a);
      s.y = this.fy + cy + gy * Math.cos(a);
      s.h = p.h - gx * Math.sin(a) / COS_VIEW;
      s.fly = flying;
      if (flying) {
        s.yaw = this.heading || 0;
        this.kit.lively = true;
      }
    }
  }
  drawFace() {
    const p = this.pose, t = `translate(${p.x.toFixed(2)}px,${(-p.h * COS_VIEW).toFixed(2)}px) rotate(${p.tilt.toFixed(4)}rad) scale(${(1 + p.h * 4e-4).toFixed(4)})`, key = t + p.alpha;
    if (this.up) {
      this.face.style.left = this.x + this.fx - this.kit.flock.view.left + "px";
      this.face.style.top = this.y + this.fy - this.kit.flock.view.top + "px";
    }
    if (key !== this.drawn) {
      this.drawn = key;
      this.face.style.transform = p.h || p.x || p.tilt ? t : "none";
      this.face.style.opacity = p.alpha;
      this.cast.style.transform = `translate(${(p.x + p.h * 0.4).toFixed(1)}px,${(p.h * 0.1 * SIN_VIEW).toFixed(1)}px)`;
      this.cast.style.opacity = clamp(p.h / 14, 0, 1) * clamp(1 - p.h / 520, 0, 1) * p.alpha;
    }
  }
  // Height at which the face is above the top edge of the window.
  get outOfSight() {
    return (Math.max(0, this.y - this.kit.flock.view.top) + this.height + 90) / COS_VIEW;
  }
};
var Hold = class extends Carried {
  constructor(kit2, el) {
    const text = el.textContent.trim(), w = +el.dataset.width || 256;
    super(kit2, el, w, 76);
    el.type = "button";
    const shape = roundRect(0, 0, w, 60, 30);
    this.trace = make("span", "bird-trace", this.host);
    place(this.trace, 0, 8, w, 60);
    this.makeFace("bird-hold-face", 0, 8, w, 60);
    this.dress("face", [nest(shape, { rim: 6, seed: this.number, clean: { kind: "button" } })], this.face, w, 60, [
      { name: "bird-press", pieces: [{ shape, rim: 6, deep: 1.15, drop: 0 }] },
      filled(shape, 6, { tint: "danger" })
    ]);
    this.charge = this.lines.face.querySelector(".bird-mark");
    this.focusRing(roundRect(0, 8, w, 60, 30));
    this.words.textContent = text;
    this.held = false;
    this.progress = 0;
    this.el.setAttribute("aria-description", "Press and hold until the birds have filled the button");
    const start = () => {
      if (!el.disabled && this.phase === "home") this.held = true;
    }, stop = () => {
      this.held = false;
    };
    this.on(el, "pointerdown", (e) => {
      if (e.button) return;
      try {
        el.setPointerCapture(e.pointerId);
      } catch {
      }
      start();
    });
    for (const t of ["pointerup", "pointercancel", "blur", "lostpointercapture"]) this.on(el, t, stop);
    this.on(el, "keydown", (e) => {
      if ((e.key === " " || e.key === "Enter") && !e.repeat) start();
      if (e.key === " " || e.key === "Enter") e.preventDefault();
    });
    this.on(el, "keyup", stop);
    this.on(el, "contextmenu", (e) => e.preventDefault());
  }
  read() {
    const n = this.phase === "home" ? Math.round(this.progress * 40) : this.phase === "gone" ? 0 : 40;
    return n;
  }
  show(n, before) {
    const each = Math.floor((this.fw - 52) / this.gap(0.6)), spots = [];
    this.grips = {};
    for (let i = 0; i <= each; i++)
      for (const row of [0, 1]) {
        const t = (i + row * 0.5) / (each + 0.5);
        if (t * 39 + 1 > n) continue;
        const key = "b" + row + i, g = [26 + t * (this.fw - 52), row ? this.fh + 4 : -2];
        this.grips[key] = g;
        spots.push(this.spot(key, 0, 0, { glue: true }));
      }
    this.spots = spots;
    this.hold(this.grips, this.pose.h > 3);
    this.settle(spots, this.options(this.phase === "home" ? { quick: 1 } : {}));
  }
  update(dt) {
    super.update(dt);
    const p = this.pose, still = this.kit.flock.reduced;
    this.clock += dt;
    const to = (phase) => {
      this.phase = phase;
      this.clock = 0;
      this.trace.style.opacity = phase === "home" || phase === "grab" ? 0 : 1;
    };
    if (this.phase === "home") {
      this.progress = clamp(this.progress + (this.held ? dt / 1.4 : -dt / 0.4), 0, 1);
      if (this.progress >= 1) {
        this.held = false;
        to("grab");
        fire(this.el, "confirm", { value: this.el.value });
        this.el.setAttribute("aria-busy", "true");
      }
    } else if (this.phase === "grab") {
      if (this.clock > (still ? 0.1 : 0.42)) {
        to("leave");
        this.way = Math.random() < 0.5 ? -1 : 1;
        this.top = this.outOfSight;
        this.heading = this.way * 1.2;
        if (!still) this.lifted(true);
      }
    } else if (this.phase === "leave") {
      const T = clamp(0.95 + this.top / 1800, 1, 1.6), t = clamp(this.clock / T, 0, 1);
      if (still) p.alpha = 1 - t;
      else {
        p.h = this.top * Math.pow(t, 2.1);
        p.x = this.way * 190 * Math.pow(t, 2);
        p.tilt = this.way * 0.1 * Math.sin(t * 5) * (1 - t * 0.4);
      }
      if (t >= 1) {
        to("away");
        this.progress = 0;
      }
    } else if (this.phase === "away") {
      if (this.clock > 1.1) {
        to("back");
        this.way = -this.way;
        this.heading = -this.way * 0.9;
        this.top = this.outOfSight;
      }
    } else if (this.phase === "back") {
      const T = clamp(0.95 + this.top / 1900, 1, 1.6), t = clamp(this.clock / T, 0, 1), left = Math.pow(1 - t, 2.2);
      if (still) p.alpha = t;
      else {
        p.h = this.top * left;
        p.x = this.way * 170 * Math.pow(1 - t, 2.4);
        p.tilt = this.way * 0.07 * Math.sin((1 - t) * 6) * (1 - t);
      }
      if (t >= 1) {
        p.h = p.x = p.tilt = 0;
        p.alpha = 1;
        this.lifted(false);
        to("home");
        this.el.removeAttribute("aria-busy");
      }
    }
    const done = this.phase === "home" ? this.progress : this.phase === "back" ? 0 : 1;
    if (done !== this.charged) {
      this.charged = done;
      this.charge.style.clipPath = `inset(-3px ${((1 - done) * 100).toFixed(1)}% -3px -3px round 30px)`;
      this.charge.style.opacity = done ? 1 : 0;
      this.lines.face.classList.toggle("is-pressed", done > 0);
    }
    if (this.spots) {
      const yaws = this.phase === "home" || this.phase === "grab";
      this.hold(this.grips, p.h > 3);
      if (yaws) this.kit.lively = this.kit.lively || this.held;
    }
    this.drawFace();
  }
};
var Card = class extends Carried {
  constructor(kit2, el) {
    super(kit2, el, 380, 128);
    this.width = this.fit();
    this.size();
    el.type = "button";
    el.classList.add("bird-native-card");
    this.notes = [...el.querySelectorAll("[data-note]")];
    if (!this.notes.length) this.notes = [el.cloneNode(true)];
    this.index = 0;
    this.makeFace("bird-card-face", 10, 30, this.width - 20, 92);
    this.reshape();
    this.write();
    this.on(el, "pointerdown", (e) => {
      if (e.button || el.disabled || this.phase !== "home") return;
      const x = e.clientX / kit2.scale;
      this.grab = { x, id: e.pointerId, speed: 0, last: x, at: e.timeStamp };
      el.setPointerCapture(e.pointerId);
    });
    this.on(el, "pointermove", (e) => {
      const g = this.grab;
      if (!g || g.id !== e.pointerId) return;
      const x = e.clientX / kit2.scale, dt = Math.max(e.timeStamp - g.at, 1);
      g.speed = mix(g.speed, (x - g.last) / dt, 0.4);
      g.last = x;
      g.at = e.timeStamp;
      this.pull = x - g.x;
      if (Math.abs(this.pull) > 5) this.swiped = true;
    });
    const end = (e) => {
      const g = this.grab;
      if (!g) return;
      this.grab = null;
      if (e.type === "pointerup" && (Math.abs(this.pull) > 90 || Math.abs(g.speed) > 0.55 && Math.abs(this.pull) > 18))
        this.dismiss(Math.sign(this.pull));
      else if (e.type !== "pointerup") this.swiped = false;
      this.pull = 0;
    };
    this.on(el, "pointerup", end);
    this.on(el, "pointercancel", end);
    this.on(el, "click", () => {
      if (this.swiped) {
        this.swiped = false;
        return;
      }
      this.dismiss(Math.random() < 0.5 ? -1 : 1);
    });
    this.on(el, "keydown", (e) => {
      const way = { ArrowLeft: -1, ArrowRight: 1, Delete: 1, Backspace: -1 }[e.key];
      if (way) {
        e.preventDefault();
        this.dismiss(way);
      }
    });
    this.pull = 0;
  }
  fit() {
    return Math.round(clamp(this.space - 24 || 344, 240, 344));
  }
  // A card tied to a branch. The birds sit on the branch and carry both.
  reshape() {
    this.fw = this.width - 20;
    place(this.face, this.fx, this.fy, this.fw, this.fh);
    place(this.cast, this.fx, this.fy, this.fw, this.fh);
    this.dress(
      "face",
      [
        branch({
          from: [-13, -3],
          to: [this.fw + 13, -4],
          thick: [3.7, 2.2],
          bend: 1.6,
          twigs: 4,
          seed: this.number,
          ties: [0.16, 0.84],
          clean: { shape: roundRect(4, 0, this.fw - 8, this.fh - 5, 13), rim: 5, cove: 5, tint: "face" }
        })
      ],
      this.face,
      this.fw,
      this.fh
    );
    this.focusRing(roundRect(0, 4, this.width, 122, 22), 0);
  }
  write() {
    const note = this.notes[this.index % this.notes.length];
    this.words.innerHTML = note.innerHTML;
    this.el.setAttribute("aria-label", "Dismiss notification. " + note.textContent.replace(/\s+/g, " ").trim());
  }
  dismiss(way) {
    if (this.phase !== "home" || this.el.disabled) return;
    this.phase = "leave";
    this.clock = 0;
    this.way = way;
    this.startX = this.pose.x;
    this.startH = this.pose.h;
    this.heading = way * 1.35;
    fire(this.el, "dismiss", { direction: way < 0 ? "left" : "right", index: this.index % this.notes.length });
  }
  read() {
    return 1;
  }
  show() {
    const n = Math.max(4, Math.round((this.fw - 20) / this.gap(1.5))), spots = [];
    this.grips = {};
    for (let i = 0; i < n; i++) {
      const x = 10 + (i + 0.5 + jitter(i) * 0.22) / n * (this.fw - 20);
      this.grips["n" + i] = [x, -3];
      spots.push(this.spot("n" + i, 0, 0, { glue: true }));
    }
    this.rest = spots.map((s) => s.yaw);
    this.spots = spots;
    this.hold(this.grips, this.pose.h > 3);
    this.settle(spots, this.options());
  }
  update(dt) {
    super.update(dt);
    const p = this.pose, { view, reduced: still } = this.kit.flock;
    this.clock += dt;
    const run = (this.way > 0 ? view.width - (this.x - view.left) : this.x - view.left + this.width) + 80;
    if (this.phase === "home") {
      if (!still) {
        p.x = this.grab ? this.pull : follow(p.x, 0, 16, dt);
        p.h = this.grab ? follow(p.h, Math.min(Math.abs(this.pull) * 0.32, 34), 18, dt) : follow(p.h, 0, 16, dt);
        p.tilt = follow(p.tilt, this.grab ? clamp(this.pull * 6e-4, -0.07, 0.07) : 0, 16, dt);
        if (Math.abs(p.x) + p.h < 0.15) p.x = p.h = p.tilt = 0;
        if (p.h > 3) this.heading = p.x > 0 ? 1.2 : -1.2;
      }
      this.lifted(p.h > 0);
    } else if (this.phase === "leave") {
      this.lifted(true);
      const T = clamp(0.65 + run / 1700, 0.8, 1.6), t = clamp(this.clock / T, 0, 1);
      if (still) p.alpha = 1 - t;
      else {
        p.x = this.startX + this.way * run * (0.18 * t + 0.82 * Math.pow(t, 2.2));
        p.h = this.startH + 130 * ease(0, 0.8, t) + 60 * t * t;
        p.tilt = this.way * (0.07 * (1 - t) + 0.05 * Math.sin(t * 6));
      }
      if (t >= 1) {
        this.phase = "away";
        this.clock = 0;
      }
    } else if (this.phase === "away") {
      if (this.clock > 0.45) {
        this.index++;
        this.write();
        fire(this.el, "arrive", { index: this.index % this.notes.length });
        this.phase = "back";
        this.clock = 0;
        this.way = -this.way;
        this.heading = -this.way * 1.25;
      }
    } else if (this.phase === "back") {
      const T = clamp(0.75 + run / 1600, 0.9, 1.7), t = clamp(this.clock / T, 0, 1);
      if (still) {
        p.x = p.h = p.tilt = 0;
        p.alpha = t;
      } else {
        p.x = this.way * run * Math.pow(1 - t, 2.3);
        p.h = 170 * Math.pow(1 - t, 1.5) * (1 - 0.3 * Math.sin(t * Math.PI));
        p.tilt = this.way * 0.05 * Math.sin((1 - t) * 7) * (1 - t);
      }
      if (t >= 1) {
        p.x = p.h = p.tilt = 0;
        p.alpha = 1;
        this.phase = "home";
      }
    }
    if (this.spots) {
      this.hold(this.grips, p.h > 3);
      if (p.h <= 3)
        this.spots.forEach((s, i) => {
          s.yaw = this.rest[i];
        });
    }
    this.drawFace();
  }
};
var Flocks = class extends Control {
  constructor(kit2, box) {
    const radios = [...box.querySelectorAll("input[type=radio]")];
    super(kit2, box, 640, 116);
    this.host.classList.add("is-many");
    box.classList.remove("bird-native");
    this.radios = radios;
    Object.assign(box.style, { position: "absolute", inset: 0, margin: 0, padding: 0, border: 0 });
    if (!box.getAttribute("role")) box.setAttribute("role", "radiogroup");
    this.width = this.fit();
    this.size();
    this.moss = make("span", "bird-moss is-round", this.host);
    this.host.insertBefore(this.moss, box);
    this.parts = radios.map((r) => {
      const label = r.closest("label"), text = label.textContent.trim();
      label.textContent = "";
      label.className = "bird-flock-part";
      r.classList.add("bird-native");
      label.appendChild(r);
      make("span", "bird-flock-name", label).textContent = text;
      if (themeName(r.value) === kit2.themeName) r.checked = true;
      return label;
    });
    this.reshape();
    this.on(box, "change", (e) => {
      if (e.target.name && radios.includes(e.target)) kit2.theme(e.target.value);
    });
  }
  fit() {
    const n = this.radios.length, room = this.space - 24 || 640;
    this.across = clamp(Math.floor(room / 96), 2, n);
    if (this.across < n) this.across = Math.ceil(n / Math.ceil(n / this.across));
    this.part = Math.floor(clamp(room / this.across, 84, 122));
    this.height = Math.ceil(n / this.across) * 130 - 16;
    return this.part * this.across;
  }
  corner(i) {
    return [(i % this.across + 0.5) * this.part, 38 + Math.floor(i / this.across) * 130];
  }
  reshape() {
    this.size();
    this.dress(
      "nest",
      this.radios.map((r, i) => nest(circle(...this.corner(i), 31), { rim: 5.5, seed: this.number * 3 + i })),
      this.host,
      this.width,
      this.height,
      this.radios.map((r, i) => filled(circle(...this.corner(i), 31), 5.5))
    );
    this.parts.forEach((p, i) => {
      const [x, y] = this.corner(i);
      place(p, x - this.part / 2, y - 38, this.part, 114);
    });
  }
  read() {
    return this.radios.findIndex((r) => r.checked);
  }
  get disabled() {
    return this.radios.every((r) => r.disabled);
  }
  show(index, before) {
    this.parts.forEach((p, i) => {
      p.classList.toggle("is-on", i === index);
      this.mark(i, i === index);
    });
    let picked = false;
    const spots = [], places = {
      1: [[0, 0]],
      2: [
        [-9, -7],
        [9, 5]
      ],
      3: [
        [-11, -7],
        [11, -6],
        [0, 6]
      ],
      4: [
        [0, -13],
        [-13, -2],
        [13, -1],
        [0, 9]
      ]
    };
    this.radios.forEach((r, i) => {
      const theme = THEMES[themeName(r.value)], [cx, cy] = this.corner(i);
      theme.sample.forEach((species, k) => {
        const [x, y] = places[theme.sample.length][k], j = jitter(i * 7 + k);
        spots.push(
          this.spot(i + "." + k, cx + x, cy + y + theme.room * 0.36, {
            species,
            yaw: (k % 2 ? -1 : 1) * (theme.ring ? 0.95 : mix(...theme.turn, 0.35 + 0.35 * Math.abs(j)))
          })
        );
      });
    });
    if (index >= 0) {
      const [x, y] = this.corner(index);
      place(this.moss, x - 31, y - 31, 62, 62);
      this.moss.style.opacity = 1;
      if (before !== void 0 && before !== index) {
        this.sow(this.pinch(x, y + 6, 19, 16));
        picked = true;
      }
    }
    this.settle(spots, this.flockOptions ? (this.flockOptions = null, {}) : {});
    if (picked) this.invite((b) => b.spot.key.startsWith(index + "."));
  }
};
var Styles = class extends Control {
  constructor(kit2, box) {
    const radios = [...box.querySelectorAll("input[type=radio]")].slice(0, 2);
    super(kit2, box, 256, 54);
    this.radios = radios;
    box.classList.remove("bird-native");
    Object.assign(box.style, { position: "absolute", inset: 0, margin: 0, padding: 0, border: 0 });
    if (!box.getAttribute("role")) box.setAttribute("role", "radiogroup");
    this.addNest(roundRect(74, 0, 108, 54, 27), 5, [
      { name: "bird-thumb", pieces: [{ shape: circle(101, 27, 22), kind: "tile", tint: "tileOn" }] }
    ]);
    this.pad = make("span", "bird-pad", this.host);
    this.host.insertBefore(this.pad, box);
    place(this.pad, 74, 0, 54, 54);
    this.parts = radios.map((r, i) => {
      const label = r.closest("label"), text = label.textContent.trim();
      label.textContent = "";
      label.className = "bird-style-part" + (i ? " is-second" : "");
      place(label, i * 128, 0, 128, 54);
      r.classList.add("bird-native");
      label.appendChild(r);
      make("span", "bird-flock-name", label).textContent = text;
      if (styleName(r.value) === kit2.styleName) r.checked = true;
      return label;
    });
    this.on(box, "change", (e) => {
      if (radios.includes(e.target)) kit2.style(e.target.value);
    });
  }
  read() {
    return this.radios.findIndex((r) => r.checked);
  }
  get disabled() {
    return this.radios.every((r) => r.disabled);
  }
  show(index) {
    this.parts.forEach((p, i) => p.classList.toggle("is-on", i === index));
    const x = index > 0 ? 54 : 0, cx = 101 + x;
    this.lines.nest.querySelector(".bird-thumb").style.transform = this.pad.style.transform = `translateX(${x}px)`;
    if (this.changed) this.sow(this.pinch(cx, 31, 19, 22));
    this.settle(this.huddle(index > 0 ? "r" : "l", cx, 27, 22), this.options());
  }
};
var KINDS = {
  toggle: Toggle,
  check: Check,
  radio: Radio,
  slider: Slider,
  segment: Segment,
  password: Password,
  stepper: Stepper,
  rating: Rating,
  like: Like,
  loading: Loading,
  music: Music,
  hold: Hold,
  card: Card,
  flocks: Flocks,
  styles: Styles
};
var BY_TYPE = {
  checkbox: "check",
  radio: "radio",
  range: "slider",
  password: "password",
  number: "stepper",
  progress: "loading",
  button: "hold",
  submit: "hold"
};
var kit = {
  version: "2.0",
  controls: [],
  jobs: [],
  flock: null,
  stage: null,
  themeName: "songbirds",
  themes: Object.keys(THEMES),
  styleName: "nest",
  styles: STYLES,
  quality: 3,
  scale: 1,
  // the size of the controls, and what getBoundingClientRect makes of it: older browsers leave a zoom out
  reported: 1,
  thrift: 1,
  lively: false,
  // quality: 3 full, 2 simpler shadows and slightly smaller flocks, 1 the least
  start(options = {}) {
    const { theme = "songbirds", style = "nest", shy = true, size = "auto", root = document } = options;
    if (!this.flock) {
      this.addSheet();
      this.hire();
      const flock = this.flock = new Flock(), { signal } = this.life = new AbortController();
      flock.shy = !!shy;
      flock.watch(signal);
      this.sky = make("div", "bird-sky", document.body);
      this.sky.setAttribute("aria-hidden", "true");
      this.calm = matchMedia("(prefers-reduced-motion: reduce)");
      this.system = matchMedia("(prefers-color-scheme: dark)");
      this.system.addEventListener(
        "change",
        () => {
          if (this.wanted === "auto") this.theme("auto");
        },
        { signal }
      );
      this.narrow = matchMedia("(max-width: 480px)");
      this.narrow.addEventListener("change", () => this.size(this.wantedSize), { signal });
      const seen = () => {
        this.lastTouch = this.flock.time;
      };
      addEventListener(
        "pointermove",
        (e) => {
          const p = this.flock.pointer;
          p.cx = e.clientX;
          p.cy = e.clientY;
          p.moved = this.flock.time;
          seen();
        },
        { passive: true, signal }
      );
      addEventListener("keydown", seen, { signal });
      document.addEventListener(
        "pointerleave",
        () => {
          this.flock.pointer.moved = -9;
        },
        { signal }
      );
      this.wanted = theme;
      this.styleName = document.documentElement.dataset.birdStyle = styleName(style);
      this.dressPage(this.resolve(theme));
      this.size(size);
      const remeasure = () => {
        this.dirty = this.refit = true;
      };
      addEventListener("resize", remeasure, { signal });
      this.observer = new ResizeObserver(remeasure);
      this.observer.observe(document.body);
      this.dirty = true;
      this.last = this.lastDraw = this.lastStep = performance.now();
      this.lastTouch = 0;
      this.count = 0;
      this.starting = true;
      this.next = requestAnimationFrame((t) => this.frame(t));
      setTimeout(() => {
        if (this.flock !== flock) return;
        this.starting = false;
        try {
          this.stage = new Stage(this.flock);
        } catch (error) {
          console.warn("Bird UI: no WebGL here, the controls work without birds.");
          document.documentElement.classList.add("bird-none");
          return;
        }
        this.dirty = true;
        this.stage.build();
      });
    } else {
      if (options.theme !== void 0) this.theme(theme);
      if (options.style !== void 0) this.style(style);
      if (options.shy !== void 0) this.shy(shy);
      if (options.size !== void 0) this.size(size);
    }
    this.refresh(root);
    return this;
  },
  // Sends everybody home: the canvas, the nests and the listeners go, the plain controls stay with their values.
  stop() {
    if (!this.flock) return this;
    this.life.abort();
    this.observer.disconnect();
    cancelAnimationFrame(this.next);
    clearTimeout(this.swapping);
    for (const c of [...this.controls]) c.retire();
    this.stage?.dispose();
    this.sky.remove();
    this.dropSheet();
    this.dismissHelpers();
    const root = document.documentElement;
    for (const name of [...root.style]) if (name.startsWith("--bird-")) root.style.removeProperty(name);
    for (const name of ["birdTheme", "birdStyle", "birdSwap"]) delete root.dataset[name];
    root.classList.remove("bird-none");
    Object.assign(this, {
      controls: [],
      jobs: [],
      flock: null,
      stage: null,
      drawn: false,
      quality: 3,
      scale: 1,
      reported: 1,
      thrift: 1,
      lively: false,
      judged: 0
    });
    return this;
  },
  // A constructed sheet is allowed even where a page forbids style elements.
  addSheet() {
    try {
      this.sheet = new CSSStyleSheet();
      this.sheet.replaceSync(kit_default);
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, this.sheet];
    } catch {
      this.sheet = document.head.appendChild(Object.assign(document.createElement("style"), { textContent: kit_default }));
    }
  },
  dropSheet() {
    if (this.sheet instanceof CSSStyleSheet) document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== this.sheet);
    else this.sheet.remove();
  },
  // Shy birds keep away from a mouse that comes close. With no argument it returns whether they are.
  shy(on) {
    if (on === void 0) return !!this.flock?.shy;
    if (this.flock) this.flock.shy = !!on;
    return this;
  },
  /* How large everything is: 1 is the size the kit was drawn for. 'auto' makes it smaller on narrow screens. Text keeps its size
     and what a finger has to hit stays large enough. */
  size(value) {
    if (value === void 0) return this.scale;
    if (!this.flock) return this;
    this.wantedSize = value;
    let scale = value === "auto" ? this.narrow.matches ? 0.82 : 1 : clamp(+value || 1, 0.6, 1.5);
    if (!CSS.supports("zoom", "0.5")) scale = 1;
    if (scale === this.scale) return this;
    this.scale = scale;
    const set = document.documentElement.style;
    for (const [name, length] of [
      ["size", scale],
      ["least-text", scale < 1 ? 16 / scale + "px" : ""],
      ["least-touch", scale < 1 ? 44 / scale + "px" : ""]
    ])
      set.setProperty("--bird-" + name, length);
    const probe = make("span", "bird-ui", document.body);
    probe.style.cssText = "position:absolute;width:100px;height:1px;margin:0";
    this.reported = probe.getBoundingClientRect().width / 100;
    probe.remove();
    this.dirty = this.refit = this.flock.changed = true;
    return this;
  },
  refresh(root = document) {
    const found = [...root.querySelectorAll("[data-birds]")];
    if (root.matches?.("[data-birds]")) found.push(root);
    for (const el of found) {
      if (this.controls.some((c) => c.el === el)) continue;
      const kind = el.dataset.birds || BY_TYPE[el.type || el.tagName.toLowerCase()] || "check";
      if (KINDS[kind]) this.controls.push(new KINDS[kind](this, el));
    }
    this.dirty = true;
    return this;
  },
  resolve(name) {
    return name === "auto" ? this.system.matches ? "crows" : "songbirds" : themeName(name);
  },
  // The colors of the theme, for the kit and for the page around it.
  dressPage(name) {
    const root = document.documentElement;
    this.themeName = name;
    this.flock.theme = THEMES[name];
    this.flock.bag = [];
    root.dataset.birdTheme = name;
    const t = THEMES[name], colors = {
      asleep: "",
      glow: "",
      ...t.css,
      rail: t.clean.glaze,
      "rail-on": t.clean.level || t.clean["on-pool"],
      clay: t.clean.clay,
      ...this.styleName === "clean" ? t.clean : {}
    };
    for (const key in colors) root.style.setProperty("--bird-" + key, colors[key]);
  },
  // Nests or ceramic. Only the containers change: every bird stays where it is and every value stays what it is.
  style(name) {
    if (name === void 0) return this.styleName;
    name = styleName(name);
    if (name === this.styleName) return this;
    this.styleName = name;
    const root = document.documentElement;
    root.dataset.birdStyle = name;
    root.dataset.birdSwap = "";
    clearTimeout(this.swapping);
    this.swapping = setTimeout(() => {
      delete root.dataset.birdSwap;
    }, 420);
    this.dressPage(this.themeName);
    this.flock.changed = true;
    for (const c of this.controls) {
      c.repaint();
      if (c instanceof Styles) for (const r of c.radios) r.checked = styleName(r.value) === name;
    }
    root.dispatchEvent(new CustomEvent("birdstyle", { detail: { style: name } }));
    return this;
  },
  theme(name) {
    if (name === void 0) return this.themeName;
    this.wanted = name;
    name = this.resolve(name);
    if (name === this.themeName) return this;
    this.dressPage(name);
    const flock = this.flock;
    const side = Math.random() < 0.5 ? -1 : 1, kind = flock.chooseKind(""), angle = random(0, TAU), exitAngle = (side > 0 ? 0 : Math.PI) + random(-0.45, 0.45);
    let turn = 4;
    for (const c of this.controls) {
      if (c instanceof Flocks) {
        c.repaint();
        for (const r of c.radios) r.checked = themeName(r.value) === name;
        continue;
      }
      c.changeFlock({ kind, angle, exitAngle, enterSide: -side, grand: true }, c.visible ? turn++ >> 1 : 0);
      c.repaint();
    }
    document.documentElement.dispatchEvent(new CustomEvent("birdtheme", { detail: { theme: name } }));
    return this;
  },
  /* Painting the nests and listening to a song happen in background threads, so they never hold up a frame. Without such
     threads the same work is cut into short pieces and done between frames. order: 0 comes first, 3 waits for a quiet moment. */
  job(owner, name, job) {
    this.drop(owner, name);
    this.jobs.push({ owner, name, ...job });
    this.jobs.sort((a, b) => a.order - b.order);
    this.assign();
  },
  drop(owner, name) {
    this.jobs = this.jobs.filter((j) => j.owner !== owner || j.name !== name);
  },
  hire() {
    this.helpers = [];
    if (typeof Worker === "undefined" || typeof OffscreenCanvas === "undefined") return;
    try {
      this.threadAddress = URL.createObjectURL(new Blob([THREAD()], { type: "text/javascript" }));
      for (let n = navigator.hardwareConcurrency > 5 ? 2 : 1; n > 0; n--) {
        const h = { worker: new Worker(this.threadAddress), job: null };
        h.worker.onmessage = (e) => {
          if (h.job) h.job.result = e.data;
          h.job = null;
          this.assign();
        };
        h.worker.onerror = (e) => {
          e.preventDefault();
          this.dismissHelpers();
        };
        this.helpers.push(h);
      }
    } catch {
      this.dismissHelpers();
    }
  },
  dismissHelpers() {
    for (const h of this.helpers || []) h.worker.terminate();
    this.helpers = [];
    for (const j of this.jobs) if (!j.result) j.sent = false;
    if (this.threadAddress) URL.revokeObjectURL(this.threadAddress);
    this.threadAddress = null;
  },
  assign() {
    for (const h of this.helpers || [])
      if (!h.job) {
        const j = this.jobs.find((j2) => !j2.sent && (j2.order < 3 || this.drawn && this.flock.inAir < 9));
        if (!j) return;
        j.sent = true;
        h.job = j;
        const data = j.kind === "song" ? j.data() : pack(j.data());
        h.worker.postMessage({ kind: j.kind, data }, j.kind === "song" ? [data.samples.buffer] : []);
      }
  },
  // Hang up what is finished, only a little in each frame while birds are flying.
  collect() {
    const flying = this.flock.inAir > 8, end = performance.now() + (!this.drawn ? 9 : flying ? 1.5 : 5);
    let left = !this.drawn ? 99 : flying ? 1 : 4;
    if (this.helpers.length) {
      this.assign();
      while (left-- > 0 && performance.now() < end) {
        const j = this.jobs.find((j2) => j2.result);
        if (!j) return;
        this.jobs = this.jobs.filter((q) => q !== j);
        j.done(j.result);
      }
      return;
    }
    while (this.jobs.length && performance.now() < end) {
      const j = this.jobs[0];
      if (j.order > 2 && (flying || !this.drawn)) return;
      j.work ??= j.kind === "song" ? listenTo(j.data()) : paintOrder(j.data());
      const step = j.work.next();
      if (step.done) {
        this.jobs = this.jobs.filter((q) => q !== j);
        j.done(step.value);
      }
    }
  },
  /* Slow frames make the shadows simpler and the flocks a little smaller. The picture itself always stays sharp. Only frames
     with birds in the air count, compared with the pace of the screen itself: a few late ones in a short time are enough. */
  judge(gap) {
    if (gap > 120 || document.hidden || this.flock.time < 2.5 || !this.helpers.length && this.jobs.some((j) => j.order < 3)) return;
    if (!this.lively && !this.flock.inAir) {
      this.screenPace = Math.min(Math.max(this.screenPace ? mix(this.screenPace, gap, 0.05) : 16.7, 6), 34);
      return;
    }
    if (this.flock.inAir < 8) return;
    const pace = Math.max(this.screenPace || 16.7, 15);
    this.late = (this.late || 0) * 0.985 + (gap > pace * 1.35 ? 1 : 0);
    this.judged = (this.judged || 0) + 1;
    if (this.judged > 20 && this.quality > 1 && this.late > 3.4) this.setQuality(this.quality - 1);
  },
  setQuality(q) {
    this.quality = q;
    this.thrift = [1, 1.32, 1.06, 1][q];
    this.stage.softShadows = q > 2;
    this.stage.samples = q > 1 ? 4 : 2;
    this.stage.light = q < 3;
    this.flock.breath = q > 1;
    this.late = 0;
    this.judged = -40;
  },
  frame(now) {
    this.next = requestAnimationFrame((t) => this.frame(t));
    const gap = now - this.last, dt = clamp(gap / 1e3, 0, 0.05), flock = this.flock, stage = this.stage;
    this.last = now;
    this.count++;
    this.collect();
    let moved = false;
    if (stage) {
      if (this.dirty) stage.measure();
      moved = stage.place();
    }
    if (this.dirty || this.count % 10 === 0) {
      this.controls = this.controls.filter((c) => {
        if (c.host.isConnected) return true;
        c.retire();
        return false;
      });
      for (const c of this.controls) c.measure();
    }
    this.dirty = false;
    flock.reduced = this.calm.matches;
    const { scale } = this;
    Object.assign(flock.view, {
      left: window.scrollX / scale,
      top: window.scrollY / scale,
      width: window.innerWidth / scale,
      height: window.innerHeight / scale,
      scale
    });
    const p = flock.pointer;
    if (p.cx !== void 0) {
      p.x = (p.cx + window.scrollX) / scale;
      p.y = (p.cy + window.scrollY) / scale;
    }
    for (const c of this.controls) c.move();
    this.refit = false;
    if (this.starting || stage && !stage.ready) return;
    this.judge(gap);
    this.owed = Math.min((this.owed || 0) + dt, 0.05);
    const rushed = this.lively || flock.busy || moved;
    this.lively = false;
    for (const c of this.controls)
      if (c.shown) c.update(dt);
      else if (c.birds.length) {
        for (const b of c.birds) {
          b.home = null;
          b.mode = "gone";
        }
        c.birds = [];
        c.state = void 0;
      }
    if (rushed || this.lively || flock.changed || now - this.lastStep > 30) {
      flock.pace = flock.time - this.lastTouch > 25 ? 2.5 : 1;
      flock.step(this.owed);
      this.owed = 0;
      this.lastStep = now;
      if (stage && stage.setLight(flock.theme, 1 - Math.exp(-dt * 4.5), this.styleName === "clean" ? 1 : 0, 1 - Math.exp(-dt * 12)))
        flock.changed = this.lively = true;
      if (stage && flock.changed) {
        flock.changed = false;
        stage.draw();
        this.draws = (this.draws || 0) + 1;
      }
    }
    if (!this.drawn && !this.jobs.some((j) => j.order === 0)) {
      this.drawn = true;
      document.documentElement.dispatchEvent(new CustomEvent("birds-ready"));
    }
  }
};

// src/shy.js
var RESTS_AFTER = 1;
var SAME_PLACE = 26;
var MANNER = { radius: 34, share: 0.34, patience: 1.6, bold: 3.5, aloft: 0.55, reach: 34 };
var HOPS = { radius: 26, share: 1, hop: true, bold: 4 };
var MANNERS = {
  radio: HOPS,
  rating: HOPS,
  stepper: HOPS,
  flocks: { ...MANNER, radius: 26, share: 0.12 },
  loading: { ...MANNER, aloft: 1 },
  hold: null,
  // these birds are at work
  card: null,
  title: { radius: 128, share: 1, patience: 5, bold: 0.35, aloft: 0.86, reach: 120 }
};
var mannerOf = (kind) => kind in MANNERS ? MANNERS[kind] : MANNER;
function distanceToWay(x, y, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  return Math.hypot(x - ax - dx * t, y - ay - dy * t);
}
var shyness = {
  // Follows the mouse. Fingers and pens are not feared: there is nothing to see before they touch.
  watch(signal) {
    const p = this.pointer, listen = (target, type, run) => target.addEventListener(type, run, { passive: true, signal });
    Object.assign(p, { mouse: false, pressed: false, stirred: -9, quietUntil: 0, dirX: 0, dirY: 0 });
    listen(window, "pointermove", (e) => {
      p.mouse = e.pointerType === "mouse";
      const dx = e.clientX - (p.lastX ?? e.clientX), dy = e.clientY - (p.lastY ?? e.clientY), far = Math.hypot(dx, dy);
      p.lastX = e.clientX;
      p.lastY = e.clientY;
      if (!far) return;
      p.stirred = this.time;
      p.dirX = mix(p.dirX, dx / far, 0.3);
      p.dirY = mix(p.dirY, dy / far, 0.3);
    });
    listen(window, "pointerdown", () => p.pressed = true);
    for (const type of ["pointerup", "pointercancel", "blur"])
      listen(window, type, () => {
        p.pressed = false;
        p.quietUntil = this.time + 1.4;
      });
    listen(document, "pointerleave", () => p.mouse = false);
  },
  soothe(b) {
    b.beside = b.aloft = b.scare = null;
  },
  // Once per step: decide who is startled and who dares to return.
  watchPointer(dt) {
    const p = this.pointer, now = this.time, since = now - p.stirred, [fromX, fromY] = p.seen ?? [p.x, p.y];
    p.seen = [p.x, p.y];
    if (since > RESTS_AFTER) p.tame ??= [p.lastX ?? -1e4, p.lastY ?? -1e4];
    else if (p.tame && Math.hypot(p.lastX - p.tame[0], p.lastY - p.tame[1]) > SAME_PLACE) p.tame = null;
    const feared = this.shy && !this.reduced && p.mouse && !p.tame && since < RESTS_AFTER, startling = feared && !p.pressed && since < 0.12;
    if (!startling && !this.birds.some((b) => b.scare)) return;
    const near = /* @__PURE__ */ new Map();
    const away = /* @__PURE__ */ new Map();
    for (const b of this.birds) {
      const c = b.home;
      if (!c || !b.spot) continue;
      if (b.scare) {
        away.set(c, (away.get(c) || 0) + 1);
        this.dare(b, feared && c.visible, dt);
        continue;
      }
      if (!startling || !c.visible || b.mode !== "perch" || !c.manner || c.el.dataset.shy === "false") continue;
      const [x, y] = this.onScreen(b), d = distanceToWay(x, y, fromX, fromY, p.x, p.y), m = c.manner;
      if (d > m.radius * 1.3) continue;
      if (b.spot.doze || b.spot.gray || b.spot.tuck) {
        if (b.spot.doze && !b.move && now > (c.peekAt || 0)) {
          c.peekAt = now + random(2.5, 5);
          this.start(b, "peek", random(1.4, 2.2));
        }
        continue;
      }
      if (b.spot.glue && !(c.pause && !c.playing)) continue;
      if (now < (b.boldUntil || 0)) continue;
      const courage = mix(0.75, 1.25, b.seed * 7.13 % 1) * (b.meal > 0 ? 0.45 : 1);
      if (d < m.radius * courage) near.has(c) ? near.get(c).push([d, b]) : near.set(c, [[d, b]]);
    }
    for (const [c, birds] of near) {
      const m = c.manner, room = m.share < 1 ? Math.floor(c.birds.length * m.share) - (away.get(c) || 0) : birds.length;
      if (room < 1) continue;
      birds.sort((a, b) => a[0] - b[0]);
      for (const [d, b] of birds.slice(0, room)) this.startle(b, m, d);
    }
  },
  // The middle of a bird as it is seen on the page.
  onScreen(b) {
    return [b.x, b.z * SIN_VIEW - b.y * COS_VIEW - b.scale * 0.45];
  },
  startle(b, m, distance) {
    const p = this.pointer, delay = distance / m.radius * 0.05 + random(0, 0.05), c = b.home;
    b.meal = 0;
    b.stepX = b.stepZ = 0;
    if (m.hop) {
      const plan2 = this.planFlight("dive", c, {});
      plan2.strength = random(9, 15);
      b.boldUntil = this.time + m.bold + random(0, 1);
      this.send(b, plan2, {});
      return;
    }
    const [x, y] = this.onScreen(b);
    let ux = x - p.x + p.dirX * 8, uy = y - p.y + p.dirY * 8;
    const l = Math.hypot(ux, uy) || 1;
    ux /= l;
    uy /= l;
    b.scare = { since: 0, calm: random(0.12, 0.75) };
    const plan = Object.assign(this.planFlight("scatter", c, {}), { cx: p.x, cz: p.y / SIN_VIEW, strength: m.reach * random(0.5, 1) });
    if (Math.random() < m.aloft) {
      const away = m.reach * random(0.4, 1.1);
      b.aloft = {
        x: b.x + ux * away,
        y: clamp(m.reach * random(0.9, 1.9), 42, 190),
        z: b.z + uy * away / SIN_VIEW,
        radius: clamp(m.reach * random(0.3, 0.7), 14, 70),
        turn: (Math.random() < 0.5 ? -1 : 1) * random(2.2, 3.6),
        angle: random(0, TAU)
      };
    } else b.beside = this.placeBeside(b, ux, uy, m);
    this.send(b, plan, { quick: 0.8, delay: () => delay });
  },
  // A free place on the ground next to the control, never on the label below it.
  placeBeside(b, ux, uy, m) {
    const c = b.home, [px, py] = [this.pointer.x, this.pointer.y];
    let best = null, most = -1;
    for (let i = 0; i < 6; i++) {
      const angle = Math.atan2(uy, ux) + random(-0.7, 0.7), r = m.radius * 1.35 + random(8, 14 + m.reach * 0.6), x = px + Math.cos(angle) * r, y = clamp(py + Math.sin(angle) * r + b.scale * 0.45, c.y - 6, c.y + c.height + 4);
      let free = Math.hypot(x - px, y - py) * 0.6;
      for (const o of c.birds)
        if (o !== b) free = Math.min(free, Math.hypot((o.beside?.[0] ?? o.x) - x, (o.beside?.[2] ?? o.z) * SIN_VIEW - y));
      if (free > most) [best, most] = [[x, 0, y / SIN_VIEW], free];
    }
    return best;
  },
  // A bird that is away waits until its place is clear, or until it is used to the mouse.
  dare(b, feared, dt) {
    const p = this.pointer, m = b.home.manner || MANNER, s = b.scare, home = this.spotWorld(b.home, b.spot);
    s.since += dt;
    const near = Math.hypot(home[0] - p.x, home[2] * SIN_VIEW - home[1] * COS_VIEW - b.scale * 0.45 - p.y) < m.radius * 1.3;
    if (feared && near && s.since < m.patience) return;
    if ((s.calm -= dt) > 0 || s.since < 0.35) return;
    const late = s.since;
    this.soothe(b);
    b.boldUntil = this.time + m.bold * random(0.8, 1.2);
    const plan = this.planFlight(this.chooseKind(""), b.home, { reach: m.reach * 0.6 });
    this.send(b, plan, { quick: late > 0.6 ? 0.2 : 0.6 });
  },
  // Flying loops around a point in the air. Returns the acceleration, for banking into the turn.
  circle(b, dt) {
    const a = b.aloft, [wx, wz] = this.wind(b.x, b.z);
    a.angle += a.turn * dt;
    const goal = [a.x + Math.cos(a.angle) * a.radius, a.y + Math.sin(a.angle * 0.7 + b.seed) * 14, a.z + Math.sin(a.angle) * a.radius], flow = [-Math.sin(a.angle) * a.radius * a.turn, 0, Math.cos(a.angle) * a.radius * a.turn];
    let ax = (goal[0] - b.x) * 26 + (flow[0] - b.vx) * 7 + (b.pushX || 0) * 1500 + wx * 260, ay = (goal[1] - b.y) * 26 - b.vy * 7 + (b.pushY || 0) * 1500, az = (goal[2] - b.z) * 26 + (flow[2] - b.vz) * 7 + (b.pushZ || 0) * 1500 + wz * 260;
    const force = Math.hypot(ax, ay, az), most = 3400;
    if (force > most) [ax, ay, az] = [ax, ay, az].map((v) => v * most / force);
    b.vx += ax * dt;
    b.vy += ay * dt;
    b.vz += az * dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.z += b.vz * dt;
    if (b.y < 8) {
      b.y = 8;
      b.vy = Math.max(b.vy, 0);
    }
    b.flightTime = 1.6;
    b.timeLeft = Math.max(0.6, 1.6 - (b.scare?.since || 0));
    return [ax, az];
  }
};
Object.assign(Flock.prototype, shyness);

// src/title.js
var LETTERS = {
  A: [84, "M0,100L42,0L84,100", "M16,66H68"],
  B: [66, "M0,0V100", "M0,0H38a23.5,23.5 0 0 1 0,47H0", "M38,47a26.5,26.5 0 0 1 0,53H0"],
  C: [84, "M82,22A48,50 0 1 0 82,78"],
  D: [78, "M0,0V100", "M0,0H30a48,50 0 0 1 0,100H0"],
  E: [60, "M60,0H0V100H60", "M0,49H52"],
  F: [58, "M58,0H0V100", "M0,49H50"],
  G: [90, "M84,20A48,50 0 1 0 88,60H54"],
  H: [76, "M0,0V100", "M76,0V100", "M0,49H76"],
  I: [0, "M0,0V100"],
  J: [50, "M50,0V70a25,30 0 0 1 -50,0"],
  K: [72, "M0,0V100", "M70,0L0,62", "M26,40L72,100"],
  L: [56, "M0,0V100H56"],
  M: [96, "M0,100V0L48,70L96,0V100"],
  N: [78, "M0,100V0L78,100V0"],
  O: [96, "M48,0a48,50 0 1 1 0,100a48,50 0 1 1 0,-100"],
  P: [64, "M0,100V0H36a28,28 0 0 1 0,56H0"],
  Q: [96, "M48,0a48,50 0 1 1 0,100a48,50 0 1 1 0,-100", "M60,68L94,104"],
  R: [68, "M0,100V0H38a27,27 0 0 1 0,54H0", "M34,54L68,100"],
  S: [66, "M62,16C52,-6 4,-6 4,25C4,58 64,42 64,74C64,106 8,106 0,80"],
  T: [76, "M0,0H76", "M38,0V100"],
  U: [74, "M0,0V63a37,37 0 0 0 74,0V0"],
  V: [84, "M0,0L42,100L84,0"],
  W: [116, "M0,0L30,100L58,20L86,100L116,0"],
  X: [78, "M0,0L78,100", "M78,0L0,100"],
  Y: [78, "M0,0L39,52L78,0", "M39,52V100"],
  Z: [72, "M0,0H72L0,100H72"],
  0: [72, "M36,0a36,50 0 1 1 0,100a36,50 0 1 1 0,-100"],
  1: [28, "M0,20L28,0V100"],
  2: [66, "M2,26C4,-8 64,-10 64,28C64,52 20,74 0,100H66"],
  3: [66, "M2,12C20,-8 60,-2 60,24C60,44 40,48 26,48", "M26,48C44,48 66,54 66,74C66,104 16,108 0,84"],
  4: [74, "M54,100V0L0,70H74"],
  5: [64, "M58,0H10L5,44C24,30 64,36 64,68C64,104 14,108 0,84"],
  6: [68, "M56,2C20,20 0,48 2,70a33,31 0 1 0 2,-12"],
  7: [66, "M0,0H66L22,100"],
  8: [66, "M33,47a26,23.5 0 1 1 .1,0", "M33,47a32,26.5 0 1 0 .1,0"],
  9: [68, "M12,98C48,80 68,52 66,30a33,31 0 1 0 -2,12"]
};
var LETTER_GAP = 36;
var WORD_GAP = 62;
var LINE_GAP = 44;
var traced = /* @__PURE__ */ new Map();
function traceStroke(d) {
  if (!traced.has(d)) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    const whole = path.getTotalLength(), fine = Math.max(8, Math.ceil(whole / 2));
    traced.set(
      d,
      Array.from({ length: fine + 1 }, (_, i) => path.getPointAtLength(whole * i / fine))
    );
  }
  return traced.get(d);
}
function walkStroke(d, kx, ky, pace) {
  const dots = traceStroke(d).map((p) => [p.x * kx, p.y * ky]);
  const lengths = [0];
  for (let i = 1; i < dots.length; i++) lengths.push(lengths[i - 1] + Math.hypot(dots[i][0] - dots[i - 1][0], dots[i][1] - dots[i - 1][1]));
  const total = lengths[lengths.length - 1], count = Math.max(1, Math.round(total / pace)), steps = [];
  for (let n = 0, i = 1; n <= count; n++) {
    const at = total * n / count;
    while (i < dots.length - 1 && lengths[i] < at) i++;
    const a = dots[i - 1], b = dots[i], length = lengths[i] - lengths[i - 1] || 1, t = clamp((at - lengths[i - 1]) / length, 0, 1);
    steps.push({ x: mix(a[0], b[0], t), y: mix(a[1], b[1], t), acrossX: -(b[1] - a[1]) / length, acrossY: (b[0] - a[0]) / length });
  }
  return steps;
}
var Title = class extends Control {
  constructor(kit2, el) {
    super(kit2, el, 600, 300);
    this.host.classList.add("bird-title");
    this.text = el.textContent.trim().toUpperCase();
    this.grains = [];
    this.larders = /* @__PURE__ */ new Map();
    this.phase = "waiting";
    this.clock = 0;
    this.invited = 0;
    this.width = this.fit();
    this.size();
    this.reshape();
    kit2.flock.heaps.push(this);
    this.on(el, "throwseed", () => this.throwSeed());
  }
  retire() {
    const heaps = this.kit.flock.heaps;
    heaps.splice(heaps.indexOf(this), 1);
    super.retire();
  }
  // In small letters the birds are smaller too, or they would fill the holes of the letters.
  get shrink() {
    return clamp(this.kx * 66 / (this.kit.flock.theme.room * 5.5), 0.42, 1);
  }
  // The word keeps all of its birds until the lowest quality step.
  get thrift() {
    return this.kit.quality < 2 ? this.kit.thrift : 1;
  }
  get unit() {
    return this.kit.flock.theme.room * this.thrift * this.shrink;
  }
  settle(spots, options) {
    super.settle(spots, options);
    for (const b of this.birds) b.scale = b.info.pixels * b.sizeFactor * this.shrink;
  }
  // As large as the space allows. Narrow pages get one word per line, and taller letters.
  fit() {
    const room = Math.max(240, this.space), words = this.text.split(/\s+/), lines = room < 760 ? words : [words.join(" ")], widths = lines.map((line) => this.measureLine(line)), margin = room < 760 ? 58 : 60, most = (+this.el.dataset.height || 300) / 100;
    this.kx = Math.min((room - margin) / Math.max(...widths), most);
    this.ky = Math.min(this.kx * (room < 760 ? 1.45 : 1), most);
    this.rows = lines.map((line, i) => ({ line, width: widths[i] * this.kx }));
    this.height = Math.round(lines.length * 100 * this.ky + (lines.length - 1) * LINE_GAP + 60);
    return room;
  }
  measureLine(line) {
    let width = 0, before = false;
    for (const c of line) {
      if (c === " ") width += WORD_GAP - LETTER_GAP;
      else if (LETTERS[c]) {
        width += LETTERS[c][0] + (before ? LETTER_GAP : 0);
        before = true;
      }
    }
    return width;
  }
  eachStroke(run) {
    let index = 0;
    this.rows.forEach(({ line, width }, row) => {
      let x = (this.width - width) / 2;
      const y = 36 + row * (100 * this.ky + LINE_GAP);
      for (const c of line) {
        if (c === " ") x += (WORD_GAP - LETTER_GAP) * this.kx;
        if (!LETTERS[c]) continue;
        const [wide, ...strokes] = LETTERS[c];
        strokes.forEach((d, i) => run(d, x, y, index, i));
        x += (wide + LETTER_GAP) * this.kx;
        index++;
      }
    });
    return index;
  }
  // Birds stand along the strokes, a little to the left and right of them in turn.
  reshape(sameSize = false) {
    this.size();
    const share = this.places ? this.invited / Math.max(this.places.length, 1) : 0;
    const unit = this.unit, pace = this.gap(this.kit.flock.theme.room > 28 ? 0.42 : 0.47), aside = Math.min(unit * 0.38, this.kx * 7), least = pace * 0.8, places = [];
    this.letters = this.eachStroke(
      (d, x0, y0, letter, stroke) => walkStroke(d, this.kx, this.ky, pace).forEach((s, i) => {
        const side = i % 2 ? aside : -aside, x = x0 + s.x + s.acrossX * side, y = y0 + s.y + s.acrossY * side + unit * 0.42;
        if (places.some((p) => Math.hypot(p.x - x, p.y - y) < least)) return;
        places.push(this.spot(`${letter}.${stroke}.${i}`, x, y, { reach: 60 }));
      })
    );
    let strokes = "";
    this.eachStroke((d, x, y) => strokes += `<path d="${d}" transform="translate(${x},${y})scale(${this.kx},${this.ky})"/>`);
    this.light ??= this.host.insertBefore(make("span", "bird-title-light"), this.el);
    this.light.innerHTML = `<svg width="${this.width}" height="${this.height}" aria-hidden="true" stroke-width="${clamp(this.kx * 14, 14, 44)}">${strokes}</svg>`;
    places.forEach((s, i) => s.turn = s.x + jitter(i * 3 + 1) * this.width * 0.16);
    this.places = places.sort((a, b) => a.turn - b.turn);
    this.laidFor = this.kit.themeName + this.thrift;
    this.larders.clear();
    if (this.phase !== "waiting" && !sameSize) {
      this.clearGround();
      this.phase = "spelled";
    }
    this.invited = this.phase === "spelled" ? this.places.length : Math.round(share * this.places.length);
  }
  clearGround() {
    this.grains = [];
    this.larders.clear();
    this.feeds = false;
    this.meal = { start: null, length: 1, total: 0, eaten: 0 };
    this.kit.flock.changed = true;
  }
  /* Handfuls of seed, thrown from beyond the lower edge of the window, one after the other along the word.
     Every grain knows where it will lie: it flies, touches the ground nearby and rolls into its place. */
  throwSeed() {
    const flock = this.kit.flock, kinds = flock.theme.seed;
    if (flock.reduced || this.phase === "thrown") return;
    this.clearGround();
    const wide = clamp(this.kx * 13, 15, 40), targets = [];
    let pace = 5.7;
    const strokes = [];
    this.eachStroke((d, x, y) => strokes.push([d, x, y]));
    for (; ; ) {
      targets.length = 0;
      const rows = Math.max(2, Math.round(wide / pace));
      for (const [d, x0, y0] of strokes)
        for (const s of walkStroke(d, this.kx, this.ky, pace))
          for (let r = 0; r < rows; r++) {
            const off = ((r + 0.5) / rows - 0.5) * wide + random(-0.3, 0.3) * pace, slip = random(-0.4, 0.4) * pace;
            targets.push([x0 + s.x + s.acrossX * off + s.acrossY * slip, y0 + s.y + s.acrossY * off - s.acrossX * slip]);
          }
      if (targets.length < MAX_GRAINS - 200) break;
      pace *= 1.08;
    }
    const hands = Math.max(3, Math.round(this.width / 190)), view = flock.view, below = view.top + view.height - this.y + 90;
    const throws = Array.from({ length: hands }, (_, i) => ({
      x: (i + 0.5) / hands * this.width + (i % 2 ? 1 : -1) * random(180, 420),
      at: 0.05 + i * 0.15 + random(0, 0.06),
      flight: random(0.62, 0.8)
    }));
    this.landed = 0;
    this.touch = [];
    for (let [x, y] of targets) {
      if (Math.random() < 0.035) {
        x += random(-34, 34);
        y += random(-26, 26);
      }
      const hand = clamp(Math.floor(x / this.width * hands + random(-0.55, 0.55)), 0, hands - 1), from = throws[hand], kind = kinds[Math.floor(Math.random() * kinds.length)], flight = from.flight * random(0.86, 1.12), roll = random(0.35, 0.85), way = Math.atan2(y - below, x - from.x) + random(-0.5, 0.5), run = random(8, 58);
      this.grains.push({
        x,
        z: y / SIN_VIEW,
        y: 0,
        toX: x,
        toZ: y / SIN_VIEW,
        fromX: from.x + random(-26, 26),
        fromZ: (below + random(-20, 20)) / SIN_VIEW,
        touchX: x - Math.cos(way) * run,
        touchZ: (y - Math.sin(way) * run) / SIN_VIEW,
        start: from.at + random(0, 0.09),
        flight,
        roll,
        arc: random(150, 260),
        hop: random(2, 13),
        spin: random(-14, 14),
        turn: random(0, TAU),
        angle: 0,
        size: SEED_SIZE[kind] * random(1.15, 1.45),
        kind: BIT[kind],
        alpha: 0,
        gone: false
      });
      this.touch[hand] = from.at + flight;
      this.landed = Math.max(this.landed, from.at + 0.09 + flight + roll);
    }
    this.moving = true;
    this.feeds = true;
    this.meal = { start: null, length: 8.5, total: this.grains.length, eaten: 0 };
    this.clock = 0;
    this.phase = "thrown";
    for (const b of this.birds) {
      const hand = clamp(Math.floor(b.spot.x / this.width * hands), 0, hands - 1);
      b.leaveAt = (this.touch[hand] ?? 0.5) - random(0.05, 0.4);
    }
  }
  riseFrom(b) {
    const flock = this.kit.flock, p = flock.pointer, side = Math.random() < 0.5 ? -1 : 1;
    b.meal = 0;
    b.scare = { since: 0, calm: this.landed - this.clock - 0.35 + random(0, 1.1) };
    b.boldUntil = 0;
    b.aloft = {
      x: b.x + side * random(20, 110),
      y: random(80, 200),
      z: b.z + random(-90, 60),
      radius: random(30, 80),
      turn: side * random(1.8, 3),
      angle: random(0, TAU)
    };
    flock.send(b, Object.assign(flock.planFlight("scatter", this, {}), { cx: b.x - side * 20, cz: b.z + 30, strength: 80 }), {
      quick: 0.9
    });
  }
  read() {
    return this.invited;
  }
  show(invited, before) {
    if (this.laidFor !== this.kit.themeName + this.thrift) this.reshape(true);
    if (this.kit.flock.reduced) this.invited = this.places.length;
    this.state = this.invited;
    const more = this.phase === "changing" ? this.change : before === void 0 ? {} : { grand: true, enterSide: this.side };
    this.settle(this.places.slice(0, this.invited), this.options(more));
  }
  // The old flock leaves as one. The new one comes in over a few frames, so that no frame has to call in everybody.
  changeFlock(options, later = 0) {
    this.clearGround();
    this.later = later;
    this.relayout = true;
    if (this.phase === "waiting") return;
    this.phase = "changing";
    this.invited = this.wave = 0;
    this.change = options;
  }
  update(dt) {
    const flock = this.kit.flock;
    if (this.later > 0) return void this.later--;
    if (this.phase === "changing") {
      this.invited = Math.ceil(this.places.length * this.wave / 14);
      this.kit.lively = true;
    }
    if (this.phase === "waiting") {
      this.side = Math.random() < 0.5 ? -1 : 1;
      if (flock.reduced) {
        this.phase = "spelled";
        this.invited = this.places.length;
      } else if (this.visible) this.throwSeed();
    }
    if (this.laidFor !== this.kit.themeName + this.thrift) this.relayout = true;
    if (this.phase === "thrown") {
      this.clock += dt;
      this.kit.lively = true;
      for (const b of this.birds)
        if (b.leaveAt !== void 0 && this.clock > b.leaveAt) {
          b.leaveAt = void 0;
          if (b.mode === "perch") this.riseFrom(b);
        }
      const due = Math.floor(clamp((this.clock - this.landed + 0.25) / 1.5, 0, 1) * 12) / 12;
      this.invited = Math.max(this.invited, Math.ceil(due * this.places.length));
      if (due === 1) this.phase = "spelled";
    }
    super.update(dt);
    if (this.phase === "changing" && this.wave++ === 14) this.phase = "spelled";
    if (this.grains.length) this.moveGrains(dt);
  }
  moveGrains(dt) {
    const meal = this.meal, over = meal.start != null && this.kit.flock.time > meal.start + meal.length + 0.8;
    let moving = false, fading = false;
    if (this.moving)
      for (const g of this.grains) {
        if (g.still) continue;
        const t = this.clock - g.start;
        moving = true;
        if (t < 0) continue;
        g.alpha = 1;
        if (t < g.flight) {
          const u = t / g.flight;
          g.x = mix(g.fromX, g.touchX, u);
          g.z = mix(g.fromZ, g.touchZ, u);
          g.y = 120 * (1 - u) + 4 * g.arc * u * (1 - u);
          g.angle = g.turn + (1 - u) * 9 + g.spin * 0.8;
        } else {
          const v = Math.min((t - g.flight) / g.roll, 1), left = (1 - v) ** 3, w = v / 0.4;
          g.x = mix(g.toX, g.touchX, left);
          g.z = mix(g.toZ, g.touchZ, left);
          g.y = w < 1 ? g.hop * 4 * w * (1 - w) : 0;
          g.angle = g.turn + left * g.spin * 0.8;
          if (v === 1) g.still = true;
        }
      }
    this.moving = moving;
    for (const g of this.grains) {
      if (over && !g.gone && Math.random() < dt * 2.5) g.gone = true;
      if (!g.gone) continue;
      fading = true;
      g.alpha -= dt / 0.12;
    }
    if (fading) this.grains = this.grains.filter((g) => g.alpha > 0 || !g.gone);
    if (moving || fading) this.kit.flock.changed = this.kit.lively = true;
  }
  // The seed around one bird, looked up once for each meal.
  seedFor(b) {
    let larder = this.larders.get(b.spot.key);
    if (!larder) {
      const reach2 = b.scale * 1.5, z = b.spot.y / SIN_VIEW;
      larder = this.grains.filter((g) => Math.hypot(g.toX - b.spot.x, (g.toZ - z) * 0.8) < reach2);
      this.larders.set(b.spot.key, larder);
    }
    for (let tries = 0; tries < 6 && larder.length; tries++) {
      const i = Math.floor(Math.random() * larder.length);
      if (!larder[i].gone) return larder[i];
      larder.splice(i, 1);
    }
    return larder.find((g) => !g.gone) || null;
  }
  // Called by the stage while it collects everything that lies on the ground.
  draw(batch) {
    if (!this.visible) return;
    const d = batch.data, z0 = this.y / SIN_VIEW;
    for (const g of this.grains) {
      if (g.alpha <= 0) continue;
      if (batch.count >= batch.most) return;
      let o = batch.count++ * batch.stride;
      d[o++] = this.x + g.x;
      d[o++] = g.y;
      d[o++] = z0 + g.z;
      d[o++] = g.size;
      d[o++] = g.angle;
      d[o++] = g.kind;
      d[o++] = ease(0, 1, g.alpha);
      d[o++] = 1;
    }
  }
};

// src/index.js
KINDS.title = Title;
for (const kind in KINDS) KINDS[kind].prototype.manner = mannerOf(kind);
var index_default = kit;
export {
  kit as BirdUI,
  index_default as default
};
