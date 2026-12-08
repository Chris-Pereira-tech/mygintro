# Anand Melava — Crimson Stardust & Ruby Cinematic Studio Intro

An ultra-luxury, Hollywood-grade cinematic intro sequence for **ANAND MELAVA**, featuring a modular 3D perspective stage, fluid stardust particle simulation, procedural Web Audio synthesis with spatial panning and binaural reverb, multi-universe cinema color presets, and a seamless mathematically aligned morph and glide transition from the **AM** Monogram to the full 3D arched wordmark.

Built with **pure vanilla HTML5, CSS3 3D transforms, HTML5 Canvas 2D, Web Audio API procedural synthesis**, and **Tailwind CSS**. Zero heavy runtime dependencies or pre-recorded media assets.

---

## ✨ Features & Cinematic Capabilities

### 🎥 1. Dynamic 3D Perspective Rig & Mouse/Gyro Parallax
- **3D Tilt Engine**: Smooth lerped exponential decay tracking mouse cursor coordinates on desktop and device orientation (gyroscope) on mobile.
- **Multi-Plane Stereoscopic Depth**: Letters, background nebula flares, optical ghosts, and starfield canvas translate with multi-plane Z-depth (`translateZ`).
- **Interactive Toggle (`T`)**: Instant enable/disable of 3D parallax tilt.

### 🌟 2. Optical Lens Flare & Aperture Ghosts
- **Physical Lens Optics**: Hexagonal lens ghosts and aperture rings track dynamically across the optical axis opposite to the camera focal point.
- **Anamorphic Beam**: Horizon-spanning anamorphic ruby laser streak with specular silver center.
- **Pulsing Solar Corona**: Central radial focal burst synchronized with monogram ignition and transition shockwave.

### 🎆 3. Kinetic Stardust Shockwaves, Nebulae & Hyperdrive Warp
- **Retina High-DPI Canvas**: Automatically scales with `window.devicePixelRatio` for pristine sharpness on 4K/Retina displays.
- **Phase 2 Shockwave Burst**: 95+ high-velocity radial sparks exploding on monogram transition with trailing comets and air friction decay.
- **Organic Cosmic Nebulae**: Drifting soft dust clouds floating behind the starfield with radial color diffusion matching the active universe theme.
- **Hyperdrive Warp Speed Mode (`W`)**: Accelerates stardust particles radially outward from stage center into high-velocity light streaks.
- **Interactive Particle Emitter**: Tap or click anywhere on the cinema stage to spawn localized stardust ember fireworks.

### 🎬 4. Hollywood Aspect Ratio Letterbox Engine (`A`)
- **Cinematic Mattes**: Dynamically animated top and bottom letterbox bars with smooth easing (`cubic-bezier(0.16, 1, 0.3, 1)`).
- **Preset Ratios**:
  - **Full Window**: Unrestricted viewport display.
  - **2.39:1 Cinemascope**: Anamorphic Hollywood widescreen letterboxing.
  - **16:9 Cinema**: Modern HDTV and standard theatrical presentation.
  - **4:3 Vintage**: Classic Academy/IMAX aspect ratio.

### ⏱️ 5. Interactive Timeline Scrubber & Frame Scrubbing (`← / →`)
- **Real-Time Playhead**: Tracks current playback position precisely (`0.0s / 5.5s`) synchronized with CSS animations.
- **Draggable Scrubbing**: Slide the timeline scrubber to preview any instant of the sequence in slow-motion or pause.
- **Keyframe Anchors**: One-click quick jump buttons to key choreography milestones:
  - `0.0s`: Monogram Ignition
  - `2.0s`: Stardust Glide Transition
  - `3.6s`: Grand Reveal
- **Keyboard Stepping**: Use `Arrow Left` and `Arrow Right` for frame-by-frame scrubbing (±0.25s).

### 🎵 6. Multi-Mode Real-time Audio Spectrum Visualizer (`U`)
- **Web Audio AnalyserNode**: 64-band frequency spectrum analyser extracted in real-time.
- **3 Visualizer Modes (`U`)**:
  - **Neon Ribbon Bars**: 28 rounded vertical gradient bars dancing to sub-bass drops, bell chimes, whoosh, and orchestral swell.
  - **Oscilloscope Waveform**: Continuous curved neon oscilloscope trace glowing with active theme hues and soft blur.
  - **VU Dots Array**: Minimalist floating illuminated LED dots at peak frequencies with ground specular reflections.
- **Ambient Idle Breathing**: Smooth sinusoidal motion keeps the visualizer active even before audio playback starts.

### 🔊 7. Procedural Hollywood Sound Design & Soundscape Presets (`N`)
- **Multi-Genre Soundscape Presets (`N`)**:
  - **Epic Cinema**: Signature Hollywood trailer soundscape with sub-bass drop sweep (`115Hz` → `36Hz`), crystal bell chimes (C5/E5), stereo whoosh riser, orchestral D-minor9 chord swell, and metallic impact transient hit.
  - **80s Synthwave**: Retro cyberpunk aesthetic featuring resonant lowpass synth kick punch, square-wave arpeggio plucks, laser pitch-bend whoosh, analog detuned dual-sawtooth brass chords, and punchy gated snare transient.
  - **Celestial Ambient**: Ethereal dreamscape with deep sub-harmonic breathing sine wave, pure glass bell harmonics (`523.25Hz`, `783.99Hz`, `1046.50Hz`), highpass airy shimmer whoosh, and lush fifths ambient pad.
  - **Dark Braam (Hans Zimmer / Inception)**: Monolithic cinematic brass horn with detuned multi-oscillator sawtooth banks, aggressive resonant lowpass filter envelope sweep (`140Hz` → `2600Hz` → `220Hz`), high-tension orchestral riser, and thunderous metallic anvil slam.
- **Binaural Synthetic Reverb**: Convolver node loaded with an algorithmic stereo impulse response simulating a lush cathedral/cinema hall.
- **Theater Bass Boost EQ (`B`)**: Low-shelf filter at 68Hz delivering a +8.5dB punch for theater-grade subwoofers.
- **Spatial Stereo Panning Whoosh**: Procedural white-noise bandpass sweep (`280Hz` → `2600Hz` → `500Hz`) panned from left to right across headphones (`StereoPannerNode`).
- **Master Volume Slider & Quick Mute (`M`)**: Seamless volume control slider and mute toggle in the director bar.

### 🎨 8. Multi-Universe Cinema Studio Themes (Keys `1` – `0`)
Switch between 10 high-concept cinematic color universes in real-time without interrupting playback:
1. **Crimson Stardust & Ruby** (Key `1`): Signature incandescent crimson `#ff1e56`, ruby glow `#ff2a5f`, and deep wine carmine `#8b0024`.
2. **Cyberpunk Neon** (Key `2`): Blade Runner-inspired ultraviolet `#7209b7`, electric violet `#f72585`, and neon cyan `#4cc9f0`.
3. **Paramount Gold** (Key `3`): Oscars prestige 24K gold `#ffd700`, champagne `#fff3b0`, and obsidian bronze `#583101`.
4. **Emerald Matrix** (Key `4`): Interstellar deep jade `#064e3b`, neon mint `#34d399`, and cyber emerald `#10b981`.
5. **Solar Flare Amber** (Key `5`): Supernova radiant orange `#ff5400`, solar amber `#ff9e00`, and molten gold `#ffd60a`.
6. **Deep Space Sapphire** (Key `6`): Interstellar cosmic azure `#0077b6`, electric cyan `#48cae4`, and deep ocean cobalt `#03045e`.
7. **Void Monolith Platinum** (Key `7`): Minimalist luxury Christopher Nolan & Dune aesthetic with platinum chrome `#e2e8f0`, titanium obsidian `#0f172a`, and icy diamond sparks.
8. **Cybernetic Sakura & Rose** (Key `8`): Neo-Tokyo cyberpunk cherry blossom with electric magenta `#ff1493`, luminous sakura rose `#ff758f`, and turquoise cyan highlights.
9. **Quantum Cyber Matrix** (Key `9`): High-voltage electric cyan `#00bbf9`, luminous mint aqua `#00f5d4`, and deep obsidian cyan `#031926`.
10. **Solar Eclipse Obsidian** (Key `0`): Supermassive solar corona flare with molten copper `#ff3c00`, radiant amber `#ff7b00`, and pitch black shadow `#2d0a00`.

### 🌈 9. Chromatic Aberration RGB Lens Split (`Z`)
- Physically inspired optical prism dispersion separating red and cyan color channels on the 3D stage and wordmark.
- Creates dramatic cinematic edge fringing on title typography and anamorphic light streaks.
- Toggle instantly via key `Z` or the director HUD button.

### 💡 10. Volumetric Stage Searchlights & God Ray Beams (`L`)
- Hollywood premiere searchlights sweeping across the 3D stage and wordmark floor.
- Dual conic-gradient volumetric light beams with Gaussian diffusion and phase-synchronized oscillation.
- Toggle visibility instantly via key `L`.

### ✒️ 11. Cinematic Typography Font Presets (`O`)
Cycle between 5 distinct Hollywood title typography styles:
- **Monumental Impact**: Ultra-bold, towering cinema title display (`Bebas Neue`).
- **Imperial Epic**: Regal, sculpted Roman serif lettering for historical prestige dramas and Oscar contenders (`Cinzel`).
- **Sci-Fi Cyber**: Futuristic, geometric widescreen typography for cyberpunk and space epics (`Orbitron`).
- **Arthouse Avant-Garde**: Ultra-wide, idiosyncratic display typography for festival winners and indie auteur films (`Syne`).
- **Royal High Fantasy**: Dramatic, baroque illuminated serif lettering for high-fantasy epics (`Cinzel Decorative`).

### 🎖️ 12. Hollywood Studio Crest Badges & Laurels (`G`)
- Authentic cinema studio emblem displayed above the presenter badge:
  - **Laurel Wreath**: Classic Cannes Palme d'Or and Oscars double laurel wreath with central star.
  - **Starburst**: Paramount/Universal-style radiant starburst constellation.
  - **Shield**: Modern geometric cinema shield with crown chevron.
  - **None**: Clean minimalist typography.
- Cycle emblems via key `G` or the director bar button.

### 🔤 13. Dynamic Live Title Editor & Auto-Arch Geometry (`E`)
- Press `E` or click the title badge in the top bar to input any custom film or studio title.
- Automatically isolates the two primary monogram anchor letters (e.g. initial letters of words).
- Re-calculates parabolic arch curvature, scale factors, and 3D Z-rotations dynamically to balance word length.
- Smoothly preserves the outward glide and unfurl animation for any custom phrase!

### 📹 14. Director Camera Angle Presets (`C`)
Instant theatrical camera angles via the camera button or shortcut `C`:
- **Center**: Standard theatrical front stage.
- **Low IMAX**: Monumental upward dramatic tilt (`rotateX: 13deg, translateY: 24px, scale: 1.1x`).
- **Horizon Pan**: Anamorphic ultra-wide view (`rotateY: -14deg, scale: 0.95x`).
- **Isometric 3D**: High-angle perspective showing the 3D depth of every arched letter.

### 🎥 15. Cinema Video Reel Recorder (`R`)
- Click **Record Reel** or press `R` to capture the entire sequence in 60FPS WebM video.
- Combines the high-DPI Canvas 2D stream (`captureStream(60)`) with live audio synthesized directly from the Web Audio context (`createMediaStreamDestination()`).
- Displays a glowing pulsing recording HUD (`● REC 0.0s / 5.5s`).
- Automatically exports and downloads `anand-melava-reel-<theme>.webm`.

### 📸 16. 4K Cinema Wallpaper Snapshot Exporter (`S`)
- Click **4K Snapshot** or press `S` to trigger a simulated camera shutter flash.
- Generates an ultra high-resolution **3840×2160 (4K UHD)** composite wallpaper of the current scene, including active theme gradients, embers, anamorphic flares, wordmark, presenter badge, and official studio production metadata watermark (`ANAND MELAVA CINEMA LABS // 4K MASTER // CHRIS PEREIRA`).
- Automatically triggers a PNG download to your device.

### 📊 17. Live Performance Telemetry Monitor (`F`)
- Real-time diagnostic HUD monitoring:
  - **FPS**: Instantaneous framerate color-coded (Green ≥ 50, Yellow ≥ 30, Red < 30).
  - **Particles**: Total active particles (stars + shockwaves + nebula clouds).
  - **DPR**: Device pixel ratio scaling indicator.
- Toggle visibility instantly with key `F` or by clicking the telemetry pill.

### 🎞️ 18. 35mm Film Grain & Customizable Presenter Tagline
- **Celluloid Texture**: Procedural SVG fractal noise overlay (`feTurbulence`) gives authentic 35mm Hollywood celluloid grain.
- **Interactive Director Tagline**: Click directly on the subtitle badge ("An Original Cinematic Experience") to type your own custom film tagline. Updates persist and render directly onto 4K exported wallpapers!

### ✨ 19. Anamorphic Lens Bokeh & Optical Aperture Orbs (`K`)
- **Cinematic Depth Optics**: 18 floating illuminated aperture discs (6-blade hexagonal iris discs and soft circular bokeh) drifting through 3D space with subtle depth parallax.
- **Specular Rim Highlights**: Dual-ring radial gradients with specular rims and theme-reactive coloration creating authentic anamorphic optical flare artifacts.
- **Instant Toggle (`K`)**: Press `K` or click **Bokeh** in the director HUD to toggle bokeh orbs on or off.

### 🎞️ 20. Hollywood Film Stock Color Grading Profiles (`V`)
Cycle between 5 authentic post-production cinema color grading profiles via key `V` or the **Film Stock** button:
- **Standard Digital**: Modern crystal-clear reference master with linear color accuracy and full dynamic range.
- **Kodak Vision3 500T**: Legendary 35mm motion picture stock with warm golden highlights, rich teal-cyan shadows, and organic analog latitude.
- **Technicolor 3-Strip**: Vintage Hollywood Golden Age profile featuring rich primary red saturation, deep cyan contrast, and vivid technicolor punch.
- **Bleach Bypass (Silver Retention)**: Gritty 90s thriller aesthetic (*Fight Club*, *Saving Private Ryan*) with desaturated hues, heightened midtone contrast, and deep crushed shadows.
- **Noir Black & White**: High-contrast German expressionist and classic 1940s silver-screen monochrome with rich velvety blacks and bright specular accents.
- **Isolated Grading Rig**: Scoped to the 3D parallax stage so titles and world geometry receive grading while all director telemetry HUD monitors remain crystal clear.

### 🛸 21. Director Turntable Auto-Orbit Camera Rig (`Y`)
- **Sinusoidal Jib & Crane Movement**: Continuous autonomous camera turntable sweeping smooth sinusoidal yaw (`±9.5°`) and pitch (`±4.5°`) around the 3D typography stage.
- **Compound Perspective Dynamics**: Seamlessly integrates with manual mouse/gyroscope parallax and switchable camera angle presets (`C`).
- **Showreel Ready**: Creates a dynamic living showcase ideal for looping theatrical exhibition or live stream presentation. Toggle instantly with key `Y`.

### ◐ 22. Cinematic Vignette Shutter & Dynamic Laser Flare Sweep (`J`)
- **Vignette Shutter Presets**: Toggle between 3 calibrated edge falloff profiles:
  - **Deep Anamorphic**: Heavy 92% optical vignetting with dramatic edge contrast.
  - **Standard Film**: Balanced 65% cinema falloff for natural dimensionality.
  - **Clean Studio**: Minimalist 20% soft ambient illumination.
- **Anamorphic Laser Flare Sweep**: Horizon-scanning light beam that sweeps across the stage during the phase glide transition.

### ☄️ 23. Cosmic Meteor Shower & Plasma Shooting Stars (`X`)
- **Kinetic Plasma Streaks**: High-velocity shooting stars traversing the celestial starfield with radiant multi-stop gradient comets and glowing white plasma heads.
- **Theme Color Synchronization**: Meteor tails dynamically inherit active universe palette glow and ember tones. Toggle instantly via key `X`.

### 🎬 24. Live Director HUD Toast Notification System
- **Real-Time Tactical Feedback**: Floating glassmorphism HUD notification pill delivering instant visual confirmation for every keyboard shortcut, palette shift, soundscape cycle, camera cut, and wallpaper export.
- **Auto-Clearing Queue**: Smooth slide-in animations with automatic 1.9s dismissal.

### 🛡️ 25. Security Input Sanitization & Audio Autoplay Resilience
- **XSS & Injection Protection**: Custom wordmark text and presenter taglines are sanitized to strip script tags, non-printable control characters, and dangerous entities.
- **Strict Boundary Enforcement**: Automatic truncation limits (24 chars for title, 60 chars for tagline) protect canvas text rasterization and layout geometry.
- **Browser Autoplay Resilience**: Web Audio context initialization includes graceful catch handlers and viewport-wide user gesture un-suspension listeners.

### 🧪 26. Automated Smoke Test Suite (`npm test`)
- **Built-in Verification Harness**: Native Node.js test script (`test/intro-smoke.test.js`) executing 17 automated test suites verifying:
  - 48 vital cinema DOM fixture IDs.
  - Complete schema for all 10 universe palettes and required color channels.
  - Procedural soundscape synthesis routing, dynamics compressor, shimmer audio nodes, and binaural room acoustics presets.
  - All 5 typography presets and Google Fonts links.
  - Security sanitizer injection neutralization and length capping.
  - Parabolic arch and monogram anchor mathematical calculation accuracy.
  - Camera trauma quadratic formula and decay mechanics.
  - URL permalink state serialization and parameter sanitization.
  - Playback speed gear stepping array and boundary clamp limits.
  - Project JSON configuration schema validator, prototype pollution defense, and tanh saturation math.
  - Modal dialog ARIA semantics, background `inert` isolation, and reduced-motion CSS guards.
  - Global shortcut input isolation, local preset vault persistence, and 16KB JSON payload caps.
  - Native `<dialog>` top-layer semantics, showreel auto-loop, 3D stage horizon grid, and `aria-live="polite"` toast region.
  - IME composition guards (`isComposing` / `keyCode === 229`), `themes` own-property lookup shield, and `file://` permalink safety.
  - Native animated `<dialog id="scenes-dialog">` top-layer transitions, `focusgroup` director toolbar & roving-tabindex fallback, safe-zone reticle, cue click-track, cross-flare, and recursive JSON prototype shields.

### 💥 27. Dynamic Camera Impact Shake & Traumatic Shockwave Rumble (`Q`)
- **Hollywood Trauma Physics**: Mathematically modeled quadratic impact camera shake (`shake = trauma^2 * scale`) simulating real cinema camera shudder during:
  - Phase 1: Monogram ignition pulse (`0.35` trauma).
  - Phase 2: Stardust glide shockwave explosion (`0.80` trauma).
  - Phase 3: Grand wordmark lock impact (`0.55` trauma).
  - Interactive stage clicks (`0.35` trauma).
- Seamlessly compounds with 3D mouse parallax and auto-orbit without affecting orientation. Toggle instantly via key `Q`.

### 🎧 28. 3D Spatial Audio Dynamic Panning linked to Camera Yaw (`D`)
- **Stereoscopic Binaural Immersion**: Maps real-time 3D camera yaw angles directly to a Web Audio `StereoPannerNode` (`pan = clamp(yaw / 14 * 0.7, -0.75, 0.75)`).
- As the stage tilts or auto-orbits, the ambient pad, risers, and metallic lock slam glide across left and right headphone channels. Toggle instantly via key `D`.

### 📺 29. Retro CRT Scanlines & Interlaced VHS Tracking Jitter (`I`)
- **Analog Celluloid Aesthetic**: High-contrast vintage cathode ray tube horizontal scanline grid (`background-size: 100% 4px`) with subtle frame sync jitter and edge vignette shadows.
- Toggle instantly via key `I` or the director HUD button.

### 🎨 30. Interactive Studio Palette Lab & Bespoke Hex Color Customizer
- **Custom Universe Builder**: Click `Custom` in the top bar to open the Studio Palette Lab dialog.
- Pick custom hex colors for **Primary Core**, **Radiant Glow**, **Deep Vignette**, and **Light Highlight**.
- Automatically updates canvas embers, anamorphic beam gradients, CSS variables, and ambient backdrop in real-time.

### 🔗 31. Direct Cinema Permalink Sharing & URL Query Synchronization
- **Instant Preset Sharing**: Click `Share` in the director bar to generate and copy a permalink carrying your entire custom cinema configuration:
  - `?title=...&theme=...&font=...&stock=...&sound=...&vignette=...`
- Automatically loads, validates, and applies all parameters on page load with built-in XSS input sanitization.

### 🎞️ 32. 35mm Hollywood Celluloid Film Grain Engine (`\`)
- **Dynamic Organic Texture**: Multi-format authentic film grain generator with 24fps frame-by-frame projection jitter:
  - `35mm Fine`: Subtle Kodak Vision3 5219 grain structure (`opacity: 0.048`).
  - `16mm Gritty`: Raw indie celluloid grit with punchy micro-contrast (`opacity: 0.098`).
  - `8mm Vintage`: Super 8 textured vintage grain with warm frame flutter (`opacity: 0.165`).
  - `Digital Clean`: Pristine uncompressed digital master (grain off).
- Toggle instantly via key `\` or the director HUD button.

### ⏱️ 33. Multi-Gear Director Playback Speed Controller (`[` / `]`)
- **Bullet-Time Slow Motion**: 6-gear precision playback engine allowing directors to evaluate choreography in cinematic slow motion or preview fast transitions:
  - `0.25x` (Quarter-Speed Bullet Time)
  - `0.5x` (Cinematic Half-Speed)
  - `0.75x` (Dramatic Pace)
  - `1.0x` (Standard 24FPS Master)
  - `1.5x` (Fast Preview)
  - `2.0x` (Double-Speed Hyper-Time)
- Keyboard stepping via `[` (slow down) and `]` (speed up) with live HUD gear badge.

### ✨ 34. Optical Anamorphic Lens Flare & Polygonal Aperture Ghosts (`;`)
- **Cinematographic Lens Geometry**: 6-element optical anamorphic lens flare system rendered along the optical tilt axis:
  - Multi-tier polygonal aperture iris ghosts (hexagon and octagon blade reflections).
  - Anamorphic horizontal streak lines with chromatic prism edge dispersion.
  - Live alignment and tracking following monogram positions.
- Toggle instantly via key `;` or the director HUD button.

### 🔊 35. Analog Tape Saturation Limiter & Sub-Harmonic Sonic Thump
- **Studio Tape Compression**: Web Audio `WaveShaperNode` with sigmoid `tanh` soft-clipping curve delivering warm analog tape saturation and preventing digital transient clipping.
- **Tension Riser & Shockwave Thump**: Dynamic exponential pitch tension sweep (`48Hz` → `760Hz`) leading into a resonant `28Hz` sub-harmonic sonic thump at the Phase 2 shockwave explosion.

### 💾 36. Cinema Project Preset Studio (JSON Import / Export)
- **Portable Cinema Projects**: Comprehensive JSON project management modal (`#project-modal`) allowing directors to:
  - Export full cinema compositions as structured JSON or downloadable files.
  - Import external project configurations with instant validation and dynamic stage reconstitution.
  - Hardened with prototype pollution defense (`__proto__`, `constructor`, `prototype` shields), 16KB import size limits, and strict hex color regex validation.

### 🖥️ 37. Theater Fullscreen Presentation Mode (`` ` ``)
- **Native Fullscreen API Integration**: Click **Fullscreen** or press `` ` `` to toggle edge-to-edge theater presentation with live `fullscreenchange` HUD synchronization.

### 🌸 38. Anamorphic Iris Bloom Aura Ring (`,`)
- **Synchronized Optical Halo**: Radial `mix-blend-mode: screen` bloom aura (`#iris-bloom-ring`) pulsing dynamically with the active theme glow and `--speed-mult`, respecting `prefers-reduced-motion` preferences. Toggle instantly via `,` or the director HUD button.

### 🎚️ 39. Stereo Master Dynamics Compressor & Phase-3 Harmonic Shimmer (`.`)
- **Broadcast-Safe Mastering**: Web Audio `DynamicsCompressorNode` (`-14dB` threshold, `4:1` ratio) sits after the analog tape saturation stage to protect against transient clipping during overlapping sub-bass drops and Zimmer Braams.
- **Harmonic Shimmer Overtones (`.`)**: Optional crystalline octave-fifth sine tail layered onto the Phase 3 wordmark lock.

### 📂 40. Local Director Preset Vault (`localStorage`)
- **Persistent Browser Defaults**: Save your current studio composition directly inside `#project-modal` (**Save as Default** / **Clear Saved**), automatically restoring on load whenever no URL query permalink overrides are active.

### ♿ 41. Modal Accessibility, Input Isolation & Reduced-Motion Hardening
- **Shortcut Input Isolation**: Typing inside `#presents-badge`, `#project-json-input`, or any form control no longer triggers single-key hotkeys (`Escape` dismisses modals or blurs cleanly).
- **Accessible Dialogs & `inert` Isolation**: All modals expose `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, background `inert` state management, and automatic focus return on close.
- **Targeted Reduced-Motion Support**: Opt-in `@media (prefers-reduced-motion: no-preference)` and targeted `@media (prefers-reduced-motion: reduce)` rules disable persistent stage motion cleanly without jarring `0.01ms` global transition overrides.

### 🔁 42. Native Title & Tagline Studio Dialog & Showreel Auto-Loop (`/`)
- **Native Top-Layer `<dialog>` (`E`)**: Replaces blocking browser prompts with `#title-dialog` (`showModal()`, `closedby="any"` with pointer light-dismiss fallback, `overscroll-behavior: contain`) to customize both the arched wordmark and presenter tagline together.
- **Showreel Auto-Loop (`/`)**: Toggle continuous playback looping via `/` or **Loop** in the director HUD for unattended exhibition displays.

### 🌐 43. 3D Perspective Stage Horizon Floor Grid (`'`)
- **Compositor-Thread Floor Mesh**: A perspective-tilted horizon grid (`#stage-horizon-grid`) tinted by the active `--red-glow` theme variable drifts smoothly beneath the wordmark under `@media (prefers-reduced-motion: no-preference)` and toggles cleanly via `'` or **Grid**.

### 🏛️ 44. Binaural Room Acoustics Engine (`=`)
- **Acoustic Space Presets**: Cycle between **IMAX Hall**, **Cathedral**, **Studio Dry**, and **Deep Cosmos** via `=` or **Room** to dynamically regenerate the convolver stereo impulse response and adjust wet/dry room balance.

### 🛡️ 45. IME Composition Safety, Theme Lookup & Live-Region Hardening
- **IME-Safe Enter Handling**: Inline tagline editing and the Title Studio form ignore `Enter` confirmations during active IME composition (`e.isComposing || e.keyCode === 229`).
- **Prototype & Origin Guards**: `applyTheme` enforces own-property checks (`Object.prototype.hasOwnProperty.call`), `loadLocalCinemaPreset` caps local storage reads at 16KB, `generateShareUrl` safely supports `file://` origins, and `#director-toast` exposes `role="status" aria-live="polite" aria-atomic="true"`.

### 🎞️ 46. Curated Director Scenes Studio
- **One-Click Master Presets**: Open **Scenes** (`#scenes-dialog`) to launch 6 curated Hollywood compositions (*Oscars Prestige Gold*, *Blade Runner 2099*, *Nolan IMAX Monolith*, *1978 Technicolor Reel*, *80s Arcade Synthwave*, *Deep Cosmos Odyssey*) across theme, font, film stock, soundscape, room acoustics, grain, vignette, and aspect ratio.
- **Top-Layer Discrete Transitions**: Uses `@starting-style`, `transition-behavior: allow-discrete`, `overlay`, `closedby="any"` light-dismiss, and progressive exit animation fallback (`supportsTopLayerExit`).

### 📐 47. Broadcast Safe-Zone Viewfinder Reticle (`-`)
- **SMPTE Framing Guides**: Toggle `#director-reticle` via `-` or **Reticle** to overlay 90% action-safe and 80% title-safe dashed guides, `color-mix(in oklab, ...)` corner brackets, and a center optical crosshair.

### ✦ 48. Anamorphic Diffraction Cross-Flare & Cue Click-Track (`Shift+F` / `Shift+T`)
- **Diffraction Cross-Flare (`Shift+F`)**: 4-point optical star burst (`#starburst-cross-flare`) behind the monogram using `mix-blend-mode: screen` and reduced-motion-aware pulse choreography.
- **Cue Metronome Click-Track & Air-Presence Shelf (`Shift+T`)**: Adds an 8.5kHz `+2.5dB` stereo air-presence high-shelf filter and optional Phase 1/2/3 sync click pulses (`0.0s`, `2.0s`, `3.6s`).

### ♿ 49. Accessible Focusgroup Toolbar & Deep Payload Hardening
- **Composite Toolbar Navigation**: `#hud-bottom` uses `role="toolbar"`, `focusgroup="toolbar wrap"`, semantic `role="group"` / `role="separator"` regions, synchronized `aria-pressed` states, forced-colors support, and a feature-detected `!('focusGroup' in HTMLElement.prototype)` roving-tabindex fallback.
- **Deep JSON & URL Guards**: `isSafeProjectPayload()` recursively rejects prototype-polluting keys and nesting deeper than 4 levels, `restoreStateFromUrl()` caps query strings at 2KB, and clipboard actions announce both success and failure to `#director-toast`.

---

## 🎬 Cinematic Timeline & Phase Breakdown

| Time (1x) | Phase | Visual Choreography | Audio Soundscape |
| --- | --- | --- | --- |
| **0.0s – 2.0s** | **Phase 1: AM Ignition** | Monolithic **A** and **M** ignite at stage center with deep ruby bevels and central corona pulse | Sub-bass drop sweep (`115Hz` → `36Hz`) & crystal C5/E5 chimes |
| **2.0s – 3.6s** | **Phase 2: Stardust Glide** | Shockwave ring fires outward; 95+ kinetic sparks burst; **A** and **M** glide outward into their destination slots while follower letters unfurl | Stereo-panned bandpass noise whoosh gliding across left & right channels + binaural reverb |
| **3.6s – 5.5s** | **Phase 3: Grand Reveal** | Arched wordmark locks with chrome light sweep; floor glow illuminates; customizable presenter badge fades in | Orchestral chord swell (D-min9) + metallic impact slam transient + theater bass boost |

---

## ⌨️ Director Suite Keyboard Shortcuts

| Shortcut | Action | Description |
| :---: | :--- | :--- |
| `Space` | **Replay + Audio** | Replays intro sequence with full procedural Hollywood audio |
| `1` – `0` | **Studio Palettes** | Switch between Crimson, Cyber, Gold, Matrix, Solar, Sapphire, Platinum, Sakura, Quantum, Eclipse |
| `A` | **Aspect Ratio** | Cycle Scope (Full, 2.39:1 Cinemascope, 16:9, 4:3) |
| `B` | **Bass Boost EQ** | Toggle Theater Bass Boost (+8.5dB at 68Hz) |
| `C` | **Camera Presets** | Cycle Director Cameras (Center, Low IMAX, Horizon, Iso) |
| `D` | **3D Spatial Audio** | Toggle dynamic stereo panning linked to 3D camera yaw |
| `E` | **Edit Title** | Enter custom wordmark text with live arch recalculation |
| `F` | **FPS Telemetry** | Toggle real-time performance telemetry monitor |
| `G` | **Studio Crest** | Cycle Hollywood Studio Crest Badges (Laurels, Starburst, Shield, None) |
| `H` | **Cinema Mode** | Toggle Cinema Mode (Hide/Show all HUD telemetry controls) |
| `I` | **CRT Scanlines** | Toggle retro CRT cathode scanline mesh & VHS jitter |
| `J` | **Vignette Shutter** | Cycle Cinema Vignette Shutter (Deep Anamorphic, Standard Film, Clean Studio) |
| `K` | **Bokeh Orbs** | Toggle floating anamorphic bokeh aperture discs & optical dust motes |
| `L` | **Stage Lights** | Toggle Volumetric Stage Searchlights & God Ray Beams |
| `M` | **Mute Audio** | Quick toggle master audio mute |
| `N` | **Soundscape Preset** | Cycle Score Soundscape (Epic Cinema, 80s Synthwave, Celestial Ambient, Dark Braam) |
| `O` | **Typography Font** | Cycle Typography Font (Monumental, Imperial Serif, Sci-Fi Cyber, Arthouse Syne, Royal Decorative) |
| `P` | **Pause / Resume** | Toggle freeze-frame animation pause |
| `Q` | **Camera Shake** | Toggle Hollywood impact trauma screen shudder on shockwaves |
| `R` | **Record Reel** | Record 60FPS WebM video clip with synchronized audio |
| `S` | **4K Wallpaper** | Capture and download 3840×2160 UHD wallpaper image |
| `T` | **3D Parallax** | Toggle 3D mouse and gyroscope perspective tilt |
| `U` | **Visualizer Mode** | Cycle Audio Visualizer (Neon Ribbon, Oscilloscope, VU Dots) |
| `V` | **Film Stock** | Cycle Hollywood Film Stock LUTs (Standard, Kodak Vision3, Technicolor, Bleach Bypass, Noir B&W) |
| `W` | **Hyperdrive Warp** | Toggle high-speed stardust hyperdrive streak mode |
| `X` | **Meteor Shower** | Toggle high-velocity cosmic meteor streaks with plasma heads |
| `Y` | **Orbit Camera** | Toggle Director Turntable Auto-Orbit Cinematic Camera |
| `Z` | **Chromatic Split** | Toggle Chromatic Aberration RGB Lens Split |
| `[` | **Speed Down** | Decrease playback speed gear (down to 0.25x bullet-time) |
| `]` | **Speed Up** | Increase playback speed gear (up to 2.0x hyper-time) |
| `\` | **Film Grain** | Cycle 35mm Celluloid Film Grain Texture (Fine, Gritty, Vintage, Off) |
| `;` | **Optical Flares** | Toggle dynamic optical lens flare ghosts & anamorphic light streaks |
| `` ` `` | **Theater Fullscreen** | Toggle edge-to-edge browser fullscreen presentation mode |
| `,` | **Iris Bloom Aura** | Toggle dynamic anamorphic iris bloom halo ring |
| `.` | **Harmonic Shimmer** | Toggle Phase-3 crystalline octave-fifth shimmer overtones |
| `/` | **Showreel Auto-Loop** | Toggle continuous automatic sequence looping for showreels |
| `'` | **Stage Horizon Grid** | Toggle 3D perspective stage horizon floor grid |
| `=` | **Room Acoustics** | Cycle binaural reverb room presets (IMAX, Cathedral, Studio, Cosmos) |
| `-` | **Safe-Zone Reticle** | Toggle SMPTE 90%/80% broadcast viewfinder safe-zone reticle |
| `Shift+T` | **Cue Click-Track** | Toggle Phase 1/2/3 director cue metronome sync pulses |
| `Shift+F` | **Cross-Flare Burst** | Toggle 4-point optical diffraction cross-flare star burst |
| `←` / `→` | **Scrub Timeline** | Step forward / backward by 0.25 seconds |
| `?` | **Shortcuts Modal** | Open interactive director shortcuts modal cheatsheet |
| `Esc` | **Close Modal** | Close any open modal dialog |

---

## 🚀 Quick Start

Open `index.html` directly in any modern browser:
```bash
# Double-click index.html or run local dev server:
npx serve .
# or
python -m http.server 8000
```
Navigate to `http://localhost:8000` to enjoy the full experience.

---

## 📜 Repository Information

- **GitHub Repository**: [https://github.com/Chris-Pereira-tech/mygintro](https://github.com/Chris-Pereira-tech/mygintro)
- **Author**: Chris Pereira
