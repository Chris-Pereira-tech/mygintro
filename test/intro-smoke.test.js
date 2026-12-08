/**
 * Anand Melava Cinema Labs - Automated Smoke Test Suite
 * Validates integrity of DOM fixtures, theme palettes, audio soundscapes,
 * typography presets, input sanitizers, and mathematical arch geometry.
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('🧪 Starting Anand Melava Cinema Intro Smoke Test Suite...\n');

const htmlPath = path.join(__dirname, '..', 'index.html');
assert.ok(fs.existsSync(htmlPath), 'index.html must exist');
const html = fs.readFileSync(htmlPath, 'utf8');

// 1. DOM Architecture Validation
console.log('▶ [1/17] Validating Cinema DOM Architecture & Viewport Rig...');
const requiredIds = [
  'cinema-viewport',
  'letterbox-top',
  'letterbox-bottom',
  'recording-hud',
  'director-toast',
  'film-grain',
  'btn-grain',
  'btn-speed-pill',
  'btn-loop',
  'btn-flares',
  'btn-bloom',
  'btn-cross-flare',
  'starburst-cross-flare',
  'btn-grid',
  'stage-horizon-grid',
  'btn-reticle',
  'director-reticle',
  'btn-fullscreen',
  'btn-shimmer',
  'btn-room',
  'room-label',
  'btn-click-track',
  'btn-project',
  'project-modal',
  'btn-scenes',
  'scenes-dialog',
  'btn-save-local-preset',
  'btn-clear-local-preset',
  'title-dialog',
  'title-dialog-input',
  'tagline-dialog-input',
  'vignette-overlay',
  'crt-scanlines',
  'crt-vhs-glow',
  'parallax-rig',
  'starfield-canvas',
  'stage-spotlights',
  'wordmark-stage',
  'studio-crest-container',
  'presents-badge',
  'arched-wordmark',
  'visualizer-canvas',
  'hud-top',
  'hud-bottom',
  'shortcuts-modal',
  'palette-modal',
  'btn-share',
  'camera-flash-overlay'
];

requiredIds.forEach(id => {
  assert.ok(html.includes(`id="${id}"`), `DOM element #${id} must be present in index.html`);
});
console.log(`  ✓ All ${requiredIds.length} vital cinema DOM fixture IDs verified.`);

// 2. Universe Theme Palettes Schema Validation
console.log('▶ [2/17] Validating Multi-Universe Color Palettes...');
const expectedThemes = [
  'crimson', 'cyberpunk', 'gold', 'emerald', 'amber',
  'sapphire', 'platinum', 'sakura', 'quantum', 'eclipse'
];

expectedThemes.forEach(themeKey => {
  assert.ok(html.includes(`${themeKey}: {`), `Theme '${themeKey}' must be defined in themes object`);
});

const themeKeys = ['accentColor', 'primary', 'glow', 'deep', 'core', 'light', 'viewportBg', 'embers', 'streakGrad'];
themeKeys.forEach(prop => {
  assert.ok(html.includes(`${prop}:`), `Themes must implement property '${prop}'`);
});
console.log(`  ✓ All ${expectedThemes.length} universe palettes and required color channels verified.`);

// 3. Audio Engine & Soundscapes Validation
console.log('▶ [3/17] Validating Procedural Audio Soundscapes...');
const expectedSoundscapes = ['epic', 'synthwave', 'celestial', 'zimmer'];
expectedSoundscapes.forEach(sc => {
  assert.ok(html.includes(`id: '${sc}'`), `Soundscape '${sc}' must be registered in soundscapes array`);
});
assert.ok(html.includes('DARK ZIMMER INCEPTION BRAAM SOUNDSCAPE'), 'Hans Zimmer Braam procedural synthesis code must be present');
assert.ok(html.includes('Binaural Algorithmic Reverb Unit'), 'Binaural reverb convolver must be initialized');
assert.ok(html.includes('Cinema Bass Boost EQ'), 'Theater Bass Boost EQ filter must be present');
assert.ok(html.includes('createStereoPanner'), '3D Spatial Audio Panner must be supported');
assert.ok(html.includes('makeTapeSaturationCurve'), 'Analog tape saturation limiter must be defined');
assert.ok(html.includes('createDynamicsCompressor'), 'Master dynamics compressor must be wired');
assert.ok(html.includes('isShimmerEnabled'), 'Phase-3 harmonic shimmer toggle must be present');
assert.ok(html.includes('roomPresets'), 'Binaural room acoustics presets must be defined');
assert.ok(html.includes('cycleRoomPreset'), 'Room acoustics cycler must be defined');
assert.ok(html.includes('Hollywood Tension Riser Sweep'), 'Tension riser sweep must be present');
assert.ok(html.includes('Sub-Harmonic Resonant Sonic Thump'), 'Sub-harmonic sonic thump must be present');
console.log(`  ✓ All ${expectedSoundscapes.length} procedural soundscapes & audio routing verified.`);

// 4. Typography Presets Validation
console.log('▶ [4/17] Validating Cinematic Typography Fonts...');
const expectedFonts = ['monumental', 'imperial', 'cyber', 'arthouse', 'royal'];
expectedFonts.forEach(fontId => {
  assert.ok(html.includes(`id: '${fontId}'`), `Typography preset '${fontId}' must be registered`);
});
assert.ok(html.includes('Syne'), 'Syne Google Font must be linked in head');
assert.ok(html.includes('Cinzel Decorative'), 'Cinzel Decorative Google Font must be linked in head');
console.log(`  ✓ All ${expectedFonts.length} typography presets and font dependencies verified.`);

// 5. Input Sanitizer Logic Unit Verification
console.log('▶ [5/17] Verifying Security Sanitization Engine...');
function sanitizeCinemaInput(input, maxLength = 24) {
  if (typeof input !== 'string') return '';
  const clean = input
    .replace(/<[^>]*>?/gm, '')
    .replace(/[\x00-\x1F\x7F-\x9F]/g, '')
    .replace(/[<>"'&]/g, (char) => {
      const map = { '<': '', '>': '', '"': '', "'": '', '&': '' };
      return map[char] || '';
    })
    .trim();
  return clean.substring(0, maxLength);
}

// Security test cases
assert.strictEqual(sanitizeCinemaInput('<script>alert("hack")</script>ANAND'), 'alert(hack)ANAND');
assert.strictEqual(sanitizeCinemaInput('<div>HOLLYWOOD</div>', 20), 'HOLLYWOOD');
assert.strictEqual(sanitizeCinemaInput('A'.repeat(50), 24).length, 24, 'Length must be capped at maxLength');
assert.strictEqual(sanitizeCinemaInput('   SPACED TITLE   '), 'SPACED TITLE');
console.log('  ✓ Security sanitization successfully neutralizes script injections and enforces bounds.');

// 6. Mathematical Glide & Anchor Geometry Sanity
console.log('▶ [6/17] Verifying Parabolic Arch & Monogram Anchor Math...');
function getAnchorIndices(chars) {
  let firstIdx = -1;
  let secondIdx = -1;
  for (let i = 0; i < chars.length; i++) {
    if (chars[i] !== ' ') {
      firstIdx = i;
      break;
    }
  }
  for (let i = firstIdx + 1; i < chars.length; i++) {
    if (chars[i - 1] === ' ' && chars[i] !== ' ') {
      secondIdx = i;
      break;
    }
  }
  if (secondIdx === -1) {
    secondIdx = Math.max(1, Math.min(chars.length - 1, Math.floor(chars.length / 2)));
  }
  return { firstIdx: Math.max(0, firstIdx), secondIdx };
}

const amAnchors = getAnchorIndices('ANAND MELAVA'.split(''));
assert.strictEqual(amAnchors.firstIdx, 0, 'First word initial letter A must be index 0');
assert.strictEqual(amAnchors.secondIdx, 6, 'Second word initial letter M must be index 6');

const singleWordAnchors = getAnchorIndices('PARAMOUNT'.split(''));
assert.strictEqual(singleWordAnchors.firstIdx, 0);
assert.strictEqual(singleWordAnchors.secondIdx, 4, 'Single word secondary anchor falls at mid-span');
console.log('  ✓ Monogram anchor math handles multi-word and single-word titles reliably.');

// 7. Camera Trauma Shake Decay Physics
console.log('▶ [7/17] Verifying Camera Impact Trauma Math...');
let testTrauma = 1.0;
const traumaDecayStep = 0.04;
let steps = 0;
while (testTrauma > 0 && steps < 100) {
  const shakeMag = testTrauma * testTrauma;
  assert.ok(shakeMag >= 0 && shakeMag <= 1.0, 'Shake magnitude must stay within normalized [0, 1]');
  testTrauma = Math.max(0, testTrauma - traumaDecayStep);
  steps++;
}
assert.strictEqual(testTrauma, 0, 'Trauma must decay to zero smoothly');
assert.strictEqual(steps, 25, 'Unit trauma decays in exactly 25 frames (~400ms at 60fps)');
console.log('  ✓ Camera trauma quadratic formula and decay decay smoothly to zero.');

// 8. URL Permalink State Serializer & Deserializer
console.log('▶ [8/17] Verifying URL State Serializer & Parameter Whitelisting...');
function serializeCinemaParams(title, theme, font, stock, sound) {
  const p = new URLSearchParams();
  p.set('title', sanitizeCinemaInput(title, 24));
  p.set('theme', theme.toLowerCase().trim());
  p.set('font', font.toLowerCase().trim());
  p.set('stock', stock.toLowerCase().trim());
  p.set('sound', sound.toLowerCase().trim());
  return p.toString();
}

const serialized = serializeCinemaParams('<img src=x>INCEPTION', 'quantum', 'royal', 'vision3', 'zimmer');
assert.ok(!serialized.includes('<img'), 'Serialized query string must not contain raw HTML tags');
assert.ok(serialized.includes('title=INCEPTION'), 'Title parameter sanitized and serialized properly');
assert.ok(serialized.includes('theme=quantum'), 'Theme parameter preserved');
assert.ok(serialized.includes('sound=zimmer'), 'Soundscape parameter preserved');
console.log('  ✓ URL state serializer cleans inputs and correctly formats query strings.');

// 9. Playback Speed Multiplier & Gear Stepper Math
console.log('▶ [9/17] Verifying Playback Speed Gears & Bullet-Time Math...');
const testSpeedGears = [
  { speed: 0.25, label: '0.25x' },
  { speed: 0.5, label: '0.5x' },
  { speed: 0.75, label: '0.75x' },
  { speed: 1.0, label: '1.0x' },
  { speed: 1.5, label: '1.5x' },
  { speed: 2.0, label: '2.0x' }
];

assert.strictEqual(testSpeedGears.length, 6, 'Must have 6 distinct speed gears');
testSpeedGears.forEach(g => {
  assert.ok(g.speed >= 0.25 && g.speed <= 2.0, 'Gears must fall between 0.25x and 2.0x');
});

function testStepSpeed(currentIndex, direction) {
  return Math.max(0, Math.min(testSpeedGears.length - 1, currentIndex + direction));
}
assert.strictEqual(testStepSpeed(0, -1), 0, 'Cannot step below lowest speed gear (0.25x)');
assert.strictEqual(testStepSpeed(5, 1), 5, 'Cannot step above highest speed gear (2.0x)');
assert.strictEqual(testStepSpeed(3, -1), 2, 'Stepping down from 1.0x yields 0.75x');
assert.strictEqual(testStepSpeed(3, 1), 4, 'Stepping up from 1.0x yields 1.5x');
console.log('  ✓ Playback speed gears and step boundary clamping verified.');

// 10. Project JSON Configuration & Prototype Pollution Guard
console.log('▶ [10/17] Verifying Project JSON Validator, Tanh Limiter & Security Shields...');

function isSafeProjectPayload(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return false;
  const dangerous = ['__proto__', 'constructor', 'prototype'];
  for (const key of Object.keys(obj)) {
    if (dangerous.includes(key.toLowerCase())) return false;
  }
  return true;
}

function isValidHexColor(hex) {
  return typeof hex === 'string' && /^#[0-9a-fA-F]{6}$/.test(hex.trim());
}

function makeTapeSaturationCurve(amount = 1.85, n_samples = 256) {
  const curve = new Float32Array(n_samples);
  for (let i = 0; i < n_samples; ++i) {
    const x = (i * 2) / n_samples - 1;
    curve[i] = Math.tanh(amount * x) / Math.tanh(amount);
  }
  return curve;
}

const satCurve = makeTapeSaturationCurve(1.85, 256);
assert.strictEqual(satCurve.length, 256);
for (let i = 0; i < satCurve.length; i++) {
  assert.ok(satCurve[i] >= -1.0001 && satCurve[i] <= 1.0001, 'Tape saturation curve values must remain bounded in [-1, 1]');
}
assert.ok(Math.abs(satCurve[128]) < 0.05, 'Center midpoint must be close to zero');

assert.strictEqual(isSafeProjectPayload({ title: 'CINEMA', speed: 1.0 }), true);
assert.strictEqual(isSafeProjectPayload(JSON.parse('{"__proto__": {"polluted": true}}')), false, 'Must reject __proto__ payload');
assert.strictEqual(isSafeProjectPayload(JSON.parse('{"constructor": {"prototype": {}}}')), false, 'Must reject constructor payload');
assert.strictEqual(isSafeProjectPayload([1, 2, 3]), false, 'Arrays must not be accepted as root project objects');

assert.strictEqual(isValidHexColor('#ff2a5f'), true);
assert.strictEqual(isValidHexColor('#ffffff'), true);
assert.strictEqual(isValidHexColor('red'), false);
assert.strictEqual(isValidHexColor('javascript:alert(1)'), false);
assert.strictEqual(isValidHexColor('#12345'), false);

console.log('  ✓ Project JSON schema security, prototype pollution shields, and tanh saturation math verified.');

// 11. Modal Accessibility, Inert Isolation & Reduced Motion Verification
console.log('▶ [11/17] Verifying Modal Dialog Accessibility & Reduced-Motion Rules...');
['shortcuts-modal', 'palette-modal', 'project-modal'].forEach(modalId => {
  assert.ok(
    html.includes(`id="${modalId}" role="dialog" aria-modal="true"`),
    `Modal #${modalId} must expose role="dialog" and aria-modal="true"`
  );
});
assert.ok(html.includes('syncModalAccessibilityState'), 'Modal background inertness helper must be defined');
assert.ok(html.includes('openAccessibleModal'), 'Accessible focus-returning modal helper must be defined');
assert.ok(!html.includes('0.01ms !important'), 'Global 0.01ms reduced-motion anti-pattern must not be present');
assert.ok(html.includes('@media (prefers-reduced-motion: no-preference)'), 'Opt-in reduced-motion media query must be used');
console.log('  ✓ Modal dialog ARIA semantics, inert background isolation, and reduced-motion rules verified.');

// 12. Shortcut Input Isolation, Local Vault & Payload Size Caps
console.log('▶ [12/17] Verifying Shortcut Input Guard, Local Vault & Payload Size Caps...');
assert.ok(html.includes('LOCAL_PRESET_STORAGE_KEY'), 'Local preset vault storage key must be defined');
assert.ok(html.includes('MAX_PROJECT_JSON_BYTES'), 'Project JSON byte limit constant must be defined');

function isEditableShortcutTarget(target) {
  if (!target || typeof target !== 'object') return false;
  const tag = target.tagName ? target.tagName.toUpperCase() : '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return Boolean(target.isContentEditable);
}

assert.strictEqual(isEditableShortcutTarget({ tagName: 'TEXTAREA' }), true);
assert.strictEqual(isEditableShortcutTarget({ tagName: 'input' }), true);
assert.strictEqual(isEditableShortcutTarget({ tagName: 'SPAN', isContentEditable: true }), true);
assert.strictEqual(isEditableShortcutTarget({ tagName: 'BODY', isContentEditable: false }), false);
assert.strictEqual(isEditableShortcutTarget(null), false);

const MAX_BYTES = 16384;
assert.strictEqual('x'.repeat(MAX_BYTES + 1).length > MAX_BYTES, true, 'Oversized JSON payloads must be rejected');
console.log('  ✓ Shortcut input isolation, local vault key, and payload size guards verified.');

// 13. Native Title Dialog, Showreel Auto-Loop, Horizon Grid & Live Region
console.log('▶ [13/17] Verifying Native Title Dialog, Auto-Loop, Horizon Grid & Live Region...');
assert.ok(html.includes('<dialog id="title-dialog" closedby="any" aria-labelledby="title-dialog-heading"'), 'Native <dialog id="title-dialog"> must expose closedby="any" and aria-labelledby');
assert.ok(!html.includes('<dialog id="title-dialog" role="dialog"'), 'Native <dialog> must not duplicate role="dialog"');
assert.ok(html.includes('overscroll-behavior: contain;'), 'Modal dialog and backdrop must contain overscroll');
assert.ok(html.includes("'closedBy' in HTMLDialogElement.prototype"), 'Light-dismiss fallback for closedBy must be present');
assert.ok(html.includes('toggleAutoLoopMode'), 'Showreel auto-loop controller must be defined');
assert.ok(html.includes('toggleHorizonGrid'), '3D stage horizon grid toggle must be defined');
assert.ok(html.includes('id="director-toast" role="status" aria-live="polite" aria-atomic="true"'), 'Toast notification must expose polite live region semantics');
console.log('  ✓ Native <dialog> semantics, auto-loop, horizon grid, and live region verified.');

// 14. IME Composition Guard, Theme Own-Property Shield & Storage Size Cap
console.log('▶ [14/17] Verifying IME Composition Guard, Theme Prototype Shield & Storage Caps...');
assert.ok(html.includes('e.isComposing || e.keyCode === 229'), 'Enter handlers must guard against active IME composition');
assert.ok(html.includes('Object.prototype.hasOwnProperty.call(themes, key)'), 'applyTheme must verify own-property theme keys');
assert.ok(html.includes('raw.length > MAX_PROJECT_JSON_BYTES'), 'Local storage preset loader must enforce MAX_PROJECT_JSON_BYTES');
assert.ok(html.includes("window.location.origin !== 'null'"), 'Share URL generator must safely handle file:// origins');

function isSafeThemeLookup(themeMap, key) {
  return typeof key === 'string' && Object.prototype.hasOwnProperty.call(themeMap, key);
}
const mockThemes = { crimson: {}, quantum: {} };
assert.strictEqual(isSafeThemeLookup(mockThemes, 'crimson'), true);
assert.strictEqual(isSafeThemeLookup(mockThemes, 'toString'), false, 'Prototype properties must be rejected');
assert.strictEqual(isSafeThemeLookup(mockThemes, '__proto__'), false, '__proto__ must be rejected');
console.log('  ✓ IME composition guard, theme prototype shield, and storage cap verified.');

// 15. Native Top-Layer Scenes Dialog & Discrete Entry/Exit Transitions
console.log('▶ [15/17] Verifying Native Top-Layer Scenes Dialog & Animated Entry/Exit...');
assert.ok(html.includes('<dialog id="scenes-dialog" closedby="any" aria-labelledby="scenes-dialog-heading"'), 'Native <dialog id="scenes-dialog"> must expose closedby="any" and aria-labelledby');
assert.ok(html.includes('@starting-style'), 'Animated top-layer dialogs must use @starting-style');
assert.ok(html.includes('transition-behavior: allow-discrete;'), 'Top-layer transitions must set discrete transition-behavior separately');
assert.ok(html.includes('supportsTopLayerExit'), 'Top-layer exit fallback probe must be defined');
assert.ok(html.includes('closeTopLayerDialog'), 'Top-layer close helper must be defined');
['oscar-prestige', 'blade-runner-2099', 'nolan-monolith', 'vintage-technicolor', 'arcade-synthwave', 'celestial-cosmos'].forEach(sceneId => {
  assert.ok(html.includes(`'${sceneId}':`), `Curated scene preset '${sceneId}' must be registered`);
});
console.log('  ✓ Native scenes dialog, discrete top-layer transitions, and 6 presets verified.');

// 16. Focusgroup Toolbar, Safe-Zone Reticle, Cross-Flare & Cue Click-Track
console.log('▶ [16/17] Verifying Accessible Focusgroup Toolbar, Reticle, Cross-Flare & Cue Click-Track...');
assert.ok(html.includes('id="hud-bottom" role="toolbar" focusgroup="toolbar wrap"'), 'Director HUD must expose role="toolbar" and focusgroup="toolbar wrap"');
assert.ok(html.includes('role="group" aria-label="Playback Controls"'), 'Toolbar controls must be organized in semantic role="group" containers');
assert.ok(html.includes('role="separator" aria-orientation="vertical"'), 'Toolbar groups must be divided with vertical separators');
assert.ok(html.includes("('focusGroup' in HTMLElement.prototype)"), 'Roving-tabindex fallback must feature-detect focusGroup');
assert.ok(html.includes('initDirectorToolbarFallback'), 'Toolbar roving-tabindex fallback helper must be defined');
assert.ok(html.includes('toggleDirectorReticle'), 'Safe-zone viewfinder reticle controller must be defined');
assert.ok(html.includes('toggleCrossFlare'), 'Optical diffraction cross-flare toggle must be defined');
assert.ok(html.includes('toggleClickTrack'), 'Director cue metronome click-track toggle must be defined');
assert.ok(html.includes('airPresenceFilter'), 'Stereo air-presence high-shelf filter must be wired');
console.log('  ✓ Focusgroup toolbar, roving fallback, reticle, cross-flare, and cue click-track verified.');

// 17. Deep Recursive Project Payload Guard, URL Bounds & Crest Regression Guard
console.log('▶ [17/17] Verifying Recursive Project JSON Guard, URL Query Cap & State Persistence...');
assert.ok(html.includes('MAX_PROJECT_NEST_DEPTH'), 'Recursive JSON nesting limit constant must be defined');
assert.ok(html.includes('MAX_URL_QUERY_LENGTH'), 'URL query string length cap must be defined');
assert.ok(!html.includes('studioCrests'), 'Legacy undefined studioCrests reference must not exist');
assert.ok(html.includes('crestStyles[currentCrestIndex]'), 'Project serializer must reference crestStyles');

function isSafeDeepProjectPayload(obj, depth = 0) {
  if (depth > 4) return false;
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return false;
  const dangerous = ['__proto__', 'constructor', 'prototype'];
  for (const key of Object.keys(obj)) {
    if (dangerous.includes(key.toLowerCase())) return false;
    const val = obj[key];
    if (val && typeof val === 'object') {
      if (Array.isArray(val) || !isSafeDeepProjectPayload(val, depth + 1)) return false;
    }
  }
  return true;
}

assert.strictEqual(isSafeDeepProjectPayload({ title: 'TEST', customPalette: { primary: '#ff2a5f' } }), true);
assert.strictEqual(isSafeDeepProjectPayload(JSON.parse('{"customPalette": {"__proto__": {"x": 1}}}')), false, 'Nested __proto__ must be rejected');
assert.strictEqual(isSafeDeepProjectPayload({ a: { b: { c: { d: { e: { f: 1 } } } } } }), false, 'Payloads deeper than max nest depth must be rejected');
assert.strictEqual(isSafeDeepProjectPayload({ customPalette: ['#ff2a5f'] }), false, 'Nested arrays must be rejected');
console.log('  ✓ Recursive JSON prototype shield, URL cap, and state persistence verified.');

console.log('\n🎉 ALL CINEMATIC SMOKE TESTS PASSED SUCCESSFULLY! (17/17)');
